import datos from './assets/pages/data.json'// ← ruta correcta
// No importes index.css aquí. Va una sola vez en App o main.

function Cursos() {
  return (
    <div className="min-h-screen bg-white text-gray-800 py-10 px-6 font-sans">
      <h1 className="text-3xl font-bold text-center text-indigo-700 mb-8">
        Cursos y Servicios de Idiomas Peruanos
      </h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {datos.servicios_idiomas.map((curso) => (
          <div key={curso.id} className="border border-gray-200 rounded-lg p-5 bg-gray-50">
            <h3 className="text-xl font-semibold text-pink-600 mb-2">{curso.nombre}</h3>

            <p className="text-gray-700 mb-1">
              <span className="font-medium text-indigo-600">Fundación:</span> {curso.fundacion}
            </p>

            <p className="text-gray-700 mb-1">
              <span className="font-medium text-indigo-600">Director:</span> {curso.director}
            </p>

            <div className="text-gray-700 mb-1">
              <span className="font-medium text-indigo-600">Idiomas ofrecidos:</span>
              <ul className="list-disc list-inside ml-3">
                {curso.idiomas_ofrecidos.map((idioma, index) => (
                  <li key={index}>{idioma}</li>
                ))}
              </ul>
            </div>

            <p className="text-gray-700 mb-1">
              <span className="font-medium text-indigo-600">Modalidad:</span> {curso.modalidad}
            </p>

            <div className="text-gray-700 mb-1">
              <span className="font-medium text-indigo-600">Niveles:</span>
              <ul className="list-disc list-inside ml-3">
                {curso.niveles.map((nivel, index) => (
                  <li key={index}>{nivel}</li>
                ))}
              </ul>
            </div>

            <p className="text-gray-700 mb-1">
              <span className="font-medium text-indigo-600">Duración del ciclo:</span> {curso.duracion_ciclo}
            </p>

            <p className="text-gray-700">
              <span className="font-medium text-indigo-600">Ciudad sede:</span> {curso.ciudad_sede}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Cursos;