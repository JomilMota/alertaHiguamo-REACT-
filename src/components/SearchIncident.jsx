
import { useState } from 'react';

function SearchIncident({ onBuscar, loading, resultado, error }) {
    const [codigo, setCodigo] = useState('');

    function manejarEnvio(e) {
        e.preventDefault();

        if (codigo.trim()) {
            onBuscar(codigo.trim());
        }
    }

    return (
        <section className="card">
            <h2>Consultar estado de una emergencia</h2>

            <p>
                Introduce el código de seguimiento que recibiste al
                registrar tu reporte, por ejemplo INC-001.
            </p>

            <form className="form-busqueda" onSubmit={manejarEnvio}>
                <label htmlFor="codigo-incidencia">
                    Código de reporte
                </label>

                <input
                    id="codigo-incidencia"
                    value={codigo}
                    onChange={(e) => setCodigo(e.target.value)}
                    placeholder="INC-001"
                    required
                />

                <button
                    type="submit"
                    className="btn btn-primario"
                    disabled={loading}
                >
                    {loading ? 'Consultando...' : 'Consultar'}
                </button>
            </form>

            {error && (
                <p role="alert" className="mensaje-error">
                    {error}
                </p>
            )}

            {resultado && (
                <article className="tarjeta-incidencia">
                    <h3>{resultado.titulo}</h3>

                    <p><strong>Código:</strong> {resultado.id}</p>
                    <p><strong>Estado:</strong> {resultado.estado}</p>
                    <p><strong>Provincia:</strong> {resultado.provincia}</p>
                    <p><strong>Municipio:</strong> {resultado.municipio}</p>
                    <p><strong>Comunidad:</strong> {resultado.comunidad}</p>
                    <p>
                        <strong>Descripción:</strong>{' '}
                        {resultado.descripcion || 'Sin descripción.'}
                    </p>
                </article>
            )}
        </section>
    );
}

export default SearchIncident;
