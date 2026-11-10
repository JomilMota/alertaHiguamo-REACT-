
function Header({ seccionActiva, cambiarSeccion }) {
    const enlaces = [
        { id: 'inicio', texto: 'Inicio' },
        { id: 'reportar', texto: 'Reportar emergencia' },
        { id: 'consultar', texto: 'Consultar estado' },
        { id: 'registro', texto: 'Registro' },
        { id: 'mapa', texto: 'Mapa Regional' },
        { id: 'refugios', texto: 'Refugios' },
        { id: 'recursos', texto: 'Recursos' }
    ];

    return (
        <header id="encabezado-principal">
            <div className="encabezado-contenido">

                <a
                    href="#inicio"
                    className="logo-enlace"
                    onClick={(e) => {
                        e.preventDefault();
                        cambiarSeccion('inicio');
                    }}
                >
                    <img
                        src="/imagenes/logo.png"
                        alt="Logo de Alerta Higuamo"
                        className="logo"
                    />

                    <div className="logo-texto">
                        <h1>Alerta Higuamo</h1>
                        <p>
                            Región Higuamo • San Pedro • Hato Mayor • Monte Plata
                        </p>
                    </div>
                </a>

                <nav className="menu" aria-label="Navegación principal">
                    {enlaces.map((enlace) => (
                        <button
                            key={enlace.id}
                            type="button"
                            className={`nav-link ${
                                seccionActiva === enlace.id ? 'active' : ''
                            }`}
                            aria-current={
                                seccionActiva === enlace.id ? 'page' : undefined
                            }
                            onClick={() => cambiarSeccion(enlace.id)}
                        >
                            {enlace.texto}
                        </button>
                    ))}
                </nav>

            </div>
        </header>
    );
}

export default Header;
