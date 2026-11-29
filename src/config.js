// Edit these values – used across the whole site
export const WHATSAPP_NUMBER = '6397458796' // country code + number, no + or spaces
export const EMAIL = 'hirdeshhkumar2005@gmail.com'
export const PHONE = '+91 6397458796'
export const ADDRESS = 'Noida, Uttar Pradesh, India'
export const FEEDBACK = '2.6/5 based on 1+ reviews'
export const WEBSITE = 'https://shift-ai-1st.vercel.app'
export const SOCIALS = [
  { name: 'Instagram', short: 'IG', icon: 'fa-instagram', url: 'https://instagram.com/priyanshu0391' },
  { name: 'LinkedIn', short: 'in', icon: 'fa-linkedin-in', url: 'https://linkedin.com/priyanshu-in' },
  // { name: 'Facebook', short: 'FB', icon: 'fa-facebook-f', url: 'https://facebook.com/' },
  // { name: 'YouTube', short: 'YT', icon: 'fa-youtube', url: 'https://youtube.com/' },
]
export const waLink = (text = 'Hi Shift AI, I want to know more about your chatbot services.') =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`


// developer: 'Priyanshu Kumar'
// founder: 'Hirdesh Kumar'
// CEO_founder: 'Priyanshu Kumar'
// investers: ['?'] 