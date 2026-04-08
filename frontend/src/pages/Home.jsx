import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { faker } from '@faker-js/faker'
import * as Icons from 'lucide-react'
import Header from '../components/Header'
import PhotoGallery from '../components/PhotoGallery'
import SelectedPhotoModal from '../components/SelectedPhotoModal'
import Footer from '../components/Footer'

const fake = {
  photos: Array.from({ length: 9 }, (_, i) => ({
    id: faker.string.uuid(),
    filename: `wedding-photo-${i + 1}.jpg`,
    url: `imgwedding couple outdoor ${i + 1}`
  }))
}

export default function Home() {
  const [photos, setPhotos] = useState(() => fake.photos)
  const [selectedId, setSelectedId] = useState(null)
  const [confirmingId, setConfirmingId] = useState(null)

  const handleSelect = id => {
    setSelectedId(id)
    setConfirmingId(id)
  }

  const handleCancel = () => {
    setConfirmingId(null)
  }

  const handleConfirm = () => {
    setPhotos(prev => prev.map(p => p.id === selectedId ? { ...p, confirmed: true } : p))
    setConfirmingId(null)
  }

  const confirmedCount = photos.filter(p => p.confirmed).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-indigo-100 font-jakarta">
      <Header />
      <main className="pt-32 pb-20">
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-screen-xl mx-auto px-6 text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight">Your Wedding Moments</h1>
          <p className="mt-6 text-lg md:text-xl text-gray-700 max-w-2xl mx-auto">
            Select your favorite shots from the big day. Confirm your choices with a single click.
          </p>
          <div className="mt-8 inline-flex items-center gap-3 bg-white/70 backdrop-blur-md rounded-full px-6 py-3 shadow-md">
            <Icons.Heart className="w-5 h-5 text-indigo-600" />
            <span className="font-semibold text-gray-800">{confirmedCount} confirmed</span>
          </div>
        </motion.section>

        <PhotoGallery photos={photos} onSelect={handleSelect} selectedPhotoId={selectedId} />
      </main>

      <AnimatePresence>
        {confirmingId && (
          <SelectedPhotoModal
            photo={photos.find(p => p.id === confirmingId)}
            onConfirm={handleConfirm}
            onCancel={handleCancel}
          />
        )}
      </AnimatePresence>

      <Footer />
    </div>
  )
}