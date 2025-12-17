import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, ShoppingCart, MessageCircle, Truck, Leaf, Star } from 'lucide-react'


// Floreria Fernandos – Estilo A: Elegante Natural
// Paleta: Verde oscuro / Esmeralda / Beige
// Logo: /public/logo.png
// Imágenes: /public/flores/*.jpg

export default function App(){
  const [tab, setTab] = useState('inicio')
  const [cartCount, setCartCount] = useState(0)

  const bouquets = [
    { id: 1, name: 'Ramos de cumpleaños', price: '$650', desc: 'Colores vivos, ideal para cumpleaños.', img: '/images/Flor1.png' },
    { id: 2, name: 'Coronas', price: '$780', desc: 'Perfecto para bodas y eventos.', img: '/images/Flor2.png' },
    { id: 3, name: 'Ramos Mixtos', price: '$540', desc: 'Rosas rojas clásicas.', img: '/images/Flor3.png' },
    { id: 4, name: 'Ramos Extravagantes', price: '$700', desc: 'Suave y delicado.', img: '/images/Flor4.png' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-950 via-emerald-900 to-teal-900 text-slate-100">

      {/* HEADER */}
      <header className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src="/images/Logo.jpg" alt="Floreria Fernandos" className="w-20 h-20 rounded-xl bg-white p-2" />
          <div>
            <h1 className="text-2xl font-extrabold">Florería Fernandos</h1>
            <p className="text-sm text-emerald-200">Elegancia natural en cada detalle</p>
          </div>
        </div>

        <nav className="flex items-center gap-4">
          {['inicio','flores','contacto'].map(t => (
            <button key={t} onClick={()=>setTab(t)} className={`px-4 py-2 rounded-full font-medium ${tab===t ? 'bg-emerald-700 text-white' : 'text-emerald-200 hover:text-white'}`}>{t.charAt(0).toUpperCase()+t.slice(1)}</button>
          ))}
          <button className="flex items-center gap-2 bg-amber-400 text-emerald-950 px-3 py-2 rounded-full font-bold">
            <ShoppingCart size={16}/> {cartCount}
          </button>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-6 pb-24">

        {/* HERO */}
        <section className="grid md:grid-cols-2 gap-10 items-center mt-10">
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6}}>
            <h2 className="text-5xl font-extrabold text-amber-300">Flores que hablan por ti</h2>
            <p className="mt-4 text-emerald-100">Creamos arreglos florales artesanales para momentos importantes. Cada ramo es diseñado con flores frescas seleccionadas cuidadosamente.</p>
            <div className="mt-6 flex gap-4">
              <button onClick={()=>setTab('flores')} className="px-6 py-3 bg-amber-400 text-emerald-950 rounded-full font-semibold">Ver catálogo</button>
              <button onClick={()=>setTab('contacto')} className="px-6 py-3 border border-emerald-400 rounded-full">Contacto</button>
            </div>
          </motion.div>
          <motion.img src="/images/Hero.jpg" className="rounded-2xl shadow-lg" initial={{opacity:0}} animate={{opacity:1}} />
        </section>

        {/* BENEFICIOS */}
        <section className="mt-20 grid md:grid-cols-3 gap-6">
          {[{icon:Leaf,title:'Flores frescas',txt:'Seleccionadas diariamente.'},{icon:Truck,title:'Entrega puntual',txt:'Servicio local confiable.'},{icon:Star,title:'Calidad premium',txt:'Diseño floral profesional.'}].map((b,i)=>(
            <div key={i} className="bg-white/10 backdrop-blur rounded-xl p-6">
              <b.icon className="text-amber-300" />
              <h3 className="mt-3 font-bold">{b.title}</h3>
              <p className="text-sm text-emerald-200">{b.txt}</p>
            </div>
          ))}
        </section>

        {/* INICIO */}
        {tab==='inicio' && (
          <section className="mt-20 grid md:grid-cols-2 gap-8 bg-white/10 p-8 rounded-2xl">
            <div>
              <h3 className="text-2xl font-bold text-amber-300">Visítanos</h3>
              <p className="text-emerald-200 mt-2">C. Washington 1838, Centro, 64000 Monterrey, N.L.</p>
              <iframe className="mt-4 rounded-xl" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3595.8512504749756!2d-100.33395652514692!3d25.676225212132834!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x866295f9ef213971%3A0x6f3c7418a302486c!2sFloreria%20Fernando&#39;s.!5e0!3m2!1ses-419!2smx!4v1765931464820!5m2!1ses-419!2smx"  width="100%" height="260" loading="lazy"></iframe>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-amber-300">Horarios</h3>
              <p className="mt-2">L–V 9:00–19:00</p>
              <p>Sábados 9:00–15:00</p>
              <p className="mt-4">Pedidos personalizados y eventos especiales.</p>
            </div>
          </section>
        )}

        {/* FLORES */}
        {tab==='flores' && (
          <section className="mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {bouquets.map(b => (
              <div key={b.id} className="bg-white rounded-xl overflow-hidden text-slate-800">
                <img src={b.img} className="h-56 w-full object-cover" />
                <div className="p-5">
                  <h4 className="font-bold">{b.name}</h4>
                  <p className="text-sm text-slate-600">{b.desc}</p>
                  <div className="mt-2 flex justify-between items-center">
                    <span className="font-bold text-emerald-700">{b.price}</span>
                    <button onClick={()=>setCartCount(c=>c+1)} className="px-3 py-1 bg-emerald-700 text-white rounded-full text-sm">Agregar</button>
                  </div>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* CONTACTO */}
        {tab==='contacto' && (
          <section className="mt-20 bg-white/10 p-8 rounded-2xl grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-amber-300">Contáctanos</h3>
              <p className="flex gap-2"><MessageCircle/> WhatsApp: +52 1 81 1105 1153</p>
              <p className="flex gap-2"><Mail/> ventas@floreriafernandos.com</p>
              <p className="flex gap-2"><Phone/> Atención personalizada</p>
            </div>
            <div className="flex items-center justify-center text-center">
              <p className="text-emerald-200">Resolvemos tus pedidos el mismo día.
                Atención humana y directa.</p>
            </div>
          </section>
        )}

      </main>

      <footer className="py-10 text-center text-sm text-emerald-300">
        © {new Date().getFullYear()} Florería Fernandos · Elegancia natural
      </footer>
    </div>
  )
}
