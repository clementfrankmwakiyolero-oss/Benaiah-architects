// Contact details for the whole site.
//
// Change the values below and every telephone link, WhatsApp button, e-mail
// link, footer line and contact page updates together. Nothing else needs to
// change.
export const contactDetails = {
  // Include the country code. Spaces are fine; the links strip them.
  phone: '+265 99 000 0000',
  email: 'benaiahjewelryarchitects@gmail.com',
  address: 'Gateway Mall, Area 47, Lilongwe, Malawi',
  // Leave a social link empty to keep the icon without a working link.
  instagramUrl: '',
  facebookUrl: '',
}

const phoneDigits = contactDetails.phone.replace(/\D/g, '')

export const contactLinks = {
  phone: `tel:+${phoneDigits}`,
  whatsapp: `https://wa.me/${phoneDigits}`,
  email: `mailto:${contactDetails.email}`,
}
