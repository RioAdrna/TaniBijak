import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import authService from '../../services/authService'
import { Wheat, Mail, Lock, User, MapPin, LogIn, AlertTriangle, Loader2, ChevronRight } from 'lucide-react'

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', location: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirmPassword) { setError('Password dan konfirmasi password tidak cocok.'); return }
    if (form.password.length < 6) { setError('Password minimal 6 karakter.'); return }
    setLoading(true)
    try {
      const res = await authService.register(form)
      login(res.user, res.token)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message || 'Registrasi gagal. Coba lagi.')
    } finally {
      setLoading(false)
    }
  }

  const fields = [
    { label: 'Nama Lengkap',           name: 'name',            type: 'text',     Icon: User,    placeholder: 'Nama lengkap Anda' },
    { label: 'Email',                   name: 'email',           type: 'email',    Icon: Mail,    placeholder: 'email@tanibijak.id' },
    { label: 'Lokasi (Kab/Kota)',       name: 'location',        type: 'text',     Icon: MapPin,  placeholder: 'Kab. Semarang' },
    { label: 'Password',                name: 'password',        type: 'password', Icon: Lock,    placeholder: '••••••••' },
    { label: 'Konfirmasi Password',     name: 'confirmPassword', type: 'password', Icon: Lock,    placeholder: '••••••••' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-800 via-primary-700 to-primary-900 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-white/5 rounded-full" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-white/5 rounded-full" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-2xl p-8 fade-in">
          {/* Logo */}
          <div className="flex flex-col items-center mb-7">
            <div className="w-16 h-16 bg-gradient-to-br from-primary-700 to-primary-900 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
              <Wheat size={32} className="text-white" strokeWidth={1.5} />
            </div>
            <h1 className="text-2xl font-bold text-gray-800">Daftar Akun Baru</h1>
            <p className="text-gray-500 text-sm mt-1">Bergabung dengan <span className="font-semibold text-primary-700">TaniBijak</span> sekarang</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm mb-5 flex items-center gap-2">
              <AlertTriangle size={16} /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map(({ label, name, type, Icon, placeholder }) => (
              <div key={name}>
                <label className="label">{label}</label>
                <div className="relative">
                  <Icon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type={type}
                    name={name}
                    value={form[name]}
                    onChange={handleChange}
                    required
                    placeholder={placeholder}
                    className="input-field pl-11"
                  />
                </div>
              </div>
            ))}

            <button type="submit" disabled={loading}
              className="btn-primary w-full py-3 text-base flex items-center justify-center gap-2 mt-2">
              {loading
                ? <><Loader2 size={18} className="animate-spin" /> Memproses...</>
                : <><LogIn size={18} /> Buat Akun</>
              }
            </button>
          </form>

          <div className="mt-5 p-4 bg-primary-50 rounded-xl text-xs text-primary-700 border border-primary-100">
            <p className="font-semibold flex items-center gap-1"><ChevronRight size={12} /> Dengan mendaftar, Anda menyetujui syarat & ketentuan TaniBijak.</p>
          </div>

          <p className="text-center text-sm text-gray-500 mt-5">
            Sudah punya akun?{' '}
            <Link to="/login" className="text-primary-700 font-semibold hover:underline">Masuk Sekarang</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Register
