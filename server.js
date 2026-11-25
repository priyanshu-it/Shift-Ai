import { randomUUID } from 'node:crypto'
import { mkdir, rename, unlink } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import ExcelJS from 'exceljs'
import express from 'express'

const rootDirectory = path.dirname(fileURLToPath(import.meta.url))
const dataDirectory = path.resolve(process.env.CONTACT_DATA_DIR || path.join(rootDirectory, 'data'))
const workbookPath = path.join(dataDirectory, 'contacts.xlsx')
const headers = ['Name', 'Email', 'Phone', 'Message', 'DateTime']
const app = express()
let writeQueue = Promise.resolve()

app.use(express.json({ limit: '16kb' }))

function validateContact(body) {
  const contact = {
    name: typeof body?.name === 'string' ? body.name.trim() : '',
    email: typeof body?.email === 'string' ? body.email.trim() : '',
    phone: typeof body?.phone === 'string' ? body.phone.trim() : '',
    message: typeof body?.message === 'string' ? body.message.trim() : '',
  }
  const errors = {}

  if (!contact.name) errors.name = 'Enter your name.'
  if (contact.name.length > 200) errors.name = 'Name must be 200 characters or fewer.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact.email)) errors.email = 'Enter a valid email address.'
  if (contact.email.length > 254) errors.email = 'Email must be 254 characters or fewer.'

  const phoneDigits = contact.phone.replace(/\D/g, '')
  if (!/^\+?[\d\s().-]+$/.test(contact.phone) || phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Enter a valid phone number (10–15 digits).'
  }
  if (contact.phone.length > 30) errors.phone = 'Phone number must be 30 characters or fewer.'
  if (!contact.message) errors.message = 'Enter a message.'
  if (contact.message.length > 5000) errors.message = 'Message must be 5000 characters or fewer.'

  return { contact, errors }
}

async function saveContact(contact, submittedAt) {
  await mkdir(dataDirectory, { recursive: true })

  const workbook = new ExcelJS.Workbook()
  if (existsSync(workbookPath)) {
    await workbook.xlsx.readFile(workbookPath)
  }

  let sheet = workbook.getWorksheet('Contact Submissions')
  if (!sheet) {
    sheet = workbook.addWorksheet('Contact Submissions')
    sheet.addRow(headers)
  } else {
    const existingHeaders = sheet.getRow(1).values.slice(1)
    if (headers.some((header, index) => existingHeaders[index] !== header)) {
      throw new Error('The contact workbook has an unexpected header row; refusing to append.')
    }
  }

  sheet.columns = headers.map((header) => ({ header, key: header, width: header === 'Message' ? 60 : 24 }))
  const row = sheet.addRow([
    contact.name,
    contact.email,
    contact.phone,
    contact.message,
    submittedAt,
  ])
  row.getCell(5).numFmt = 'yyyy-mm-dd hh:mm:ss'
  row.commit()

  const temporaryPath = path.join(dataDirectory, `contacts-${randomUUID()}.tmp`)
  try {
    await workbook.xlsx.writeFile(temporaryPath)
    await rename(temporaryPath, workbookPath)
  } catch (error) {
    try {
      await unlink(temporaryPath)
    } catch (cleanupError) {
      if (cleanupError.code !== 'ENOENT') console.error('Could not remove temporary contact workbook:', cleanupError)
    }
    throw error
  }
}

function appendContact(contact, submittedAt) {
  const save = writeQueue.then(() => saveContact(contact, submittedAt))
  writeQueue = save.catch(() => {})
  return save
}

app.post('/api/contact', async (request, response) => {
  const { contact, errors } = validateContact(request.body)
  if (Object.keys(errors).length) {
    return response.status(400).json({ message: 'Please correct the highlighted fields.', errors })
  }

  try {
    await appendContact(contact, new Date())
    return response.status(201).json({ message: 'Thanks! Your message has been sent.' })
  } catch (error) {
    console.error('Failed to save contact submission:', error)
    return response.status(500).json({ message: 'We could not save your message. Please try again.' })
  }
})

const buildDirectory = path.join(rootDirectory, 'dist')
if (existsSync(buildDirectory)) {
  app.use(express.static(buildDirectory))
}

const port = Number(process.env.PORT) || 3001
app.listen(port, () => {
  console.log(`Contact API listening on http://localhost:${port}`)
})
