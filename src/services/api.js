
const API_URL = '/api';

async function request(endpoint, options = {}) {
    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers
        }
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.errores?.join(' ') ||
            result.mensaje ||
            'Ocurrió un error al comunicarse con el servidor.'
        );
    }

    return result;
}

export const api = {
    obtenerIncidencias: () =>
        request('/incidencias?soloActivas=true'),

    obtenerTodasLasIncidencias: () =>
        request('/incidencias'),

    obtenerIncidencia: (id) =>
        request(`/incidencias/${encodeURIComponent(id)}`),

    crearIncidencia: (datos) =>
        request('/incidencias', {
            method: 'POST',
            body: JSON.stringify(datos)
        }),

    actualizarEstado: (id, estado) =>
        request(`/incidencias/${encodeURIComponent(id)}/estado`, {
            method: 'PATCH',
            body: JSON.stringify({ estado })
        }),

    obtenerEstadisticas: () =>
        request('/estadisticas'),

    obtenerRefugios: () =>
        request('/refugios'),

    obtenerRecursos: () =>
        request('/recursos')
};
