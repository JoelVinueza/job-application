import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const jobs = [
  {
    id: 1,
    title: "Coordinador de Técnicos",
    company: "Mr.FIX-IT",
    location: "Medellín, Antioquia",
    salary: "Salario a convenir",
    type: "Presencial",
    date: "28 de enero",
    description: [
      "Supervisar actividades técnicas de mantenimineto y reparación de celulares.",
      "Coordinar equipo técnico con sistema de asignación de tareas.",
      "Anticipar problemas, proponer mejoras y soluciones para garantizar la calidad y eficiencia.",
      "Gestionar y controlar el inventario de piezas y suministros técnologicos.",
      "Controlar reespaldos y recuperación de información de clientes.",
      "Diseñar herramientas y rutas para trabajos especiales y específicos.",
      "Generar estrategias para un desarrollo de actividades optimo.",
    ],
  },
  {
    id: 2,
    title: "Coordinador de TI - Infraestructuras",
    company: "Sun Valley Investments",
    location: "Medellín, Antioquia",
    salary: "2'000.000 COP$ (Mensual)",
    type: "Presencial",
    date: "25 de enero",
    description: [
      "Coordinar el equipo de soporte técnico y/o servicios de TI.",
      "Automatizar procesos empresariales usando IA.",
      "Trabajar con APIs y servicios en la nube.",
    ],
  },
  {
    id: 3,
    title: "Desarrollador de software",
    company: "MSLARCO DESARROLLO",
    location: "Medellín, Antioquia",
    salary: "No especificado",
    type: "Presencial",
    date: "6 de enero",
    description: [
      "Desarrollo y mantenimiento de aplicaciones web.",
      "Trabajo en equipo bajo metodología ágil.",
    ],
  },
];

function App() {
   const [selectedJob, setSelectedJob] = useState(jobs[0]);
  return (
   <div className="w-full min-h-screen  bg-sky-50">

      {/* Top bar */}
      <div className="w-full">
        <div className="max-w-[1200px] mx-auto px-6 py-4 flex items-center gap-6">

          {/* Logo */}
          <h1 className="text-xl font-bold text-blue-700 whitespace-nowrap">
            Job application
          </h1>

          {/* Search */}
          <div className="flex flex-1 items-center bg-white rounded-full shadow px-5 py-2 gap-4">

            <input
              type="text"
              placeholder="Cargo o categoría"
              className="flex-1 text-sm outline-none placeholder-gray-400"
            />

            <div className="w-px h-6 bg-gray-300" />

            <input
              type="text"
              placeholder="Lugar"
              className="w-32 text-sm outline-none placeholder-gray-400"
            />

            <button className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white">
              🔍
            </button>
          </div>

         <div className="flex items-center gap-4">
            {/* Notificaciones */}
            <div className="relative flex items-center gap-1 text-sm text-gray-700 cursor-pointer">
              <span>Notificaciones</span>

              {/* Badge */}
              <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                !
              </span>
            </div>

            {/* Usuario */}
            <div className="flex items-center gap-2 cursor-pointer">
              <span className="text-sm font-medium text-gray-900">
                Usuario
              </span>
              <div className="w-8 h-8 rounded-full bg-gray-300" />
            </div>
          </div>

        </div>
      </div>

    {/* MAIN CONTENT */}
      <main className="max-w-[1200px] mx-auto px-6 py-6 grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* LEFT LIST */}
        <section className="space-y-4">
          {jobs.map((job) => (
            <div
              key={job.id}
              onClick={() => setSelectedJob(job)}
              className={`bg-white rounded-xl p-4 cursor-pointer border ${
                selectedJob.id === job.id
                  ? "border-blue-500"
                  : "border-gray-200"
              }`}
            >
              {job.urgent && (
                <span className="text-xs text-red-500 font-semibold">
                  Se precisa urgente · Empleo destacado
                </span>
              )}

              <h3 className="font-semibold text-gray-900 mt-1">
                {job.title}
              </h3>

              <p className="text-sm text-gray-700">{job.company}</p>
              <p className="text-sm text-gray-500">{job.location}</p>

              <div className="mt-2 text-sm text-gray-600">
                <p>{job.salary}</p>
                <p>{job.type}</p>
              </div>

              <p className="text-xs text-gray-400 mt-2">
                {job.date}
              </p>
            </div>
          ))}
        </section>

        {/* RIGHT DETAIL */}
        <section className="md:col-span-2 bg-white rounded-xl p-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {selectedJob.title}
          </h2>

          <p className="text-blue-600 font-medium mt-1">
            {selectedJob.company}
          </p>

          <p className="text-gray-500 mb-4">
            {selectedJob.location}
          </p>

          <div className="flex items-center gap-3 mb-6">
            <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold">
              Postularme
            </button>
          </div>

          <div className="space-y-2 text-gray-700 text-sm">
            <p>💰 {selectedJob.salary}</p>
            <p>📄 Contrato indefinido</p>
            <p>🕒 Tiempo completo</p>
            <p>🏠 {selectedJob.type}</p>
          </div>

          <hr className="my-6" />
          <div className="flex-auto space-x-8">
            <h1 className="text-xl font-bold text-gray-900">Descripción</h1>
            <ul className="list-disc list-inside space-y-2 text-gray-700 py-4">
              {selectedJob.description.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

      </main>
      

    </div>

    



  )
}

export default App
