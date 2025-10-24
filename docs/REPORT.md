# Informe de Actividad — Despliegue con Docker Compose

Autor: TechOps Solutions (proyecto FinTech Solutions S. A.)

Fecha: Octubre 2025

Resumen ejecutivo
------------------
Este informe documenta la preparación, ejecución y verificación del despliegue en multi-contenedor de la aplicación de gestión financiera provista en la Actividad 1.
El objetivo fue generar y ejecutar todos los contenedores con Docker Compose, dejar constancia del proceso y proporcionar el fichero `docker-compose.yml` listo para la entrega.

Objetivos
---------
- Entregar un `docker-compose.yml` que levante los servicios necesarios (Postgres, Redis, backend, frontend, worker).
- Documentar los pasos para configurar el entorno, construir y ejecutar la aplicación con Docker Compose.
- Verificar el correcto funcionamiento mediante healthchecks y ejemplos de peticiones.

Alcance
-------
Se trabaja sobre el repositorio entregado en la Actividad 1. El alcance abarca: revisión de la composición de contenedores, documentación del flujo de inicio, creación de un proceso reproducible para generar el PDF del informe y empaquetado ZIP para entrega.

Arquitectura de la aplicación
----------------------------
Componentes principales:

- `db` (Postgres): almacena usuarios, transacciones y reportes. Los scripts de inicialización (schema + seeds) se encuentran en `db/init/init.sql` y `db/docker-entrypoint-initdb.d/seeds.sql`.
- `redis`: utilizado como backend potencial de colas/cache para el worker.
- `backend`: servicio Node.js + TypeScript que expone la API REST. Código principal en `backend/src/`.
- `frontend`: aplicación React que consume la API del backend.
- `worker`: proceso Node que ejecuta tareas en segundo plano (`worker/src/worker.ts`).

Comunicación y dependencias
---------------------------
- `backend` se conecta a Postgres mediante la variable `DATABASE_URL` (definida en `.env` o en `infra/.env`).
- `docker-compose.yml` define `depends_on` entre servicios y healthchecks básicos; `backend` además ejecuta una rutina `waitForDB` en `backend/src/db.ts` para asegurar que la base de datos esté lista antes de exponer el puerto.

Fichero Docker Compose
----------------------
El fichero usado está en `infra/docker-compose.yml`. Contiene:

- Declaración de servicios: `db`, `redis`, `backend`, `frontend`, `worker`.
- Variables de entorno cargadas desde `infra/.env.example` y `backend/.env.example`.
- Healthchecks configurados para `db`, `redis` y `backend`.

Pasos reproducibles (instalación y ejecución)
---------------------------------------------
Requisitos previos: Docker y Docker Compose instalados.

1. Clonar el repositorio y situarse en la raíz del proyecto.

2. Copiar los ejemplos de variables de entorno y ajustarlas según el entorno local (ejemplo para Windows/PowerShell usar `copy`):

```bash
cp backend/.env.example backend/.env
cp infra/.env.example infra/.env
```

3. Construir y levantar los contenedores:

```bash
docker-compose -f infra/docker-compose.yml up --build
```

O bien usando el `Makefile` proporcionado en la raíz:

```bash
make build
make up
```

4. Verificar estado de los contenedores y healthchecks:

```bash
docker-compose -f infra/docker-compose.yml ps
docker-compose -f infra/docker-compose.yml logs -f backend
```

5. Prueba rápida de la API (una vez el backend esté healthy):

```bash
curl http://localhost:3000/api
curl http://localhost:3000/transactions
```

Notas sobre migraciones y seeds
-------------------------------
- El proyecto incluye scripts SQL en `db/init/init.sql` y seeds en `db/docker-entrypoint-initdb.d/seeds.sql`. Postgres ejecuta los scripts en `docker-entrypoint-initdb.d` sólo cuando el volumen de datos se crea por primera vez (fresh volume).
- Para cambios de esquema en entornos existentes, documentar y ejecutar migraciones manualmente o usando una herramienta de migraciones (el script `scripts/migrate.sh` es un marcador de posición).

Verificación y aceptación (criterios de la rúbrica)
-------------------------------------------------

Criterio 1 (5 puntos — 50%): Es posible generar y ejecutar el aplicativo con Docker Compose.

- Comprobación: `docker-compose up --build` debe levantar todos los servicios y `backend` debe responder en `http://localhost:3000`.
- Evidencia: healthchecks en `infra/docker-compose.yml` y endpoint `/health` en `backend/src/routes/index.ts`.

Criterio 2 (5 puntos — 50%): Documentación del proceso y del fichero `docker-compose.yml`.

- Comprobación: este informe documenta los pasos de configuración, ejecución, comprobación y empaquetado para entrega.

Listado de ficheros entregables
------------------------------
- `infra/docker-compose.yml` (fichero principal para ejecutar los contenedores)
- Código fuente de la aplicación (carpetas `backend/`, `frontend/`, `worker/`)
- `db/init/init.sql` y `db/docker-entrypoint-initdb.d/seeds.sql` (esquema y datos de ejemplo)
- `Makefile` (con objetivos `report` y `package` añadidos para facilitar la entrega)

Generación del PDF del informe y empaquetado (instrucciones)
----------------------------------------------------------
Se ha incluido un objetivo `make report` en el `Makefile` para generar `docs/REPORT.pdf` a partir de `docs/REPORT.md` usando pandoc y xelatex. Ejemplo:

```bash
make report
```

Requisitos para generar el PDF localmente:
- pandoc
- TeX Live (o cualquier distribución con `xelatex`)

Para crear el ZIP de entrega:

```bash
make package
```

Este objetivo crea `deliverable.zip` (excluye `node_modules` y metadatos Git).

Riesgos, limitaciones y recomendaciones
---------------------------------------
- Las init scripts de Postgres sólo se aplican en volúmenes nuevos: para entornos existentes es necesario gestionar migraciones (no automatizadas aquí).
- El script `scripts/migrate.sh` es un placeholder: si se requiere migración automatizada se debe integrar una herramienta (Flyway, Liquibase, Sequelize CLI, etc.).
- Para producción, recomendamos: añadir variables de entorno seguras (secreto gestionado), certificados TLS, políticas de backup de la base de datos y un orquestador (Kubernetes) para alta disponibilidad.

Conclusión
----------
Se ha preparado y documentado el despliegue multi-contenedor requerido por la actividad. El fichero `infra/docker-compose.yml` es funcional y el repositorio contiene los scripts de inicialización de la BD y los servicios necesarios. Se incluyen objetivos `make report` y `make package` para generar el PDF del informe y el ZIP de entrega.

Anexos
------
- Comandos útiles:

```bash
# construir imágenes
docker-compose -f infra/docker-compose.yml build

# arrancar en background
docker-compose -f infra/docker-compose.yml up -d

# ver logs
docker-compose -f infra/docker-compose.yml logs -f

# comprobar que backend responde
curl http://localhost:3000/health
```
# Financial Management Application Report

## Project Overview
The Financial Management Application is designed to help users manage their financial data, including transactions, user accounts, and financial reports. The application is structured into three main components: a backend service, a frontend interface, and a worker for background processing. The entire application is containerized using Docker, allowing for easy deployment and scalability.

## Technology Stack
- **Backend**: Node.js with Express
- **Frontend**: React
- **Database**: PostgreSQL
- **Worker**: Node.js for background tasks
- **Containerization**: Docker and Docker Compose
- **TypeScript**: For type safety in both backend and frontend

## Project Structure
The project is organized into several directories:
- `backend`: Contains the backend application code.
- `frontend`: Contains the frontend application code.
- `worker`: Contains the background worker code.
- `db`: Contains database initialization and seed scripts.
- `infra`: Contains Docker configuration files.
- `scripts`: Contains shell scripts for starting the application and running migrations.
- `docs`: Contains project documentation.

## Setup Instructions
1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd financial-management-app
   ```

2. **Build and Run the Application**
   Use Docker Compose to build and run the application:
   ```bash
   docker-compose up --build
   ```

3. **Access the Application**
   - The backend API will be available at `http://localhost:3000`.
   - The frontend application will be accessible at `http://localhost:3001`.

4. **Database Initialization**
   The database will be initialized automatically using the SQL scripts located in the `db/init` directory. The seed data will be populated from `db/docker-entrypoint-initdb.d/seeds.sql`.

## Docker Configuration
The application uses Docker Compose to manage multiple containers:
- **Backend Service**: Built from the `backend/Dockerfile`.
- **Frontend Service**: Built from the `frontend/Dockerfile`.
- **Worker Service**: Built from the `worker/Dockerfile`.
- **Database Service**: Uses the official PostgreSQL image.

### Docker Compose File
The `infra/docker-compose.yml` file defines the services, networks, and volumes required for the application. Each service is configured with environment variables and dependencies.

## Conclusion
The Financial Management Application provides a robust solution for managing financial data through a user-friendly interface. The use of Docker containers simplifies deployment and ensures that the application can be easily scaled and maintained. Future enhancements may include additional features such as user authentication, advanced reporting, and integration with third-party financial services.