"use client"

import { useEffect } from "react"
import { CheckCircle2, X } from "lucide-react"

interface SuccessNotificationProps {
  show: boolean
  onClose: () => void
}

export function SuccessNotification({ show, onClose }: SuccessNotificationProps) {
  useEffect(() => {
    if (show) {
      // Play success sound
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
      const oscillator = audioContext.createOscillator()
      const gain = audioContext.createGain()

      oscillator.connect(gain)
      gain.connect(audioContext.destination)

      // Create a pleasant success tone
      oscillator.frequency.value = 800
      gain.gain.setValueAtTime(0.3, audioContext.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5)

      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + 0.5)

      // Auto close after 5 seconds
      const timer = setTimeout(() => {
        onClose()
      }, 5000)

      return () => clearTimeout(timer)
    }
  }, [show, onClose])

  if (!show) return null

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-slide-in-right">
      <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg shadow-2xl p-5 flex items-center gap-4 min-w-80 border border-green-400/30">
        <div className="flex-shrink-0">
          <CheckCircle2 className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-lg">Success!</h3>
          <p className="text-sm text-green-50 mt-1">
            Your appointment request has been submitted successfully. We'll contact you shortly!
          </p>
        </div>
        <button
          onClick={onClose}
          className="flex-shrink-0 hover:bg-green-600/30 rounded-full p-1.5 transition-colors"
          aria-label="Close notification"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
