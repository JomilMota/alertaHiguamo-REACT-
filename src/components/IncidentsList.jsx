
function IncidentsList({ incidencias, onCambiarEstado }) {
    if (!incidencias.length) {
        return <p>No hay incidencias registradas.</p>;
    }

    return (
        <div className="lista-tarjetas-grid">
            {incidencias.map((incidencia) => (
                <article
                    key={incidencia.id}
                    className={`tarjeta-incidencia prioridad-${incidencia.prioridad}`}
                >
                    <div className="incidencia-header">
                        <span className="incidencia-id">
                            {incidencia.id}
                        </span>

                        <span className={`badge badge-${incidencia.prioridad}`}>
                            {incidencia.prioridad}
                        </span>
                    </div>

                    <h3 className="incidencia-titulo">
                        {incidencia.titulo}
                    </h3>

                    <p className="incidencia-desc">
                        {incidencia.descripcion || 'Sin descripción adicional.'}
                    </p>

                    <div className="incidencia-meta">
                        <span>
                            <strong>Tipo:</strong> {incidencia.tipo}
                        </span>

                        <span>
                            <strong>Provincia:</strong> {incidencia.provincia}
                        </span>

                        <span>
                            <strong>Municipio:</strong> {incidencia.municipio}
                        </span>

                        <span>
                            <strong>Comunidad:</strong> {incidencia.comunidad}
                        </span>
                    </div>

                    <div className="incidencia-acciones">
                        <label
                            className="control-estado-grupo"
                            htmlFor={`estado-${incidencia.id}`}
                        >
                            Estado:

                            <select
                                id={`estado-${incidencia.id}`}
                                className="select-estado"
                                value={incidencia.estado}
                                onChange={(e) =>
                                    onCambiarEstado(
                                        incidencia.id,
                                        e.target.value
                                    )
                                }
                            >
                                <option value="pendiente">Pendiente</option>
                                <option value="en_proceso">En proceso</option>
                                <option value="atendida">Atendida</option>
                                <option value="cerrada">Cerrada</option>
                            </select>
                        </label>
                    </div>
                </article>
            ))}
        </div>
    );
}

export default IncidentsList;
