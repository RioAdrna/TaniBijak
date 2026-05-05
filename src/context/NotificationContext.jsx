import React, { createContext, useContext, useState } from 'react'

const NotificationContext = createContext(null)

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'warning', title: 'Risiko Kekeringan', message: 'Prediksi curah hujan rendah minggu ini. Siapkan irigasi tambahan.', read: false, time: '5 mnt lalu' },
    { id: 2, type: 'info', title: 'Musim Tanam Optimal', message: 'Ini adalah waktu terbaik untuk menanam padi varietas IR64.', read: false, time: '1 jam lalu' },
    { id: 3, type: 'danger', title: 'Serangan Hama Wereng', message: 'Terdeteksi potensi hama wereng di area Anda. Segera ambil tindakan.', read: true, time: '2 jam lalu' },
    { id: 4, type: 'info', title: 'Pemupukan Terjadwal', message: 'Jadwal pemupukan lahan Sawah Utara besok pagi.', read: true, time: '1 hari lalu' },
    { id: 5, type: 'warning', title: 'Cuaca Ekstrem', message: 'Prakiraan hujan lebat disertai angin kencang 2 hari ke depan.', read: false, time: '3 jam lalu' },
  ])

  const unreadCount = notifications.filter(n => !n.read).length

  const markAsRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
  }

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }

  const addNotification = (notif) => {
    setNotifications(prev => [{ id: Date.now(), ...notif, read: false, time: 'Baru saja' }, ...prev])
  }

  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  return (
    <NotificationContext.Provider value={{ notifications, unreadCount, markAsRead, markAllRead, addNotification, deleteNotification }}>
      {children}
    </NotificationContext.Provider>
  )
}

export const useNotification = () => {
  const ctx = useContext(NotificationContext)
  if (!ctx) throw new Error('useNotification must be used within NotificationProvider')
  return ctx
}

export default NotificationContext
