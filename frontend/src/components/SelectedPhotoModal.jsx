import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

export default function SelectedPhotoModal({ photo, onConfirm, onCancel }) {
  if (!photo) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-30 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={onCancel}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 200 }}
        className="bg-white/10 backdrop-blur-md rounded-[20px] shadow-2xl py-8 px-12 max-w-xl w-full mx-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col items-center gap-8">
          <img
            src={photo.url}
            alt={photo.filename}
            className="max-w-xs w-full rounded-[20px] shadow-lg"
            onError={(e) => (e.currentTarget.src = 'imgwedding placeholder')}
          />
          <p className="font-jakarta text-white/90 text-lg tracking-wide">{photo.filename}</p>
          <div className="flex gap-6">
            <button
              onClick={onCancel}
              className="px-8 py-4 rounded-full bg-white/20 hover:bg-white/30 text-white font-jakarta text-sm tracking-wide transition"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 to-indigo-500 hover:from-purple-500 hover:to-indigo-400 text-white font-jakarta text-sm tracking-wide shadow-lg transition"
            >
              Confirm Selection
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}