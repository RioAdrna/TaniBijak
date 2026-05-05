import React, { useState } from 'react'
import Badge from '../../components/ui/Badge'
import Table from '../../components/ui/Table'
import Modal from '../../components/ui/Modal'
import { Map, Plus, Ruler, CheckCircle2, AlertTriangle, Search, Pencil, Trash2 } from 'lucide-react'

const mockLahan = [
  { id:1, nama:'Sawah Utara',  pemilik:'Budi Santoso', luas:'1.2 Ha', jenis:'Sawah',       lokasi:'Jawa Tengah', tanaman:'Padi IR64',   kondisi:'baik' },
  { id:2, nama:'Kebun Selatan',pemilik:'Budi Santoso', luas:'0.8 Ha', jenis:'Kebun',       lokasi:'Jawa Tengah', tanaman:'Jagung',       kondisi:'baik' },
  { id:3, nama:'Lahan Timur',  pemilik:'Sari Dewi',    luas:'2.0 Ha', jenis:'Sawah',       lokasi:'Jawa Barat',  tanaman:'Padi',         kondisi:'perlu-perhatian' },
  { id:4, nama:'Kebun Besar',  pemilik:'Ahmad Fauzi',  luas:'5.5 Ha', jenis:'Perkebunan',  lokasi:'Jawa Timur',  tanaman:'Kopi',         kondisi:'baik' },
  { id:5, nama:'Sawah Barat',  pemilik:'Dewi Rahayu',  luas:'1.0 Ha', jenis:'Sawah',       lokasi:'Bali',        tanaman:'—',            kondisi:'perlu-perhatian' },
]

const kondisiStyle = { baik:'success', 'perlu-perhatian':'warning', kritis:'danger' }

const ManajemenLahan = () => {
  const [lahan, setLahan] = useState(mockLahan)
  const [search, setSearch] = useState('')
  const [showAdd, setShowAdd] = useState(false)
  const [showDelete, setShowDelete] = useState(null)
  const [selected, setSelected] = useState(null)

  const filtered = lahan.filter(l =>
    l.nama.toLowerCase().includes(search.toLowerCase()) ||
    l.pemilik.toLowerCase().includes(search.toLowerCase())
  )

  const columns = [
    { key:'nama',    label:'Nama Lahan', render:(v)=><span className="font-semibold text-gray-800">{v}</span> },
    { key:'pemilik', label:'Pemilik' },
    { key:'luas',    label:'Luas' },
    { key:'jenis',   label:'Jenis' },
    { key:'lokasi',  label:'Lokasi' },
    { key:'tanaman', label:'Tanaman' },
    { key:'kondisi', label:'Kondisi',  render:v=><Badge type={kondisiStyle[v]}>{v}</Badge> },
    { key:'id',      label:'Aksi',     render:(_,row)=>(
      <div className="flex gap-1">
        <button onClick={()=>setSelected(row)} className="p-1.5 text-blue-500 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors" title="Edit"><Pencil size={15} strokeWidth={1.8} /></button>
        <button onClick={()=>setShowDelete(row)} className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Hapus"><Trash2 size={15} strokeWidth={1.8} /></button>
      </div>
    )},
  ]

  return (
    <div className="space-y-6 fade-in">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2"><Map size={20} strokeWidth={1.8} className="text-gray-500" /> Manajemen Lahan</h2>
          <p className="text-sm text-gray-500">Pantau seluruh data lahan pertanian</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="btn-primary flex items-center gap-2"><Plus size={16} /> Tambah Lahan</button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label:'Total Lahan',      val:lahan.length,                                    Icon:Map,           color:'bg-primary-50 text-primary-700' },
          { label:'Total Luas',       val:`${lahan.reduce((s,l)=>s+parseFloat(l.luas),0).toFixed(1)} Ha`, Icon:Ruler, color:'bg-blue-50 text-blue-700' },
          { label:'Kondisi Baik',     val:lahan.filter(l=>l.kondisi==='baik').length,       Icon:CheckCircle2,  color:'bg-green-50 text-green-700' },
          { label:'Perlu Perhatian',  val:lahan.filter(l=>l.kondisi!=='baik').length,       Icon:AlertTriangle, color:'bg-yellow-50 text-yellow-700' },
        ].map(({ label, val, Icon, color }, i) => (
          <div key={i} className={`${color.split(' ')[0]} rounded-2xl p-4 flex items-center gap-3`}>
            <Icon size={24} strokeWidth={1.8} className={color.split(' ')[1]} />
            <div><p className="text-xl font-bold text-gray-800">{val}</p><p className="text-xs text-gray-500">{label}</p></div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="mb-4 flex gap-3 flex-wrap">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari lahan atau pemilik..." className="input-field pl-9 max-w-xs" />
          </div>
        </div>
        <Table columns={columns} data={filtered} loading={false} emptyMessage="Tidak ada data lahan" />
      </div>

      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title="Edit Lahan"
        footer={<><button onClick={() => setSelected(null)} className="btn-outline">Batal</button><button className="btn-primary flex items-center gap-2"><Pencil size={15}/> Simpan</button></>}>
        {selected && (
          <div className="space-y-4">
            <div><label className="label">Nama Lahan</label><input defaultValue={selected.nama} className="input-field" /></div>
            <div><label className="label">Luas (Ha)</label><input defaultValue={parseFloat(selected.luas)} className="input-field" /></div>
            <div><label className="label">Jenis</label><select defaultValue={selected.jenis} className="input-field"><option>Sawah</option><option>Kebun</option><option>Ladang</option><option>Perkebunan</option></select></div>
            <div><label className="label">Kondisi</label><select defaultValue={selected.kondisi} className="input-field"><option value="baik">Baik</option><option value="perlu-perhatian">Perlu Perhatian</option><option value="kritis">Kritis</option></select></div>
          </div>
        )}
      </Modal>

      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Tambah Lahan Baru"
        footer={<><button onClick={() => setShowAdd(false)} className="btn-outline">Batal</button><button className="btn-primary flex items-center gap-2"><Plus size={15}/> Simpan</button></>}>
        <div className="space-y-4">
          <div><label className="label">Nama Lahan</label><input className="input-field" placeholder="Nama lahan" /></div>
          <div><label className="label">Pemilik</label><input className="input-field" placeholder="Nama pemilik" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Luas (Ha)</label><input className="input-field" placeholder="1.5" /></div>
            <div><label className="label">Jenis</label><select className="input-field"><option>Sawah</option><option>Kebun</option><option>Ladang</option><option>Perkebunan</option></select></div>
          </div>
          <div><label className="label">Lokasi</label><input className="input-field" placeholder="Provinsi/Kab/Kota" /></div>
        </div>
      </Modal>

      <Modal isOpen={!!showDelete} onClose={() => setShowDelete(null)} title="Hapus Lahan"
        footer={<><button onClick={() => setShowDelete(null)} className="btn-outline">Batal</button><button onClick={() => { setLahan(p => p.filter(l => l.id !== showDelete?.id)); setShowDelete(null) }} className="btn-danger flex items-center gap-2"><Trash2 size={15}/> Hapus</button></>}>
        <p className="text-gray-600">Hapus lahan <strong>{showDelete?.nama}</strong>? Tindakan ini tidak bisa dibatalkan.</p>
      </Modal>
    </div>
  )
}

export default ManajemenLahan
