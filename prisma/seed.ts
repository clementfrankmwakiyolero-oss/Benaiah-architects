import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const adminPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Admin123!', 12)
  
  const admin = await prisma.user.upsert({
    where: { email: process.env.ADMIN_EMAIL || 'admin@benaiahjewelry.com' },
    update: {},
    create: {
      email: process.env.ADMIN_EMAIL || 'admin@benaiahjewelry.com',
      name: 'Admin User',
      password: adminPassword,
      role: 'ADMIN',
    },
  })

  console.log('✅ Admin user created:', admin.email)

  const categories = [
    { name: 'Rings', description: 'Beautiful handcrafted rings', image: '/images/categories/rings.png' },
    { name: 'Earrings', description: 'Elegant earrings for every occasion', image: '/images/categories/earrings.png' },
    { name: 'Necklaces', description: 'Stunning necklaces and pendants', image: '/images/categories/necklaces.png' },
    { name: 'Bracelets', description: 'Delicate bracelets and bangles', image: '/images/categories/bracelets.png' },
    { name: 'Watches', description: 'Luxury timepieces', image: '/images/categories/watches.png' },
    { name: 'Crowns', description: 'Regal crowns and tiaras', image: '/images/categories/crowns.png' },
  ]

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { name: cat.name },
      update: {},
      create: cat,
    })
  }

  console.log('✅ Categories created')

  const ringsCategory = await prisma.category.findUniqueOrThrow({ where: { name: 'Rings' } })
  const earringsCategory = await prisma.category.findUniqueOrThrow({ where: { name: 'Earrings' } })
  const necklacesCategory = await prisma.category.findUniqueOrThrow({ where: { name: 'Necklaces' } })
  const braceletsCategory = await prisma.category.findUniqueOrThrow({ where: { name: 'Bracelets' } })

  const products = [
    {
      name: 'Single-layer Circular Bar Bracelet',
      description: 'Elegant minimalist bracelet with circular bar design. Perfect for everyday wear.',
      price: 295.00,
      oldPrice: 390.00,
      image: '/images/products/bracelet-1.jpg',
      categoryId: braceletsCategory.id,
      badge: 'Sale',
      featured: true,
      stock: 15,
    },
    {
      name: 'Ball Dangle Earrings, Model 647',
      description: 'Sophisticated ball dangle earrings with premium finish.',
      price: 295.00,
      image: '/images/products/earrings-1.jpg',
      categoryId: earringsCategory.id,
      featured: true,
      stock: 20,
    },
    {
      name: 'Gemstone Ring',
      description: 'Beautiful gemstone ring with intricate setting. Handcrafted with precision.',
      price: 295.00,
      image: '/images/products/ring-1.jpg',
      categoryId: ringsCategory.id,
      badge: 'New',
      featured: true,
      stock: 8,
    },
    {
      name: 'Gold Stack Bracelet',
      description: 'Luxurious gold stack bracelet. Perfect for layering or standalone wear.',
      price: 295.00,
      image: '/images/products/bracelet-2.jpg',
      categoryId: braceletsCategory.id,
      featured: true,
      stock: 12,
    },
    {
      name: 'Heart Pendant Necklace',
      description: 'Delicate heart pendant necklace. A perfect gift for someone special.',
      price: 295.00,
      image: '/images/products/necklace-1.jpg',
      categoryId: necklacesCategory.id,
      badge: 'Sale',
      featured: true,
      stock: 18,
    },
    {
      name: 'Star Charm Necklace',
      description: 'Whimsical star charm necklace with adjustable chain.',
      price: 295.00,
      image: '/images/products/necklace-2.jpg',
      categoryId: necklacesCategory.id,
      featured: true,
      stock: 25,
    },
    {
      name: 'Pearl & Gold Ring',
      description: 'Classic pearl and gold ring. Timeless elegance for any occasion.',
      price: 295.00,
      image: '/images/products/ring-2.jpg',
      categoryId: ringsCategory.id,
      featured: true,
      stock: 10,
    },
    {
      name: 'Statement Earrings',
      description: 'Bold statement earrings for special occasions.',
      price: 350.00,
      image: '/images/products/earrings-2.jpg',
      categoryId: earringsCategory.id,
      featured: true,
      stock: 14,
    },
  ]

  for (const product of products) {
    await prisma.product.create({ data: product })
  }

  console.log('✅ Products created')

  const services = [
    {
      title: 'Jewelry Consultancy',
      description: 'Expert advice on jewelry selection, care, and investment.',
      icon: 'Gem',
      features: ['Jewelry Polishing & Cleaning', 'Jewelry Literacy', 'Jewelry and Watch Selection', 'Jewelry Studio Setup'],
    },
    {
      title: 'Jewelry Designing',
      description: 'Custom jewelry design services tailored to your vision.',
      icon: 'Palette',
      features: ['Fine Jewelry', 'Costume Jewelry', 'Traditional Jewelry'],
    },
    {
      title: 'Jewelry Creation',
      description: 'Handcrafted jewelry made with precision and care.',
      icon: 'Hammer',
      features: ['Rings', 'Earrings', 'Necklaces', 'Bracelets', 'Pendants'],
    },
    {
      title: 'Jewelry Accessories',
      description: 'Premium accessories to complement your collection.',
      icon: 'Watch',
      features: ['Watches', 'Anklets', 'Cufflinks'],
    },
  ]

  for (const service of services) {
    await prisma.service.create({ data: service })
  }

  console.log('✅ Services created')

  const courses = [
    {
      title: 'Beginner Jewelry Making',
      description: 'Learn the fundamentals of jewelry making including basic techniques and tools.',
      duration: '2 weeks',
      price: 1500.00,
      maxStudents: 8,
    },
    {
      title: 'Advanced Gemstone Cutting',
      description: 'Master the art of gemstone cutting and polishing.',
      duration: '1 month',
      price: 3500.00,
      maxStudents: 6,
    },
    {
      title: 'Jewelry Design Fundamentals',
      description: 'Learn design principles and create your own jewelry line.',
      duration: '3 weeks',
      price: 2500.00,
      maxStudents: 10,
    },
  ]

  for (const course of courses) {
    await prisma.course.create({ data: course })
  }

  console.log('✅ Courses created')

  const testimonials = [
    {
      name: 'Naomi',
      location: 'Lilongwe',
      content: 'Beautiful craftsmanship and friendly instructors. Bought a custom ring and I\'m thrilled.',
      rating: 5,
      approved: true,
    },
    {
      name: 'Joseph',
      location: 'Blantyre',
      content: 'Great workshop — learned a lot in a single session. Highly recommend the beginner course.',
      rating: 5,
      approved: true,
    },
    {
      name: 'Grace',
      location: 'Mzuzu',
      content: 'Fast shipping and the pieces look even better in person. Excellent customer service.',
      rating: 5,
      approved: true,
    },
  ]

  for (const testimonial of testimonials) {
    await prisma.testimonial.create({ data: testimonial })
  }

  console.log('✅ Testimonials created')
  console.log('🎉 Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
