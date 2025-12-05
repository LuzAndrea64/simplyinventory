# App Web - Proyecto de Inventarios

**Proyecto presentado por:** LUZ ANDREA RIAÑO PEÑA  
**Instructor:** Christian Barajas  
**Institución:** SENA

## Descripción del Proyecto

Aplicación web full-stack para gestión de inventarios con las siguientes tecnologías:

- **Backend:** Node.js con Express.js
- **Frontend:** React con Vite
- **Base de Datos:** MySQL
- **Estilos:** Tailwind CSS
- **Autenticación:** bcrypt para manejo de contraseñas

## Requisitos Previos

Antes de iniciar, asegúrate de tener instalados:

1. **Node.js** (versión 18 o superior)
2. **MySQL** o **XAMPP** (para base de datos)
3. **npm** (viene con Node.js)

## Configuración Inicial

### 1. Base de Datos

1. Inicia tu servidor MySQL (o XAMPP)
2. Crea una base de datos llamada `inventario`
3. Ejecuta el script SQL ubicado en `backend/database.sql` para crear las tablas

### 2. Configuración del Backend

1. Navega a la carpeta del backend:
   ```bash
   cd backend
   ```

2. Copia el archivo de entorno de ejemplo:
   ```bash
   cp .env.example .env
   ```

3. Configura el archivo `.env` con tus datos:
   ```env
   PORT=3000
   FRONTEND_URL=http://localhost:5173
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=tu_contraseña_mysql
   DB_NAME=inventario
   ```

4. Instala las dependencias:
   ```bash
   npm install
   ```

### 3. Configuración del Frontend

1. Navega a la carpeta del frontend:
   ```bash
   cd frontend
   ```

2. Copia el archivo de entorno de ejemplo:
   ```bash
   cp .env.example .env
   ```

3. Configura el archivo `.env` con la URL del backend:
   ```env
   VITE_API_BASE_URL=http://localhost:3000
   ```

4. Instala las dependencias:
   ```bash
   npm install
   ```

## Iniciar la Aplicación

### Paso 1: Iniciar el Backend

En una terminal, navega a la carpeta `backend` y ejecuta:
```bash
npm start
```

El backend se iniciará en `http://localhost:3000`

### Paso 2: Iniciar el Frontend

En otra terminal (diferente a la del backend), navega a la carpeta `frontend` y ejecuta:
```bash
npm run dev
```

El frontend se iniciará en `http://localhost:5173`

## Acceso a la Aplicación

Una vez iniciados ambos servicios:

1. Abre tu navegador web
2. Visita `http://localhost:5173`
3. Podrás registrarte como nuevo usuario o iniciar sesión si ya tienes una cuenta

## Estructura del Proyecto

```
appweb/
├── backend/
│   ├── src/
│   │   ├── controllers/     # Lógica de control
│   │   ├── db/             # Conexión a base de datos
│   │   ├── middleware/     # Middleware de autenticación
│   │   ├── routers/        # Rutas de la API
│   │   └── app.js          # Archivo principal
│   ├── .env.example        # Variables de entorno ejemplo
│   └── package.json        # Dependencias del backend
├── frontend/
│   ├── src/
│   │   ├── components/     # Componentes React
│   │   ├── config/         # Configuración
│   │   ├── hooks/          # Hooks personalizados
│   │   ├── services/       # Servicios API
│   │   └── App.jsx         # Componente principal
│   ├── .env.example        # Variables de entorno ejemplo
│   └── package.json        # Dependencias del frontend
└── README.md               # Este archivo
```

## Funcionalidades Principales

- ✅ Registro y autenticación de usuarios
- ✅ Gestión de productos
- ✅ Gestión de usuarios
- ✅ Interfaz moderna y responsiva
- ✅ Conexión segura con base de datos

## Posibles Problemas y Soluciones

### Error de conexión a la base de datos
- Verifica que MySQL esté corriendo
- Confirma que los datos en el archivo `.env` sean correctos
- Asegúrate de que la base de datos `inventario` exista

### Error de CORS
- Verifica que el archivo `.env` del backend tenga la URL correcta del frontend
- Asegúrate de iniciar el backend antes que el frontend

### Puerto en uso
- Cambia el número de puerto en el archivo `.env` si el puerto 3000 está ocupado

## Soporte

Para cualquier duda o problema durante la configuración, contacta al instructor Christian Barajas o revisa la consola del navegador para ver mensajes de error detallados.

---

**Desarrollado por:** LUZ ANDREA RIAÑO PEÑA  
**Para:** SENA - Servicio Nacional de Aprendizaje