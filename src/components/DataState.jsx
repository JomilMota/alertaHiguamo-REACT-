
function DataState({ loading, error, empty, children }) {
    if (loading) {
        return (
            <p role="status" aria-live="polite">
                Cargando información...
            </p>
        );
    }

    if (error) {
        return (
            <p className="mensaje-error" role="alert">
                {error}
            </p>
        );
    }

    if (empty) {
        return (
            <p role="status">
                No hay información disponible.
            </p>
        );
    }

    return children;
}

export default DataState;
