import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import authService from '../../services/authService'
import { Wheat, Mail, Lock, LogIn, AlertTriangle, Loader2 } from 'lucide-react'

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await authService.login(form)
      login(res.user, res.token)
      navigate(res.user.role === 'admin' ? '/admin/dashboard' : '/dashboard')
    } catch (err) {
      setError(err.message || 'Login gagal. Periksa kembali email dan password Anda.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-800 via-primary-700 to-primary-900 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-white/5 rounded-full" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-white/5 rounded-full" />
        <div className="absolute top-1/2 left-1/4 w-48 h-48 bg-white/5 rounded-full" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-2xl p-8 fade-in">
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-primary-700 to-primary-900 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
              <Wheat size={32} className="text-white" strokeWidth={1.5} />
            </div>
            <h1 className="text-2xl font-bold text-gray-800">Selamat Datang!</h1>
            <p className="text-gray-500 text-sm mt-1">Masuk ke platform <span className="font-semibold text-primary-700">TaniBijak</span></p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm mb-5 flex items-center gap-2">
              <AlertTriangle size={16} /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="label">Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="email" name="email" value={form.email} onChange={handleChange} required
                  placeholder="email@tanibijak.id" className="input-field pl-11" />
              </div>
            </div>
            <div>
              <label className="label">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="password" name="password" value={form.password} onChange={handleChange} required
                  placeholder="••••••••" className="input-field pl-11" />
              </div>
            </div>
            <button type="submit" disabled={loading}
              className="btn-primary w-full py-3 text-base flex items-center justify-center gap-2">
              {loading ? <><Loader2 size={18} className="animate-spin" /> Memproses...</> : <><LogIn size={18} /> Masuk</>}
            </button>
          </form>

          <div className="mt-5 p-4 bg-amber-50 rounded-xl text-xs text-amber-800 border border-amber-200">
            <p className="font-bold mb-1 flex items-center gap-1.5"><AlertTriangle size={13} className="text-amber-500" /> Demo Login:</p>
            <p>👨‍💼 Admin: <code className="bg-amber-100 px-1 rounded">admin@tanibijak.id</code> / <code className="bg-amber-100 px-1 rounded">admin123</code></p>
            <p className="mt-0.5">🧑‍🌾 User: Email apa saja / Password apa saja</p>
          </div>

          <p className="text-center text-sm text-gray-500 mt-6">
            Belum punya akun?{' '}
            <Link to="/register" className="text-primary-700 font-semibold hover:underline">Daftar Sekarang</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
