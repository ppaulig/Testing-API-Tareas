# API de Tareas — Proyecto de Testing 🧪

Este proyecto es una API simple escrita en **TypeScript**, diseñada siguiendo el ciclo de desarrollo TDD (Testing Driven Development).
Primero se implementaron tests unitarios sobre el modelo, y luego tests de integración sobre los endpoints.

El objetivo es aplicar los tipos de **tests** vistos en la materia Programación IV —unitarios e integrales— utilizando Jest y SuperTest, buscando alcanzar **más del 80 % de cobertura** y asegurar el correcto funcionamiento de la API.

La API permite crear, modificar, eliminar y obtener tareas, siguiendo una estructura modular basada en controladores, servicios y modelos.

---
  
## Tecnologías utilizadas
- `Node.js` + `Express`
- `TypeScript`
- `Jest` + `Supertest`


## Modelos
### ⁠𖹭 Tarea
Representa una tarea individual con atributos básicos:
- id: generado internamente.
- titulo: nombre descriptivo.
- descripcion: detalle de la tarea.
- completada: valor booleano (por defecto false) que indica si la tarea esta finalizada o no.

Incluye métodos para obtener y modificar estos atributos de forma controlada.


### ⁠𖹭 TareaCrudInterface
Define las operaciones CRUD que cualquier implementación de modelo debe cumplir:
- agregarTarea()
- obtenerTareas()
- obtenerTareaPorId()
- eliminarTarea()
- modificarTarea()

### ⁠𖹭 TareaCrudMock
Implementación en memoria del CRUD, que simula una base de datos.  

## Servicios
### ⁠𖹭 TareaCrudService
Actúa como intermediario entre los controladores y el modelo.  
Implementa la interfaz `TareaCrudInterface` y delega las operaciones al mock del CRUD.  
Permite desacoplar la lógica de negocio del acceso a datos.


## Controladores

### ⁠𖹭 TareaController
Gestiona las solicitudes HTTP:
- **GET /** → Lista todas las tareas.  
- **GET /:id** → Busca una tarea por ID.  
- **POST /** → Crea una nueva tarea.  
- **PUT /:id** → Modifica una tarea existente.  
- **DELETE /:id** → Elimina una tarea.


## Tests

### ⁠𖹭 tareaCrudMock.test.ts
Pruebas **unitarias** del modelo `TareaCrudMock` desarrolladas con un ciclo TDD.  
Se verifican las operaciones CRUD básicas:
- Crear, obtener, modificar y eliminar tareas.

### ⁠𖹭 tareaEndpoints.test.ts
Pruebas **de integración** sobre las rutas de Express.  
Utiliza supertest y mocks de Jest para validar el comportamiento de la API completa:
- Estados HTTP correctos.
- Mensajes de error.
- Flujo entre controlador y servicio.

---

## ⤿ Guía de Uso
### 1. Descargar el proyecto:
Clonar el repositorio:
```bash
git clone https://github.com/ppaulig/Testing-API-Tareas.git
```  
### 2. Compilar TypeScript (genera una carpeta "dist" con codigo JavaScript):
Abrir la carpeta del proyecto y ejecutar:
```bash
npm run build
```
### 3. Correr los tests:
```bash
npm run test
```
### 4. Genera la carpeta "coverage" con reportes de cobertura:
```bash
npm run coverage
```
### 5. Ejecuta la API desde dist/server.js para hacer pruebas manuales:
```bash
npm run dev
```



