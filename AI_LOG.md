# 📝 Registro de Colaboración con IA (Mínimo 1)

> **Proyecto:** ViveBook - Gestión de Colecciones  
> **Especificaciones:** Examen de Mínimos 1  
> **Herramienta:** Antigravity (Google DeepMind)  
> **Modelo:** Gemini 1.5 Pro

---

### 📋 Registro de Interacciones

| Apartado Técnico | Pregunta / Prompt (Usuario) | Incoherencias Detectadas | Solución / Adaptación |
| :--- | :--- | :--- | :--- |
| **Arquitectura y Rutas** | "¿Cómo enfocarías tú el diseño de la entidad 'Lista' y las rutas de Express para que sigan la estructura del proyecto? ¿Qué idea tienes para el modelo y los servicios? Yo había pensado una lista de libros de una temática por ejemplo." | La IA proponía vincular las listas a un usuario propietario, pero he decidido hacerlas globales para la gestión administrativa del BackOffice. | He adaptado el modelo para centrar la relación solo en los Libros y he definido las rutas y la lógica en el controlador siguiendo el estilo del grupo. |
| **Maquetación UI** | "Hazme el HTML y el CSS para la página de listas y el formulario. Que use el Grid y se vea igual de bien que los otros componentes del BackOffice." | El CSS propuesto no respetaba el sistema de layout de dos columnas que usamos en las otras páginas (listado/formulario). | He adaptado el código generado para reutilizar nuestras clases de layout y he integrado el formulario reactivo con mis propias validaciones. |
| **Lógica de Servicio** | "Pásame el esqueleto del servicio de Angular para Listas con el CRUD básico, para ir más rápido con la definición de métodos." | Se utilizaban tipos 'any' en lugar de usar las interfaces que yo ya había definido en el modelo. | He refactorizado todo el servicio modificando las respuestas y asegurando que la paginación funcione sincronizada con el backend. |
| **Validación Joi** | "Necesito los esquemas de Joi para la Lista. Solo quiero que el título sea obligatorio por ahora, ¿cómo lo harías?" | La IA intentaba validar el array de libros como strings simples sin comprobar el formato de ObjectId de MongoDB. | He implementado las expresiones regulares de Joi para asegurar que los IDs de los libros sean válidos antes de procesarlos en el controlador. |
| **Buscador Regex** | "Quiero añadir un buscador en el listado de colecciones que filtre por título o etiquetas. ¿Cómo se hace esto en el servicio de listas usando MongoDB?" | Ningún problema. | Me ha explicado el uso del operador $regex con la opción 'i' en el servicio, permitiendo una búsqueda flexible que funciona simultáneamente con la paginación. |

---


