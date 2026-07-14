# 🎬 Taller de Migración de Backend - Películas

## 📌 Descripción

Este proyecto corresponde al **Taller de Migración de Backend**, cuyo objetivo fue reemplazar completamente un backend desarrollado en **Java Spring Boot** por un nuevo backend implementado con **Node.js, Express, TypeScript y Prisma**, manteniendo el mismo frontend en React y la misma base de datos PostgreSQL.

La migración demuestra el principio de interoperabilidad, donde el frontend continúa funcionando sin modificaciones importantes al consumir los mismos endpoints REST y utilizando autenticación mediante JWT.

---

# 🚀 Tecnologías utilizadas

- Node.js
- Express.js
- TypeScript
- Prisma ORM 7
- PostgreSQL
- JWT (JSON Web Token)
- Bcrypt
- Multer
- CORS

---

# 📂 Arquitectura del proyecto

```
src
│
├── controller
│   ├── auth.Controller.ts
│   └── peliculas.controller.ts
│
├── middleware
│   └── auth.middleware.ts
│
├── routes
│   └── auth.ts
│
├── data_base
│   └── prisma.ts
│
└── index.ts

prisma
└── schema.prisma
```

---

# 🔐 Autenticación

El proyecto utiliza autenticación mediante **JWT**.

Después del inicio de sesión se genera un token que protege todos los endpoints privados mediante un middleware de autorización.

---

# 📋 Endpoints implementados

## Autenticación

| Método | Endpoint | Descripción |
|---------|----------|-------------|
| POST | `/auth/login` | Inicio de sesión |

---

## Películas

| Método | Endpoint | Descripción |
|---------|----------|-------------|
| GET | `/auth/peliculas` | Obtener listado de películas |
| GET | `/auth/peliculas/:id/foto` | Obtener imagen de una película |
| POST | `/auth/peliculas/registrar` | Registrar una nueva película |
| PUT | `/auth/peliculas/:id` | Editar una película existente |
| DELETE | `/auth/peliculas/:id` | Eliminar una película |

---

# 🗄 Base de Datos

Se reutilizó la misma base de datos PostgreSQL desarrollada previamente en Java Spring Boot.

La migración se realizó utilizando Prisma mediante introspección de la base existente.

```
npx prisma db pull
npx prisma generate
```

---

# 📦 Instalación

Clonar el repositorio

```bash
git clone https://github.com/tuusuario/taller_migracion_peliculas_backend.git
```

Ingresar al proyecto

```bash
cd taller_migracion_peliculas_backend
```

Instalar dependencias

```bash
npm install
```

---

# ⚙ Configuración

Crear un archivo `.env`

```env
DATABASE_URL="postgresql://usuario:password@localhost:5432/basedatos"

JWT_SECRET=secreto

PORT=3001
```

---

# ▶ Ejecutar el proyecto

```bash
npm run dev
```

Servidor

```
http://localhost:3001
```

---

# 📸 Funcionalidades implementadas

- Inicio de sesión con JWT
- Protección de rutas mediante middleware
- Listado de películas
- Registro de películas
- Edición de películas
- Eliminación de películas
- Visualización de imágenes almacenadas en PostgreSQL
- Carga de imágenes utilizando Multer
- Persistencia mediante Prisma ORM

---

# 🔄 Migración realizada

Durante este proyecto se reemplazó completamente el backend desarrollado en Java Spring Boot por un backend construido con Node.js.

Se mantuvo:

- El frontend en React
- La estructura de la base de datos PostgreSQL
- El sistema de autenticación mediante JWT
- El formato de los endpoints REST

Esta migración demuestra que un frontend puede consumir servicios desarrollados en diferentes tecnologías sin necesidad de modificar su funcionamiento.

---

# 📚 Objetivo académico

Proyecto desarrollado para el **Taller de Migración de Backend**, cuyo propósito fue comprender el proceso de migración entre tecnologías backend manteniendo interoperabilidad con un frontend existente.

---

# 👨‍💻 Autor

**Hancel Espín**

Desarrollador de Software

Tecnologías:

- Java
- Spring Boot
- Node.js
- Express
- TypeScript
- React
- PostgreSQL
- Prisma ORM
- JWT

---

# 📄 Licencia

Proyecto desarrollado con fines académicos.