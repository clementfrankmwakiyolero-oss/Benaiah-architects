import { Gem, Palette, Hammer, Watch, ArrowRight, ArrowUpRight, Award, Users, Sparkles } from 'lucide-react'
import Link from 'next/link'

const services = [
  {
    icon: Gem,
    number: '01',
    title: 'Jewelry Consultancy',
    description: 'Expert advice on jewelry selection, care, investment, and studio setup.',
    features: ['Polishing & Cleaning', 'Jewelry Literacy', 'Watch Selection', 'Studio Setup'],
    price: 'From $50/hour',
  },
  {
    icon: Palette,
    number: '02',
    title: 'Jewelry Designing',
    description: 'Custom jewelry design services tailored to your vision and style.',
    features: ['Fine Jewelry', 'Costume Jewelry', 'Traditional Jewelry', 'CAD Design'],
    price: 'From $200',
  },
  {
    icon: Hammer,
    number: '03',
    title: 'Jewelry Creation',
    description: 'Handcrafted jewelry made with precision and attention to detail.',
    features: ['Rings', 'Earrings', 'Necklaces', 'Bracelets', 'Pendants', 'Commissions'],
    price: 'From $150',
    popular: true,
  },
  {
    icon: Watch,
    number: '04',
    title: 'Jewelry Accessories',
    description: 'Premium accessories to complement your jewelry collection.',
    features: ['Luxury Watches', 'Anklets', 'Cufflinks', 'Tie Clips'],
    price: 'From $80',
  },
]

const trustStats = [
  { icon: Award, value: '15+', label: 'Years of Craft' },
  { icon: Users, value: '2,000+', label: 'Happy Clients' },
  { icon: Sparkles, value: '5,000+', label: 'Pieces Created' },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-teal-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-4">
            What We Do
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            From consultancy to custom creation, we offer comprehensive jewelry services to meet all your needs.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-14">
          <p className="text-teal-700 text-sm font-semibold uppercase tracking-widest mb-3">
            Expertise & Craft
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Services Designed Around You</h2>
          <div className="w-16 h-1 bg-gold-500 rounded-full mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden"
              >
                {/* Gold top accent on hover */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-400 to-gold-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Popular ribbon */}
                {service.popular && (
                  <span className="absolute top-5 right-5 bg-gold-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                )}

                {/* Number watermark */}
                <span className="absolute -bottom-4 -right-2 text-[6rem] font-bold text-gray-100 select-none leading-none">
                  {service.number}
                </span>

                <div className="relative">
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-teal-700 to-teal-900 rounded-2xl flex items-center justify-center shadow-lg shadow-teal-700/20">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                  </div>

                  <h2 className="text-2xl font-bold mb-3">{service.title}</h2>
                  <p className="text-gray-600 mb-6">{service.description}</p>

                  {/* Feature chips */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {service.features.map((feature) => (
                      <span
                        key={feature}
                        className="inline-flex items-center gap-1.5 bg-teal-700/5 text-teal-800 text-xs font-medium px-3 py-1.5 rounded-full border border-teal-700/10"
                      >
                        <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Price + CTA row */}
                  <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                    <span className="text-gold-600 font-bold">{service.price}</span>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 bg-teal-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-teal-800 transition group/btn"
                    >
                      Book Now
                      <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Trust Stats */}
        <div className="mt-16 bg-white rounded-2xl border border-gray-100 shadow-sm py-10 px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {trustStats.map((stat) => {
              const Icon = stat.icon
              return (
                <div key={stat.label}>
                  <div className="w-12 h-12 bg-gold-500/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Icon className="h-6 w-6 text-gold-600" />
                  </div>
                  <p className="text-3xl font-bold text-teal-800">{stat.value}</p>
                  <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your jewelry needs, schedule a consultation, or book a training session.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-teal-700 text-white px-8 py-3 rounded-full font-semibold hover:bg-teal-800 transition"
            >
              Contact Us
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/bookings"
              className="bg-gold-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-gold-600 transition"
            >
              Book a Class
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}