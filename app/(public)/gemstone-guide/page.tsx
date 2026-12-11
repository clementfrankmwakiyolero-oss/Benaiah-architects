'use client'

import { useState } from 'react'
import { Gem, Sparkles, Shield, Eye, Heart, Calendar, Gift, ArrowRight } from 'lucide-react'

const gemstones = [
  {
    name: 'Diamond',
    color: 'Colorless',
    hardness: '10',
    birthstone: 'April',
    meaning: 'Strength, purity, and eternal love',
    image: '/images/gemstones/diamond.jpg',
  },
  {
    name: 'Ruby',
    color: 'Red',
    hardness: '9',
    birthstone: 'July',
    meaning: 'Passion, courage, and prosperity',
    image: '/images/gemstones/ruby.jpg',
  },
  {
    name: 'Sapphire',
    color: 'Blue',
    hardness: '9',
    birthstone: 'September',
    meaning: 'Wisdom, royalty, and divine favor',
    image: '/images/gemstones/sapphire.jpg',
  },
  {
    name: 'Emerald',
    color: 'Green',
    hardness: '7.5-8',
    birthstone: 'May',
    meaning: 'Rebirth, love, and wisdom',
    image: '/images/gemstones/emerald.jpg',
  },
  {
    name: 'Amethyst',
    color: 'Purple',
    hardness: '7',
    birthstone: 'February',
    meaning: 'Calm, balance, and peace',
    image: '/images/gemstones/amethyst.jpg',
  },
  {
    name: 'Topaz',
    color: 'Various',
    hardness: '8',
    birthstone: 'November',
    meaning: 'Strength, wisdom, and courage',
    image: '/images/gemstones/topaz.jpg',
  },
]

const anniversaryGemstones = [
  { anniversary: '1st Anniversary', gemstone: 'Gold', meaning: 'Enduring value, foundation of marriage' },
  { anniversary: '2nd Anniversary', gemstone: 'Garnet', meaning: 'Protection, deepening commitment' },
  { anniversary: '3rd Anniversary', gemstone: 'Pearl', meaning: 'Beauty formed through patience' },
  { anniversary: '4th Anniversary', gemstone: 'Blue Topaz', meaning: 'Clarity, communication, trust' },
  { anniversary: '5th Anniversary', gemstone: 'Sapphire', meaning: 'Loyalty, wisdom, faithfulness' },
  { anniversary: '6th Anniversary', gemstone: 'Amethyst', meaning: 'Peace, balance, sincerity' },
  { anniversary: '7th Anniversary', gemstone: 'Onyx', meaning: 'Strength, stability' },
  { anniversary: '8th Anniversary', gemstone: 'Tourmaline', meaning: 'Healing, creativity' },
  { anniversary: '9th Anniversary', gemstone: 'Lapis Lazuli', meaning: 'Truth, harmony' },
  { anniversary: '10th Anniversary', gemstone: 'Diamond', meaning: 'Strength, permanence' },
  { anniversary: '15th Anniversary', gemstone: 'Ruby', meaning: 'Deep love, devotion' },
  { anniversary: '20th Anniversary', gemstone: 'Emerald', meaning: 'Renewal, lasting love' },
  { anniversary: '25th Anniversary', gemstone: 'Silver', meaning: 'Reflection, elegance' },
  { anniversary: '30th Anniversary', gemstone: 'Pearl', meaning: 'Rare beauty, maturity' },
  { anniversary: '40th Anniversary', gemstone: 'Ruby', meaning: 'Enduring passion' },
  { anniversary: '50th Anniversary', gemstone: 'Gold', meaning: 'Lifetime of commitment' },
  { anniversary: '60th Anniversary', gemstone: 'Diamond', meaning: 'Eternal love' },
]

const birthstones = [
  { month: 'January', gemstone: 'Garnet', meaning: 'Protection, strength' },
  { month: 'February', gemstone: 'Amethyst', meaning: 'Peace, clarity' },
  { month: 'March', gemstone: 'Aquamarine', meaning: 'Calm, courage' },
  { month: 'April', gemstone: 'Diamond', meaning: 'Purity, strength' },
  { month: 'May', gemstone: 'Emerald', meaning: 'Love, renewal' },
  { month: 'June', gemstone: 'Pearl', meaning: 'Elegance, wisdom' },
  { month: 'July', gemstone: 'Ruby', meaning: 'Passion, vitality' },
  { month: 'August', gemstone: 'Peridot', meaning: 'Prosperity' },
  { month: 'September', gemstone: 'Sapphire', meaning: 'Truth, loyalty' },
  { month: 'October', gemstone: 'Opal', meaning: 'Hope, creativity' },
  { month: 'November', gemstone: 'Citrine', meaning: 'Joy, abundance' },
  { month: 'December', gemstone: 'Turquoise', meaning: 'Protection, luck' },
]

type GiftTab = 'anniversary' | 'birthstone'

export default function GemstoneGuidePage() {
  const [activeTab, setActiveTab] = useState<GiftTab>('anniversary')
  const [selectedAnniversary, setSelectedAnniversary] = useState(anniversaryGemstones[0])
  const [selectedBirthstone, setSelectedBirthstone] = useState(birthstones[0])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-teal-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Gemstone Guide</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Learn about the unique properties, meanings, and care instructions for precious gemstones.
          </p>
        </div>
      </section>

      {/* Guide Sections */}
      <section className="py-16 container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {gemstones.map((gem) => (
            <div key={gem.name} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">
              <div className="h-48 bg-gradient-to-br from-teal-700/20 to-gold-500/20 flex items-center justify-center">
                <Gem className="h-20 w-20 text-teal-700/50" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{gem.name}</h3>
                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <p><span className="font-semibold">Color:</span> {gem.color}</p>
                  <p><span className="font-semibold">Hardness:</span> {gem.hardness} Mohs</p>
                  <p><span className="font-semibold">Birthstone:</span> {gem.birthstone}</p>
                </div>
                <p className="text-gray-700 text-sm italic">&quot;{gem.meaning}&quot;</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gemstone Gift Guide */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          {/* Section Header */}
          <div className="text-center mb-10">
            <div className="w-14 h-14 bg-teal-700/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Gift className="h-7 w-7 text-teal-700" />
            </div>
            <h2 className="text-3xl font-bold mb-3">Gemstone Gift Guide</h2>
            <p className="text-gray-600">
              Celebrate love, milestones, and birthdays with gemstones rich in meaning.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex bg-gray-100 rounded-full p-1">
              <button
                onClick={() => setActiveTab('anniversary')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition ${
                  activeTab === 'anniversary'
                    ? 'bg-teal-700 text-white shadow'
                    : 'text-gray-600 hover:text-teal-700'
                }`}
              >
                <Heart className="h-4 w-4" />
                Anniversary
              </button>
              <button
                onClick={() => setActiveTab('birthstone')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition ${
                  activeTab === 'birthstone'
                    ? 'bg-teal-700 text-white shadow'
                    : 'text-gray-600 hover:text-teal-700'
                }`}
              >
                <Calendar className="h-4 w-4" />
                Birthstone
              </button>
            </div>
          </div>

          {/* Selector */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {activeTab === 'anniversary' ? 'Select an anniversary' : 'Select a month'}
            </label>
            <select
              value={activeTab === 'anniversary' ? selectedAnniversary.anniversary : selectedBirthstone.month}
              onChange={(e) => {
                if (activeTab === 'anniversary') {
                  setSelectedAnniversary(
                    anniversaryGemstones.find((item) => item.anniversary === e.target.value)!
                  )
                } else {
                  setSelectedBirthstone(birthstones.find((item) => item.month === e.target.value)!)
                }
              }}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-teal-700/40 focus:border-teal-700"
            >
              {activeTab === 'anniversary'
                ? anniversaryGemstones.map((item) => (
                    <option key={item.anniversary} value={item.anniversary}>
                      {item.anniversary}
                    </option>
                  ))
                : birthstones.map((item) => (
                    <option key={item.month} value={item.month}>
                      {item.month}
                    </option>
                  ))}
            </select>
          </div>

          {/* Featured Card */}
          <div className="bg-gray-50 border border-gray-100 rounded-2xl p-8 text-center">
            <div className="w-16 h-16 bg-teal-700/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Gem className="h-8 w-8 text-teal-700" />
            </div>
            <p className="text-xs font-semibold text-teal-700 uppercase tracking-wide mb-1">
              {activeTab === 'anniversary' ? selectedAnniversary.anniversary : selectedBirthstone.month}
            </p>
            <p className="text-2xl font-bold mb-2">
              {activeTab === 'anniversary' ? selectedAnniversary.gemstone : selectedBirthstone.gemstone}
            </p>
            <p className="text-gray-600 italic">
              &quot;{activeTab === 'anniversary' ? selectedAnniversary.meaning : selectedBirthstone.meaning}&quot;
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-teal-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Find a Gemstone That Speaks From the Heart</h2>
          <p className="text-white/90 max-w-2xl mx-auto mb-8">
            Shop jewelry inspired by love stories, birthdays, and life&apos;s most meaningful moments.
          </p>
          <a
            href="/collections"
            className="inline-flex items-center gap-2 bg-white text-teal-700 font-semibold px-8 py-3 rounded-full hover:bg-white/90 transition"
          >
            Explore Gemstone Collections
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </section>

      {/* Care Tips */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Gemstone Care Tips</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-teal-700/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="h-8 w-8 text-teal-700" />
              </div>
              <h3 className="text-xl font-bold mb-3">Cleaning</h3>
              <p className="text-gray-600">
                Clean gemstones with mild soap and warm water. Avoid harsh chemicals and ultrasonic cleaners for delicate stones.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-teal-700/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-teal-700" />
              </div>
              <h3 className="text-xl font-bold mb-3">Storage</h3>
              <p className="text-gray-600">
                Store gemstones separately to prevent scratching. Use soft cloth bags or padded jewelry boxes.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-teal-700/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="h-8 w-8 text-teal-700" />
              </div>
              <h3 className="text-xl font-bold mb-3">Inspection</h3>
              <p className="text-gray-600">
                Have your gemstone jewelry inspected annually to ensure settings are secure and stones are undamaged.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}