
import { useEffect, useState } from 'react';

import Header from './components/Header';
import StatCard from './components/StatCard';
import IncidentsList from './components/IncidentsList';
import ReportForm from './components/ReportForm';
import SearchIncident from './components/SearchIncident';
import DataState from './components/DataState';

import { api } from './services/api';

function App() {
    const [seccionActiva, setSeccionActiva] = useState('inicio');

    const [incidencias, setIncidencias] = useState([]);
    const [estadisticas, setEstadisticas] = useState(null);
    const [refugios, setRefugios] = useState([]);
    const [recursos, setRecursos] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [registrando, setRegistrando] = useState(false);
    const [consultando, setConsultando] = useState(false);

    const [resultadoConsulta, setResultadoConsulta] = useState(null);
    const [errorConsulta, setErrorConsulta] = useState('');

    const [mensaje, setMensaje] = useState('');

    // Cargar los datos iniciales de la API
    async function cargarDatos() {
        try {
            setLoading(true);
            setError('');

            const [
                respuestaIncidencias,
                respuestaEstadisticas,
                respuestaRefugios,
                respuestaRecursos
            ] = await Promise.all([
                api.obtenerIncidencias(),
                api.obtenerEstadisticas(),
                api.obtenerRefugios(),
                api.obtenerRecursos()
            ]);

            setIncidencias(respuestaIncidencias.data || []);
            setEstadisticas(respuestaEstadisticas.metricas);
            setRefugios(respuestaRefugios.data || []);
            setRecursos(respuestaRecursos.data || []);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        cargarDatos();
    }, []);

    // Registrar una emergencia
    async function registrarIncidencia(datos) {
        try {
            setRegistrando(true);
            setMensaje('');

            const respuesta = await api.crearIncidencia(datos);

            setMensaje(
                `Emergencia registrada correctamente. Código asignado: ${respuesta.data.id}`
            );

            // Actualizar las listas sin recargar la página
            await cargarDatos();

            return true;

        } catch (err) {
            setMensaje(err.message);
            return false;

        } finally {
            setRegistrando(false);
        }
    }

    // Consultar una emergencia mediante su código
    async function buscarIncidencia(codigo) {
        try {
            setConsultando(true);
            setErrorConsulta('');
            setResultadoConsulta(null);

            const respuesta = await api.obtenerIncidencia(codigo);

            setResultadoConsulta(respuesta.data);

        } catch (err) {
            setErrorConsulta(err.message);

        } finally {
            setConsultando(false);
        }
    }

    // Cambiar el estado operativo de una emergencia
    async function cambiarEstado(id, nuevoEstado) {
        try {
            await api.actualizarEstado(id, nuevoEstado);

            setIncidencias((anteriores) =>
                anteriores.map((incidencia) =>
                    incidencia.id === id
                        ? { ...incidencia, estado: nuevoEstado }
                        : incidencia
                )
            );

            // Actualizar estadísticas y otras listas desde el servidor
            const respuesta = await api.obtenerEstadisticas();
            setEstadisticas(respuesta.metricas);

        } catch (err) {
            setError(err.message);
            await cargarDatos();
        }
    }

    function renderizarSeccion() {
        switch (seccionActiva) {

            case 'inicio':
            case 'registro':
                return (
                    <>
                        <section className="seccion-intro">
                            <h2>Panel de Gestión de Emergencias</h2>

                            <p>
                                Monitoreo y coordinación de incidencias
                                en la Región Higuamo.
                            </p>
                        </section>

                        <DataState
                            loading={loading}
                            error={error}
                            empty={!estadisticas}
                        >
                            <section className="metricas-grid">
                                <StatCard
                                    titulo="Total de incidencias"
                                    valor={estadisticas?.incidencias.total}
                                />

                                <StatCard
                                    titulo="Emergencias activas"
                                    valor={estadisticas?.incidencias.activas}
                                />

                                <StatCard
                                    titulo="Refugios disponibles"
                                    valor={estadisticas?.refugios.espaciosDisponibles}
                                    descripcion="Espacios libres"
                                />

                                <StatCard
                                    titulo="Recursos disponibles"
                                    valor={estadisticas?.recursos.totalUnidadesDisponibles}
                                    descripcion="Unidades en inventario"
                                />
                            </section>
                        </DataState>

                        <section className="card">
                            <h2>Incidencias activas</h2>

                            <DataState
                                loading={loading}
                                error={error}
                                empty={incidencias.length === 0}
                            >
                                <IncidentsList
                                    incidencias={incidencias}
                                    onCambiarEstado={cambiarEstado}
                                />
                            </DataState>
                        </section>
                    </>
                );

            case 'reportar':
                return (
                    <>
                        {mensaje && (
                            <p role="status" aria-live="polite">
                                {mensaje}
                            </p>
                        )}

                        <ReportForm
                            onRegistrar={registrarIncidencia}
                            loading={registrando}
                        />
                    </>
                );

            case 'consultar':
                return (
                    <SearchIncident
                        onBuscar={buscarIncidencia}
                        loading={consultando}
                        resultado={resultadoConsulta}
                        error={errorConsulta}
                    />
                );

            case 'refugios':
                return (
                    <section className="card">
                        <h2>Refugios de la Región Higuamo</h2>

                        <DataState
                            loading={loading}
                            error={error}
                            empty={refugios.length === 0}
                        >
                            <div className="lista-refugios-grid">
                                {refugios.map((refugio) => (
                                    <article
                                        key={refugio.id}
                                        className="tarjeta-refugio"
                                    >
                                        <h3>{refugio.nombre}</h3>

                                        <p>{refugio.provincia}</p>
                                        <p>{refugio.municipio}</p>
                                        <p>{refugio.direccion}</p>

                                        <p>
                                            <strong>Capacidad:</strong>{' '}
                                            {refugio.capacidadTotal}
                                        </p>

                                        <p>
                                            <strong>Disponibles:</strong>{' '}
                                            {refugio.espaciosDisponibles}
                                        </p>

                                        <span className={`badge badge-${refugio.estado}`}>
                                            {refugio.estado}
                                        </span>
                                    </article>
                                ))}
                            </div>
                        </DataState>
                    </section>
                );

            case 'recursos':
                return (
                    <section className="card">
                        <h2>Inventario de recursos</h2>

                        <DataState
                            loading={loading}
                            error={error}
                            empty={recursos.length === 0}
                        >
                            <div className="lista-tarjetas-grid">
                                {recursos.map((recurso) => (
                                    <article
                                        className="tarjeta-incidencia"
                                        key={recurso.id}
                                    >
                                        <h3>{recurso.nombre}</h3>

                                        <p>
                                            <strong>Categoría:</strong>{' '}
                                            {recurso.categoria}
                                        </p>

                                        <p>
                                            <strong>Provincia:</strong>{' '}
                                            {recurso.provincia}
                                        </p>

                                        <p>
                                            <strong>Disponible:</strong>{' '}
                                            {recurso.cantidadDisponible}{' '}
                                            {recurso.unidad}
                                        </p>

                                        <p>
                                            <strong>Entregado:</strong>{' '}
                                            {recurso.cantidadEntregada}{' '}
                                            {recurso.unidad}
                                        </p>
                                    </article>
                                ))}
                            </div>
                        </DataState>
                    </section>
                );

            default:
                return <p>Sección no encontrada.</p>;
        }
    }

    return (
        <>
            <Header
                seccionActiva={seccionActiva}
                cambiarSeccion={(seccion) => {
                    setSeccionActiva(seccion);
                    setMensaje('');
                }}
            />

            <main className="contenedor">
                {renderizarSeccion()}
            </main>

            <footer>
                <p>
                    <strong>ComunidadAlerta Higuamo</strong> —
                    San Pedro de Macorís • Hato Mayor • Monte Plata
                </p>

                <p>
                    © 2026 Plataforma de Gestión y Coordinación de Emergencias
                </p>
            </footer>
        </>
    );
}

export default App;
