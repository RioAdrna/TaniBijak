import React, { useState } from 'react'
import { StatCard } from '../../components/ui/Card'
import {
  CloudSun, Cloud, CloudRain, Sun, Droplets,
  Wind, Thermometer, Eye, Gauge, MapPin, CalendarDays, RefreshCcw
} from 'lucide-react'

const mockCuaca = {
  lokasi: 'Kab. Semarang, Jawa Tengah',
  lastUpdate: '05 Mei 2025, 11:00 WIB',
  sekarang: { temp: 28, feels: 30, humidity: 72, wind: 12, visibility: 10, pressure: 1013, condition: 'Berawan Sebagian', rain: 20 },
  prakiraan: [
    { hari: 'Sen', icon: CloudSun, temp_max: 30, temp_min: 24, rain: 20, kondisi: 'Berawan' },
    { hari: 'Sel', icon: CloudRain, temp_max: 27, temp_min: 22, rain: 80, kondisi: 'Hujan' },
    { hari: 'Rab', icon: Cloud,    temp_max: 25, temp_min: 21, rain: 60, kondisi: 'Mendung' },
    { hari: 'Kam', icon: Sun,      temp_max: 32, temp_min: 25, rain: 5,  kondisi: 'Cerah' },
    { hari: 'Jum', icon: CloudSun, temp_max: 31, temp_min: 24, rain: 15, kondisi: 'Cerah Berawan' },
    { hari: 'Sab', icon: CloudRain,temp_max: 26, temp_min: 22, rain: 70, kondisi: 'Hujan Ringan' },
    { hari: 'Min', icon: Sun,      temp_max: 33, temp_min: 25, rain: 10, kondisi: 'Cerah' },
  ],
  rekomendasiCuaca: [
    { kondisi: 'Siram pagi hari', desc: 'Kelembaban sedang, siram tanaman sebelum jam 9 pagi', level: 'info' },
    { kondisi: 'Waspada hujan lebat', desc: 'Selasa-Rabu berpotensi hujan lebat. Periksa drainase lahan.', level: 'warning' },
    { kondisi: 'Cuaca ideal untuk penyemprotan', desc: 'Senin-Kamis kondisi angin ringan, ideal untuk pestisida.', level: 'success' },
  ],
}

const rekWarna = { info: 'bg-blue-50 border-blue-200 text-blue-800', warning: 'bg-yellow-50 border-yellow-200 text-yellow-800', success: 'bg-green-50 border-green-200 text-green-800' }

const Cuaca = () => {
  const [aktifHari, setAktifHari] = useState(0)

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-sky-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <p className="text-sky-200 text-sm flex items-center gap-1.5">
              <MapPin size={14} /> {mockCuaca.lokasi}
            </p>
            <h2 className="text-4xl font-bold mt-2">{mockCuaca.sekarang.temp}°C</h2>
            <p className="text-sky-100 text-lg mt-1 flex items-center gap-2">
              <CloudSun size={20} /> {mockCuaca.sekarang.condition}
            </p>
            <p className="text-sky-200 text-xs mt-2 flex items-center gap-1.5">
              <RefreshCcw size={11} /> {mockCuaca.lastUpdate}
            </p>
          </div>
          <div className="text-center">
            <CloudSun size={80} strokeWidth={1} className="text-white/80" />
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard icon={Droplets}     label="Kelembaban"    value={`${mockCuaca.sekarang.humidity}%`}    color="info" />
        <StatCard icon={Wind}         label="Kec. Angin"    value={`${mockCuaca.sekarang.wind} km/h`}    color="primary" />
        <StatCard icon={Thermometer}  label="Terasa Seperti" value={`${mockCuaca.sekarang.feels}°C`}    color="warning" />
        <StatCard icon={Gauge}        label="Tekanan Udara" value={`${mockCuaca.sekarang.pressure} hPa`} color="accent" />
      </div>

      {/* Detail row */}
      <div className="grid grid-cols-2 gap-4">
        <div className="card">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Eye size={18} strokeWidth={1.8} className="text-blue-500" /> Detail Cuaca
          </h3>
          <div className="space-y-3">
            {[
              { label: 'Jarak Pandang',    val: `${mockCuaca.sekarang.visibility} km`, Icon: Eye },
              { label: 'Risiko Hujan',     val: `${mockCuaca.sekarang.rain}%`,         Icon: CloudRain },
              { label: 'Tekanan Udara',    val: `${mockCuaca.sekarang.pressure} hPa`,  Icon: Gauge },
            ].map(({ label, val, Icon }, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <span className="text-sm text-gray-500 flex items-center gap-2">
                  {React.createElement(Icon, { size: 14, strokeWidth: 1.8, className: 'text-blue-400' })} {label}
                </span>
                <span className="font-bold text-gray-800 text-sm">{val}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <CloudSun size={18} strokeWidth={1.8} className="text-sky-500" /> Kondisi Lahan
          </h3>
          <div className="space-y-3">
            {[
              { label: 'Kondisi Tanam',    val: 'Sangat Baik', color: 'text-green-600' },
              { label: 'Risiko Hama',      val: 'Rendah',      color: 'text-green-600' },
              { label: 'Evapotranspirasi', val: '4.2 mm/hari', color: 'text-blue-600' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <span className="text-sm text-gray-500">{item.label}</span>
                <span className={`font-bold text-sm ${item.color}`}>{item.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 7-day forecast */}
      <div className="card">
        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
          <CalendarDays size={18} strokeWidth={1.8} className="text-gray-500" /> Prakiraan 7 Hari
        </h3>
        <div className="grid grid-cols-7 gap-2">
          {mockCuaca.prakiraan.map((p, i) => (
            <button key={i} onClick={() => setAktifHari(i)}
              className={`flex flex-col items-center p-2 rounded-2xl transition-all ${aktifHari===i ? 'bg-sky-500 text-white shadow-md' : 'bg-gray-50 hover:bg-gray-100 text-gray-700'}`}>
              <span className="text-xs font-bold mb-1">{p.hari}</span>
              {React.createElement(p.icon, { size: 22, strokeWidth: 1.5, className: aktifHari===i ? 'text-white' : 'text-sky-400' })}
              <span className="text-xs font-bold mt-1">{p.temp_max}°</span>
              <span className={`text-xs ${aktifHari===i ? 'text-sky-200' : 'text-gray-400'}`}>{p.temp_min}°</span>
            </button>
          ))}
        </div>
        {/* Selected day detail */}
        <div className="mt-4 p-4 bg-sky-50 rounded-xl border border-sky-100">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <p className="font-bold text-gray-800">{mockCuaca.prakiraan[aktifHari].kondisi}</p>
              <p className="text-sm text-gray-500">Hujan: {mockCuaca.prakiraan[aktifHari].rain}%</p>
            </div>
            <div className="flex gap-4 text-sm">
              <span className="text-red-500 font-bold">↑ {mockCuaca.prakiraan[aktifHari].temp_max}°C</span>
              <span className="text-blue-500 font-bold">↓ {mockCuaca.prakiraan[aktifHari].temp_min}°C</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="card">
        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Droplets size={18} strokeWidth={1.8} className="text-sky-500" /> Rekomendasi Berdasarkan Cuaca
        </h3>
        <div className="space-y-3">
          {mockCuaca.rekomendasiCuaca.map((r, i) => (
            <div key={i} className={`p-4 rounded-xl border ${rekWarna[r.level]}`}>
              <p className="font-bold text-sm">{r.kondisi}</p>
              <p className="text-xs mt-1 opacity-80">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Cuaca
