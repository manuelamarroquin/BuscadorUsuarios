import Card from './Components/Cards'
import SearchInput from './Components/Searchinput'
import Modal from './Components/VentanaModal'
import { useState, useEffect, useCallback } from 'react'
import { useAuth } from './Context/AuthContext'
import axios from 'axios'

export default function App() {
  const [usuarios, setUsuarios] = useState([])
  const [filtrados, setFiltrados] = useState([])
  const [error, setError] = useState(null)
  const [modalUsuario, setModalUsuario] = useState(null)
  const [cargando, setCargando] = useState(false)
  const { logout } = useAuth() 

  const obtenerUsuarios = async () => {
    try {
      const response = await axios.get('http://localhost:4000/usuarios')
      setUsuarios(response.data)
      setFiltrados(response.data)
    } catch (err) {
      setError('Error al cargar usuarios')
      console.log(error)
    }
  }

  useEffect(() => {
    obtenerUsuarios()
  }, [])

  const filtrarUsuarios = useCallback((query) => {
    setCargando(true)
    setTimeout(() => {
      const q = query.trim().toLowerCase()
      const resultados = usuarios.filter(usuario =>
        [usuario.nombre, usuario.apellidos, usuario.perfil, usuario.intereses, usuario.correo].some(campo =>
          String(campo).toLowerCase().includes(q)
        )
      )
      setFiltrados(resultados)
      setCargando(false)
    }, 1000)
  }, [usuarios])

  return (
    <div className="p-4 relative">
      <h1 className="text-2xl font-bold mb-4 text-center">BUSCADOR DE USUARIOS</h1>
      <button
          onClick={logout}
          className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
        >
          Cerrar Sesión
        </button>
      <SearchInput onSearch={filtrarUsuarios} />

      {cargando ? (
        <div className="flex justify-center mt-10">
          <div className="w-12 h-12 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          {filtrados.map(usuario => (
            <div key={usuario.id} onClick={() => setModalUsuario(usuario)}>
              <Card usuario={usuario} />
            </div>
          ))}
        </div>
      )}

      {modalUsuario && (
        <Modal usuario={modalUsuario} onClose={() => setModalUsuario(null)} />
      )}
    </div>
  )
}