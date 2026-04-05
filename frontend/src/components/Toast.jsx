import { useState, useCallback } from 'react'

export function useToast() {
  const [toast, setToast] = useState(null)
  const show = useCallback((msg, type = 'ok') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }, [])
  return { toast, show }
}

export function Toast({ toast }) {
  if (!toast) return null
  return (
    <div className={`toast toast-${toast.type}`}>
      <span>{toast.type === 'ok' ? '✅' : '❌'}</span> {toast.msg}
    </div>
  )
}
