import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import * as Icons from 'lucide-react'

function PhotoGallery({ photos = [], onSelect, selectedPhotoId }) {
  const [loaded, setLoaded] = useState({})

  const handleLoad = id => setLoaded(prev => ({ ...prev, [id]: true }))

  return (
    <section className="max-w-screen-xl mx-auto px-6 py-12">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        <AnimatePresence>
          {photos.map((p, idx) => {
            const isSelected = p.id === selectedPhotoId
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: idx * 0.08, type: 'spring', stiffness: 280 }}
                whileHover={{ scale: 1.03 }}
                className={[
                  'bg-white/70 backdrop-blur-md rounded-[20px] shadow-lg p-6',
                  'ring-2 ring-transparent hover:ring-indigo-400 transition-all duration-300'
                ].join(' ')}
              >
                <div className="relative overflow-hidden rounded-[20px]">
                  <img
                    src={`https://images.pexels.com/photos/34583117/pexels-photo-34583117.jpeg}`}
                    alt={p.filename}
                    className="w-full h-64 object-cover"
                    onLoad={() => handleLoad(p.id)}
                    onError={e => { e.currentTarget.src = 'https://placehold.co/400x300/e2e8f0/64748b?text=Photo' }}
                  />
                  {!loaded[p.id] && (
                    <div className="absolute inset-0 flex items-center justify-center bg-white/50">
                      <Icons.Loader className="w-6 h-6 text-indigo-600 animate-spin" />
                    </div>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="font-jakarta font-semibold text-xs text-gray-800 truncate">
                    {p.filename}
                  </span>
                  <button
                    onClick={() => onSelect(p.id)}
                    className={[
                      'px-4 py-2 rounded-full font-jakarta text-sm font-medium transition',
                      'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500',
                      isSelected
                        ? 'bg-indigo-600 text-white shadow-md'
                        : 'bg-white/80 text-indigo-700 hover:bg-indigo-50'
                    ].join(' ')}
                    aria-pressed={isSelected}
                  >
                    {isSelected ? (
                      <span className="flex items-center gap-2">
                        <Icons.Check className="w-4 h-4" />
                        Selected
                      </span>
                    ) : (
                      'Select'
                    )}
                  </button>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </section>
  )
}

export default PhotoGallery;