
export default function Modal({ usuario, onClose }) {
  if (!usuario) return null;

  return (
    <div className="fixed inset-0 bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-96 relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-600 hover:text-black"
        >
          &times;
        </button>
        <img className="w-24 h-24 rounded-full mx-auto" src={usuario.foto} alt={usuario.nombre} />
        <h2 className="text-center text-xl font-bold mt-4">{usuario.nombre} {usuario.apellidos}</h2>
        <p className="text-center text-sm text-gray-600 mt-2">{usuario.perfil}</p>
        <p className="text-center text-sm mt-1 italic">{usuario.intereses}</p>
        <p className="text-center text-sm text-blue-500 mt-1">{usuario.correo}</p>
      </div>
    </div>
  );
}
