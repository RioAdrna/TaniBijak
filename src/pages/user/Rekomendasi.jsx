import React, { useState } from 'react'
import Badge from '../../components/ui/Badge'
import Modal from '../../components/ui/Modal'
import {
  Sprout, Leaf, Droplets, Thermometer, Wind,
  CloudSun, Star, ChevronRight, Filter, Search
} from 'lucide-react'

const mockRekomendasi = [
  {
    id: 1, tanaman: 'Padi IR64', skor: 95, musim: 'Hujan', suhu: '24-28°C',
    curah_hujan: '200-300mm', jenis_tanah: 'Liat', ph: '5.5-7.0',
    alasan: 'Curah hujan optimal dan suhu ideal untuk pertumbuhan padi.',
    keunggulan: ['Produktivitas tinggi', 'Tahan hama wereng', 'Masa panen 110 hari'],
    tips: 'Lakukan pemupukan berimbang NPK dan jaga ketinggian air irigasi 5-10cm.',
    kategori: 'Pangan',
  },
  {
    id: 2, tanaman: 'Jagung Manis', skor: 87, musim: 'Kemarau', suhu: '21-34°C',
    curah_hujan: '100-200mm', jenis_tanah: 'Lempung', ph: '5.6-7.5',
    alasan: 'Kelembaban tanah baik dan musim sangat cocok untuk jagung.',
    keunggulan: ['Nilai ekonomi tinggi', 'Cepat panen 75 hari', 'Tahan kekeringan ringan'],
    tips: 'Jarak tanam 70x25cm, pemupukan urea saat 3 minggu setelah tanam.',
    kategori: 'Pangan',
  },
  {
    id: 3, tanaman: 'Kedelai', skor: 78, musim: 'Kemarau', suhu: '23-30°C',
    curah_hujan: '100-200mm', jenis_tanah: 'Lempung berpasir', ph: '6.0-7.0',
    alasan: 'Rotasi tanam yang disarankan setelah padi untuk menyehatkan tanah.',
    keunggulan: ['Fiksasi nitrogen alami', 'Meningkatkan kesuburan tanah', 'Permintaan tinggi'],
    tips: 'Inokulasi benih dengan Rhizobium sebelum tanam untuk hasil optimal.',
    kategori: 'Kacang',
  },
  {
    id: 4, tanaman: 'Cabai Merah', skor: 72, musim: 'Kemarau', suhu: '25-30°C',
    curah_hujan: '600-1200mm', jenis_tanah: 'Lempung', ph: '5.5-7.0',
    alasan: 'Kondisi cuaca mendukung, namun perlu perhatian terhadap hama.',
    keunggulan: ['Harga jual tinggi', 'Permintaan stabil', 'Bisa dipanen berkali-kali'],
    tips: 'Gunakan mulsa plastik hitam perak untuk menekan gulma dan menjaga kelembaban.',
    kategori: 'Sayuran',
  },
]

const skorWarna = (skor) => {
  if (skor >= 90) return { bar: 'bg-primary-500', text: 'text-primary-700', bg: 'bg-primary-50' }
  if (skor >= 80) return { bar: 'bg-blue-500', text: 'text-blue-700', bg: 'bg-blue-50' }
  if (skor >= 70) return { bar: 'bg-yellow-500', text: 'text-yellow-700', bg: 'bg-yellow-50' }
  return { bar: 'bg-red-500', text: 'text-red-700', bg: 'bg-red-50' }
}

const Rekomendasi = () => {
  const [selected, setSelected] = useState(null)
  const [filterKat, setFilterKat] = useState('Semua')
  const [search, setSearch] = useState('')

  const kats = ['Semua', ...new Set(mockRekomendasi.map(r => r.kategori))]
  const filtered = mockRekomendasi.filter(r =>
    (filterKat === 'Semua' || r.kategori === filterKat) &&
    r.tanaman.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-800 to-primary-600 rounded-2xl p-6 text-white shadow-lg">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Sprout size={22} strokeWidth={2} /> Rekomendasi Tanam Cerdas
        </h2>
        <p className="text-primary-200 text-sm mt-1">Berdasarkan analisis cuaca, kondisi tanah, dan data historis lahan Anda</p>
        <div className="grid grid-cols-3 gap-3 mt-4">
          {[
            { label: 'Suhu Sekarang', val: '27°C', Icon: Thermometer },
            { label: 'Kelembaban',    val: '72%',  Icon: Droplets },
            { label: 'Kec. Angin',   val: '12 km/h', Icon: Wind },
          ].map(({ label, val, Icon }, i) => (
            <div key={i} className="bg-white/20 rounded-xl p-3 text-center">
              {React.createElement(Icon, { size: 20, strokeWidth: 1.8, className: 'mx-auto text-white/80 mb-1' })}
              <p className="font-bold text-lg">{val}</p>
              <p className="text-xs text-primary-200">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Filter */}
      <div className="flex gap-3 flex-wrap items-center">
        <div className="relative flex-1 min-w-[180px] max-w-xs">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Cari tanaman..." className="input-field pl-9" />
        </div>
        <div className="flex gap-2 items-center">
          <Filter size={14} className="text-gray-500" />
          {kats.map(k => (
            <button key={k} onClick={() => setFilterKat(k)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${filterKat===k ? 'bg-primary-800 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
              {k}
            </button>
          ))}
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map(r => {
          const warna = skorWarna(r.skor)
          return (
            <div key={r.id} className="card hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group"
              onClick={() => setSelected(r)}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary-50 rounded-2xl flex items-center justify-center border border-primary-100 group-hover:scale-110 transition-transform">
                    <Leaf size={24} strokeWidth={1.8} className="text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 text-lg">{r.tanaman}</h3>
                    <span className="text-xs text-gray-500">{r.kategori} · {r.musim}</span>
                  </div>
                </div>
                <div className={`text-right ${warna.text}`}>
                  <p className="text-2xl font-bold">{r.skor}</p>
                  <p className="text-xs">/ 100</p>
                </div>
              </div>

              {/* Score bar */}
              <div className="bg-gray-100 rounded-full h-2.5 mb-3 overflow-hidden">
                <div className={`h-2.5 rounded-full ${warna.bar} transition-all`} style={{ width:`${r.skor}%` }} />
              </div>

              <p className="text-sm text-gray-600 line-clamp-2 mb-3">{r.alasan}</p>

              <div className="flex items-center justify-between text-xs text-gray-400">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1"><Thermometer size={12}/> {r.suhu}</span>
                  <span className="flex items-center gap-1"><Droplets size={12}/> {r.curah_hujan}</span>
                </div>
                <span className="flex items-center gap-1 text-primary-700 font-semibold">
                  Detail <ChevronRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Detail Modal */}
      <Modal isOpen={!!selected} onClose={() => setSelected(null)} size="lg"
        title={selected?.tanaman || ''}
        footer={<button onClick={() => setSelected(null)} className="btn-primary">Tutup</button>}>
        {selected && (() => {
          const warna = skorWarna(selected.skor)
          return (
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div className={`flex-1 rounded-xl p-3 ${warna.bg}`}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-semibold text-gray-600">Skor Kesesuaian</span>
                    <span className={`text-2xl font-bold ${warna.text}`}>{selected.skor}/100</span>
                  </div>
                  <div className="bg-white/60 rounded-full h-2 overflow-hidden">
                    <div className={`h-2 rounded-full ${warna.bar}`} style={{ width:`${selected.skor}%` }} />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { label:'Musim',         val:selected.musim,        Icon:CloudSun },
                  { label:'Suhu Optimal',  val:selected.suhu,         Icon:Thermometer },
                  { label:'Curah Hujan',   val:selected.curah_hujan,  Icon:Droplets },
                  { label:'Jenis Tanah',   val:selected.jenis_tanah,  Icon:Leaf },
                  { label:'pH Tanah',      val:selected.ph,           Icon:Sprout },
                  { label:'Kategori',      val:selected.kategori,     Icon:Star },
                ].map(({ label, val, Icon }, i) => (
                  <div key={i} className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-400 flex items-center gap-1 mb-1">
                      {React.createElement(Icon, { size: 11 })} {label}
                    </p>
                    <p className="font-semibold text-sm text-gray-800">{val}</p>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="font-bold text-gray-700 mb-2 flex items-center gap-2">
                  <Star size={15} className="text-yellow-500" /> Keunggulan
                </h4>
                <ul className="space-y-1.5">
                  {selected.keunggulan.map((k, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary-500 flex-shrink-0" /> {k}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <h4 className="font-bold text-amber-800 mb-2 flex items-center gap-2">
                  <Leaf size={15} className="text-amber-600" /> Tips Budidaya
                </h4>
                <p className="text-sm text-amber-700">{selected.tips}</p>
              </div>
            </div>
          )
        })()}
      </Modal>
    </div>
  )
}

export default Rekomendasi
