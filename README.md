# ComunidadAlerta Higuamo — Frontend en React + API REST

> **Universidad Autonoma de Santo Domingo (UASD)**  
> **Facultad de Ciencias — Escuela de Informatica**  
> **Proyecto Integrador — Hito: Migracion del Frontend a React**  
> 
> **Integrantes del Equipo:**  
> • **Jefrey Encarnacion Medina** — Matricula: **100687695**  
> • **Jomil Jose Mota** — Matricula: **100617004**  
> 
> **Region Asignada:** Region Higuamo (Provincias: **San Pedro de Macoris**, **Hato Mayor** y **Monte Plata**)  
> **Stack Tecnologico:** React 19, Vite 8, JavaScript (ES6+), CSS3 Modular, Leaflet, Node.js, Express, JSON Asincrono  
> **Repositorio Oficial en GitHub:** [https://github.com/JomilMota/alertaHiguamo-REACT-.git](https://github.com/JomilMota/alertaHiguamo-REACT-.git)  
> **Despliegue Web en GitHub Pages:** [https://jomilmota.github.io/alertaHiguamo-REACT-/](https://jomilmota.github.io/alertaHiguamo-REACT-/)  

---

## 1. Descripcion del Hito: Migracion a React

En este hito se transformo la interfaz tradicional basada en HTML, CSS y JavaScript vainilla en una **Single Page Application (SPA) moderna desarrollada con React y empaquetada con Vite**, reutilizando al 100% la API REST en Node.js y Express construida en el hito anterior.

La aplicacion mantiene intacta la logica de respuesta rapida ante emergencias hidrometeorologicas en la Region Higuamo, permitiendo a los ciudadanos reportar eventos y consultar el estado de su caso, y a los equipos de socorro (Defensa Civil, COE, Bomberos) gestionar incidencias, albergues y suministros humanitarios de forma reactiva e interactiva.

---

## 2. Cumplimiento de los Requisitos del Hito (UASD)

| Requisito Exigido por la UASD | Estado | Implementacion en el Proyecto |
| :--- | :---: | :--- |
| **Aplicacion React creada con Vite** | Cumplido | Configurada con Vite 8 (`vite.config.js`), React 19 y `@vitejs/plugin-react`. |
| **Al menos 4 componentes reutilizables** | Cumplido (Superado) | **9 componentes modulares** en `src/components/`: `Header`, `StatCard`, `IncidentsList`, `DataState`, `ReportForm`, `SearchIncident`, `RefugeManagement`, `ResourceManagement` y `MapRegional`. |
| **Uso de props para comunicar informacion** | Cumplido | Comunicacion bidireccional mediante paso de datos y callbacks (ej: `StatCard` recibe métricas, `IncidentsList` recibe `onCambiarEstado`, `ReportForm` recibe `onRegistrar`). |
| **Uso de useState para manejar cambios** | Cumplido | Manejo de estado en `App.jsx` (`seccionActiva`, `incidencias`, `estadisticas`, `refugios`, `recursos`, `loading`, etc.) y estados locales en formularios (`ReportForm`, `SearchIncident`, modales). |
| **Renderizado de listas de datos de la API** | Cumplido | Mapeo dinamico `.map()` para listar emergencias, albergues, insumos y bitacoras de auditoria con identificadores unicos (`key`). |
| **Al menos un formulario funcional** | Cumplido | Multiples formularios funcionales: `ReportForm.jsx` (reporte de emergencias), `SearchIncident.jsx` (busqueda por ID) y formularios de variacion de albergues y despachos. |
| **Consumo de la API propia mediante fetch()** | Cumplido | Modulo centralizado `src/services/api.js` que consume los 17 endpoints de la API (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`). |
| **Uso de useEffect para carga de datos** | Cumplido | `useEffect` en `App.jsx` para la carga inicial automatica de datos y en `MapRegional.jsx` para la inicializacion y actualizacion del mapa Leaflet. |
| **Manejo de estados de carga, error y datos** | Cumplido | Componente especializado `DataState.jsx` con accesibilidad ARIA (`role="status"`, `role="alert"`) y estados `loading`, `error`, `empty` en toda la app. |
| **Actualizacion dinamica sin recargar la pagina** | Cumplido | Arquitectura SPA: la navegacion por pestañas y las mutaciones (registro, cambio de estado, variacion de cupo) actualizan el estado en memoria sin recargar la pagina. |
| **Criterios de accesibilidad y diseño responsive** | Cumplido | Paleta oficial de emergencias (azul marino `#1B365D`, rojo `#D9381E`, etc.), tipografia legible, atributos semanticos y diseño adaptable a moviles. |

---

## 3. Arquitectura y Estructura del Proyecto

```text
alertaHiguamo-REACT-/
├── .github/workflows/
│   └── deploy.yml                      # Workflow automatico de despliegue en GitHub Pages
├── api/                                # Backend Express y API REST (Hito anterior)
│   ├── controllers/                    # Controladores (incidencias, refugios, recursos, estadisticas)
│   ├── routes/                         # Enrutadores modulares de la API
│   ├── middlewares/                    # Validaciones y manejador de errores
│   ├── tests/                          # Suite con 25 pruebas automatizadas (100% exito)
│   └── app.js                          # Servidor Express preparado para servir /api y dist/
├── base_de_datos/                      # Archivos JSON locales de persistencia
│   ├── incidencias.json
│   ├── refugios.json
│   ├── recursos.json
│   └── storage.js                      # Modulo asincrono con fs.promises
├── public/                             # Recursos publicos estaticos
├── src/                                # Frontend React (Vite)
│   ├── components/                     # Componentes modulares y reutilizables
│   │   ├── DataState.jsx               # Manejo de estados de carga, error y vacio
│   │   ├── Header.jsx                  # Encabezado institucional y menu de navegacion
│   │   ├── IncidentsList.jsx           # Listado interactivo de incidencias y cambio de estado
│   │   ├── MapRegional.jsx             # Mapa geoespacial Leaflet interactivo
│   │   ├── RefugeManagement.jsx        # Gestion de albergues con variacion (+/-) y bitacora
│   │   ├── ReportForm.jsx              # Formulario controlado de reporte ciudadano
│   │   ├── ResourceManagement.jsx      # Inventario y despacho vinculado a incidencias
│   │   ├── SearchIncident.jsx          # Formulario de consulta ciudadana por codigo INC-xxx
│   │   └── StatCard.jsx                # Tarjetas de metricas operativas reutilizables
│   ├── services/
│   │   └── api.js                      # Capa de integracion con fetch() a la API REST
│   ├── App.jsx                         # Componente raiz: estado global y navegacion SPA
│   ├── main.jsx                        # Punto de entrada de React (createRoot)
│   └── styles.css                      # Estilos con la paleta de colores institucional
├── dist/                               # Build de produccion generada por Vite
├── index.html                          # Plantilla HTML base para Vite y React
├── package.json                        # Scripts (dev, build, start, test) y dependencias
├── render.yaml                         # Configuracion para despliegue fullstack en Render
├── server.js                           # Servidor HTTP para produccion (puerto 3000)
├── vite.config.js                      # Configuracion de Vite (plugins, proxy /api, base)
└── README.md                           # Documentacion tecnica de la entrega
```

---

## 4. Componentes Principales y Manejo de Estado

### 1. `Header.jsx` (Navegacion SPA)
Permite alternar entre las vistas (*Inicio*, *Reportar*, *Consultar*, *Registro*, *Mapa*, *Refugios*, *Recursos*) mediante el cambio del estado `seccionActiva` sin recargar el navegador.

### 2. `StatCard.jsx` (Métricas Reutilizables)
Componente reutilizable que recibe propiedades (`titulo`, `valor`, `descripcion`, `name`) para renderizar las métricas consolidadas en el banner inicial.

### 3. `ReportForm.jsx` (Formulario Controlado)
Gestiona un estado local `formulario` con `useState` para vincular los inputs de titulo, tipo, provincia, comunidad, prioridad y afectados estimados, validando los datos antes de enviarlos mediante `POST /api/incidencias`.

### 4. `IncidentsList.jsx` (Renderizado de Listas)
Itera sobre la coleccion de incidencias recibida por props, muestra badges con codigo de color segun la prioridad y permite al coordinador cambiar el estado operativo en vivo mediante el callback `onCambiarEstado`.

### 5. `DataState.jsx` (Manejo de Estados de Carga y Error)
Componente de soporte que evalua las condiciones `loading`, `error` y `empty`, mostrando mensajes descriptivos con atributos de accesibilidad (`role="status"`, `role="alert"`).

---

## 5. Instrucciones de Instalacion y Ejecucion Local

### Prerrequisitos
- **Node.js** (v18.0.0 o superior).
- **npm** (incluido con Node.js).

### Pasos para iniciar en modo desarrollo (React con Vite + API):
1. Clonar el repositorio:
   ```bash
   git clone https://github.com/JomilMota/alertaHiguamo-REACT-.git
   cd alertaHiguamo-REACT-
   ```
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Iniciar el servidor backend de la API:
   ```bash
   npm start
   ```
   *(Queda escuchando en `http://localhost:3000`)*
4. En una terminal paralela, iniciar el servidor de desarrollo de Vite:
   ```bash
   npm run dev
   ```
   *(Abre en `http://localhost:5173` con Hot Module Replacement y proxy hacia la API)*

### Compilar para Produccion:
```bash
npm run build
```
Genera los archivos optimizados en la carpeta `dist/`. Al ejecutar `npm start`, Express servira automaticamente tanto la API REST como el frontend compilado en `http://localhost:3000`.

### Ejecutar las Pruebas Automatizadas de la API:
```bash
npm test
```
Ejecuta la suite de 25 pruebas con 100% de exito.

---

## 6. Opciones de Despliegue en la Nube

### A. Despliegue en GitHub Pages (Frontend React)
1. El repositorio incluye el flujo de trabajo automatizado en `.github/workflows/deploy.yml`.
2. En GitHub, ve a **Settings** > **Pages** > **Build and deployment**.
3. En **Source**, selecciona **"GitHub Actions"**.
4. La pagina se publica automaticamente en la URL:
   👉 **[https://jomilmota.github.io/alertaHiguamo-REACT-/](https://jomilmota.github.io/alertaHiguamo-REACT-/)**

### B. Despliegue Fullstack en Render.com (React + API en Vivo)
1. Entra a [render.com](https://render.com) e inicia sesion con GitHub.
2. Pulsa en **"New"** > **"Web Service"** y conecta el repositorio `JomilMota/alertaHiguamo-REACT-`.
3. Render detectara automaticamente el archivo `render.yaml`:
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
4. Pulsa **"Deploy"** y obtendras una URL pública con tanto el frontend en React como la API REST y su base de datos funcionando al 100%.

---

## Creditos y Equipo
- **Institucion:** Universidad Autonoma de Santo Domingo (UASD)
- **Facultad:** Facultad de Ciencias — Escuela de Informatica
- **Asignatura:** Desarrollo Web / Proyecto Integrador
- **Desarrolladores:**
  - **Jefrey Encarnacion Medina** — Matricula: **100687695**
  - **Jomil Jose Mota** — Matricula: **100617004**
- **Caso Asignado:** Region Higuamo (San Pedro de Macoris, Hato Mayor, Monte Plata)
