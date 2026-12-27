import { useLayoutEffect, useRef } from 'react'
import './Modal.css'

// Fills the screen and draws its own backdrop, so a click on the dialog
// element itself is a click outside the content.
export default function Modal({ className, label, onClose, children }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    // Closing before removal lets the browser return focus to the opener.
    return () => dialog.close()
  }, [])

  return (
    <dialog
      ref={ref}
      className={'modal ' + className}
      aria-label={label}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      onCancel={(e) => {
        if (e.target !== e.currentTarget) return
        e.preventDefault()
        onClose()
      }}
      onClose={(e) => {
        // Strict Mode closes and reopens the dialog in development.
        if (e.target === e.currentTarget && !e.currentTarget.open) onClose()
      }}
    >
      {children}
    </dialog>
  )
}
