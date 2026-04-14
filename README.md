# 📚 Plataforma de Libros (Examen Mínimo 1)

> **Implementación: Gestor de Colecciones y Etiquetaje**
> Este repositorio contiene la solución completa para el ejercicio de Mínimos 1. Se ha desarrollado un sistema integral para organizar el catálogo de libros mediante listas personalizadas y etiquetas de categorización.

---

## 🚀 Implementación Mínimo 1 (Detalles Técnicos)

Se han cumplido todos los requisitos obligatorios del enunciado, integrando la nueva funcionalidad tanto en el Backend como en el BackOffice:

### ⚙️ Backend (API REST)
- **Modelo Relacional**: Nueva entidad `Lista` vinculada a la entidad `Libros` mediante un array de referencias (`ObjectId`).
- **CRUD Completo**: Endpoints operativos para Crear, Leer, Actualizar y Eliminar colecciones.
- **Paginación en Servidor**: El listado total utiliza `skip` y `limit` para optimizar el rendimiento y la carga de datos.
- **Búsqueda Avanzada**: Sistema de filtrado por texto mediante expresiones regulares que busca en el título y en las etiquetas de la lista.
- **Validación Joi**: Esquemas de validación estrictos para asegurar la integridad de los datos en cada petición.

### 🖥️ Frontend (Angular BackOffice)
- **Arquitectura Moderna**: Uso de **Signals** para la gestión de estado reactiva y **Standalone Components**.
- **Gestión de Colecciones**: Nueva interfaz dedicada para visualizar, buscar y administrar las listas en una cuadrícula profesional.
- **Selector Dinámico de Libros**: Formulario reactivo que permite añadir o quitar libros de una colección en tiempo real, conectando con el servicio de libros existente.
- **Acción Rápida en Libros**: Integración en el componente `LibrosList` para añadir un libro a una lista existente con un solo clic.

---

## 🌟 Funcionalidades Generales del Proyecto

Este proyecto es una plataforma diseñada para amantes de la lectura que incluye:

1. **🧑‍💻 Usuarios**: Gestión de perfiles de usuario.
2. **🏪 Librerías**: Gestión de espacios físicos y eventos.
3. **📖 Libros**: Catálogo completo para venta y alquiler.
4. **🎟️ Eventos**: Actividades y clubes de lectura.
5. **💬 Chat**: Sistema de comunicación entre usuarios.

---

## 🛠️ Ejecución y Pruebas

### 1. Instalación
```bash
npm install
```

### 2. Arranque del Servidor
```bash
npm run go
```
*La API correrá en el puerto 1337. MongoDB debe estar activo localmente.*

### 3. Documentación API (Swagger)
Puedes probar todos los nuevos endpoints de "Listas" directamente desde la interfaz visual:
👉 [http://localhost:1337/swagger](http://localhost:1337/swagger)

---

## 📝 Registro de IA (AI_LOG.md)
Siguiendo las normas del examen, se incluye el archivo `AI_LOG.md` en la raíz con el registro de la colaboración técnica, prompts literales y soluciones aplicadas durante el desarrollo.
