
function StatCard({ titulo, valor, descripcion }) {
    return (
        <article className="metrica-card">
            <div className="metrica-valor">
                {valor ?? 0}
            </div>

            <div className="metrica-txt">
                {titulo}
            </div>

            {descripcion && (
                <p>{descripcion}</p>
            )}
        </article>
    );
}

export default StatCard;
