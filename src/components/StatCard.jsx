
function StatCard({ titulo, valor, descripcion, name }) {
    return (
        <article className={name}>
            <div className="metrica-num">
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
