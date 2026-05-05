import api from './api'

const authService = {
  login: async (credentials) => {
    // Mock: replace with real API call
    // const response = await api.post('/auth/login', credentials)
    // return response.data
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (credentials.email === 'admin@tanibijak.id' && credentials.password === 'admin123') {
          resolve({ token: 'mock-admin-token-xyz', user: { id: 1, name: 'Admin TaniBijak', email: credentials.email, role: 'admin', avatar: null } })
        } else if (credentials.email && credentials.password) {
          resolve({ token: 'mock-user-token-abc', user: { id: 2, name: 'Budi Santoso', email: credentials.email, role: 'user', avatar: null, phone: '08123456789', location: 'Jawa Tengah' } })
        } else {
          reject({ message: 'Email atau password salah' })
        }
      }, 800)
    })
  },

  register: async (data) => {
    // const response = await api.post('/auth/register', data)
    // return response.data
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ token: 'mock-user-token-new', user: { id: 3, name: data.name, email: data.email, role: 'user', avatar: null } })
      }, 800)
    })
  },

  logout: async () => {
    // await api.post('/auth/logout')
    return Promise.resolve()
  },

  getProfile: async () => {
    const response = await api.get('/auth/profile')
    return response.data
  },

  updateProfile: async (data) => {
    const response = await api.put('/auth/profile', data)
    return response.data
  },

  changePassword: async (data) => {
    const response = await api.put('/auth/change-password', data)
    return response.data
  },
}

export default authService
