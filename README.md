# 🎮 API REST de Videojuegos - Node.js

API REST completa para gestionar una lista de videojuegos. Proyecto educativo para aprender Node.js y Express.

## 📋 Descripción

Esta es una API REST básica que permite realizar operaciones CRUD (Create, Read, Update, Delete) sobre una lista de videojuegos. Los datos se almacenan en memoria, por lo que se pierden al reiniciar el servidor.

## 🚀 Tecnologías Utilizadas

- **Node.js** - Entorno de ejecución de JavaScript
- **Express** - Framework web para Node.js
- **Postman** - Para probar los endpoints de la API

## 📦 Instalación

1. Clona o descarga este repositorio
2. Abre una terminal en la carpeta del proyecto
3. Instala las dependencias:
```bash
npm install
```

## ▶️ Ejecutar el Servidor

```bash
npm start
```

El servidor estará disponible en: `http://localhost:3127`

> **Nota:** El servidor usa `nodemon`, por lo que se reinicia automáticamente cuando guardas cambios.

---

## 📚 Funcionalidades de la API REST

Esta API permite realizar las siguientes operaciones con videojuegos:

### 1. **GET /** - Obtener todos los videojuegos

Obtiene la lista completa de todos los videojuegos almacenados.

> ✅ **Creado inicialmente** - Primer endpoint implementado

![GET Todos los Videojuegos](./images/Captura%20de%20pantalla%202025-11-15%20041820.png)

**Configuración en Postman:**
- **Método:** `GET`
- **URL:** `http://localhost:3127/`
- **Body:** No necesario (vacío)
- **Headers:** No necesario

**Pasos en Postman:**
1. Selecciona el método `GET`
2. Escribe la URL: `http://localhost:3127/`
3. Haz clic en `Send`

**Respuesta exitosa (200):**
```json
[
  {
    "id": 1,
    "titulo": "The Legend of Zelda: Breath of the Wild",
    "precio": 59
  },
  {
    "id": 2,
    "titulo": "Super Mario Odyssey",
    "precio": 49
  },
  {
    "id": 3,
    "titulo": "Minecraft",
    "precio": 26
  },
  {
    "id": 4,
    "titulo": "God of War",
    "precio": 39
  },
  {
    "id": 5,
    "titulo": "Red Dead Redemption 2",
    "precio": 69
  }
]
```

**Explicación:**
- Este endpoint devuelve un array con todos los videojuegos
- No requiere parámetros ni body
- Es útil para ver el estado completo de la lista

---

### 2. **GET /mis-videojuegos** - Obtener juegos específicos

Obtiene algunos videojuegos específicos de la lista (los que están en las posiciones 1 y 2 del array).

> ✅ **Creado inicialmente** - Segundo endpoint implementado

**Configuración en Postman:**
- **Método:** `GET`
- **URL:** `http://localhost:3127/mis-videojuegos`
- **Body:** No necesario (vacío)
- **Headers:** No necesario

**Pasos en Postman:**
1. Selecciona el método `GET`
2. Escribe la URL: `http://localhost:3127/mis-videojuegos`
3. Haz clic en `Send`

**Respuesta exitosa (200):**
```json
[
  {
    "id": 2,
    "titulo": "Super Mario Odyssey",
    "precio": 49
  },
  {
    "id": 3,
    "titulo": "Minecraft",
    "precio": 26
  }
]
```

**Explicación:**
- Este endpoint devuelve solo los videojuegos en las posiciones 1 y 2 del array (índices 1 y 2)
- Es un ejemplo de cómo obtener un subconjunto específico de datos
- Útil para casos donde quieres mostrar solo ciertos elementos

---

### 3. **GET /videojuego/:id** - Obtener un videojuego por ID

Obtiene un videojuego específico buscándolo por su ID.

> 🆕 **Agregado después** - Para completar las operaciones CRUD

![GET Videojuego por ID](./images/Captura%20de%20pantalla%202025-11-15%20041833.png)

**Configuración en Postman:**
- **Método:** `GET`
- **URL:** `http://localhost:3127/videojuego/3`
  - Cambia el `3` por el ID del juego que quieras ver (1, 2, 3, 4, 5, etc.)
- **Body:** No necesario (vacío)
- **Headers:** No necesario

**Pasos en Postman:**
1. Selecciona el método `GET`
2. Escribe la URL: `http://localhost:3127/videojuego/3`
   - El número al final es el ID del juego que quieres ver
3. Haz clic en `Send`

**Respuesta exitosa (200):**
```json
{
  "id": 3,
  "titulo": "Minecraft",
  "precio": 26
}
```

**Respuesta si no existe (404):**
```json
{
  "mensaje": "Juego no encontrado"
}
```

**Explicación:**
- Este endpoint permite buscar un juego específico por su ID
- El ID se pasa como parámetro en la URL (`:id`)
- Si el juego no existe, devuelve un error 404
- Es parte de la operación **READ** del CRUD

**Ejemplos de uso:**
- `GET /videojuego/1` → Devuelve el juego con ID 1
- `GET /videojuego/999` → Devuelve error 404 (no existe)

---

### 4. **POST /guardar-juego** - Guardar un nuevo videojuego

Crea y guarda un nuevo videojuego en la lista. El ID se genera automáticamente.

> ✅ **Creado inicialmente** - Permite agregar nuevos juegos desde Postman

![POST Guardar Videojuego](./images/Captura%20de%20pantalla%202025-11-15%20041850.png)

**Configuración en Postman:**
- **Método:** `POST`
- **URL:** `http://localhost:3127/guardar-juego`
- **Headers:** 
  - `Content-Type: application/json`
- **Body:** Selecciona `raw` y `JSON`, luego escribe:
```json
{
  "titulo": "Nuevo Videojuego",
  "precio": 45
}
```

**Pasos en Postman:**
1. Selecciona el método `POST`
2. Escribe la URL: `http://localhost:3127/guardar-juego`
3. Ve a la pestaña `Body`
4. Selecciona `raw` y en el dropdown elige `JSON`
5. Escribe el JSON con `titulo` y `precio`
6. Verifica que el header `Content-Type: application/json` esté presente (Postman lo agrega automáticamente)
7. Haz clic en `Send`

**Respuesta exitosa (200):**
```json
{
  "id": 6,
  "titulo": "Nuevo Videojuego",
  "precio": 45
}
```

**Explicación:**
- Este endpoint permite crear nuevos videojuegos
- El ID se genera automáticamente (cantidad de juegos + 1)
- Los datos se envían en el body de la petición en formato JSON
- Es la operación **CREATE** del CRUD
- Requiere el header `Content-Type: application/json` para que Express pueda leer el JSON

**Ejemplo de Body en Postman:**
```json
{
  "titulo": "FIFA 24",
  "precio": 60
}
```

---

### 5. **PUT /actualizar-juego/:id** - Actualizar un videojuego por ID

Actualiza el título y/o precio de un videojuego existente identificado por su ID.

> 🆕 **Agregado después** - Para completar las operaciones CRUD

![PUT Actualizar Videojuego](./images/Captura%20de%20pantalla%202025-11-15%20041905.png)

**Configuración en Postman:**
- **Método:** `PUT`
- **URL:** `http://localhost:3127/actualizar-juego/3`
  - Cambia el `3` por el ID del juego que quieras actualizar
- **Headers:** 
  - `Content-Type: application/json`
- **Body:** Selecciona `raw` y `JSON`, luego escribe:
```json
{
  "titulo": "Minecraft - Edición Especial",
  "precio": 30
}
```

**Pasos en Postman:**
1. Selecciona el método `PUT`
2. Escribe la URL: `http://localhost:3127/actualizar-juego/3`
   - El número al final es el ID del juego que quieres actualizar
3. Ve a la pestaña `Body`
4. Selecciona `raw` y en el dropdown elige `JSON`
5. Escribe el JSON con los campos que quieres actualizar:
   - Puedes actualizar solo `titulo`
   - Puedes actualizar solo `precio`
   - O puedes actualizar ambos
6. Verifica que el header `Content-Type: application/json` esté presente
7. Haz clic en `Send`

**Respuesta exitosa (200):**
```json
{
  "id": 3,
  "titulo": "Minecraft - Edición Especial",
  "precio": 30
}
```

**Respuesta si no existe (404):**
```json
{
  "mensaje": "Juego no encontrado"
}
```

**Explicación:**
- Este endpoint permite modificar un videojuego existente
- El ID se pasa en la URL (`:id`)
- Los datos a actualizar se envían en el body
- Puedes actualizar parcialmente (solo título, solo precio, o ambos)
- Si no envías un campo, se mantiene el valor anterior
- Es la operación **UPDATE** del CRUD

**Ejemplos de Body en Postman:**

Actualizar solo el precio:
```json
{
  "precio": 50
}
```

Actualizar solo el título:
```json
{
  "titulo": "Nuevo Título del Juego"
}
```

Actualizar ambos:
```json
{
  "titulo": "Minecraft - Edición Premium",
  "precio": 35
}
```

---

### 6. **DELETE /eliminar-juego/:id** - Eliminar un videojuego por ID

Elimina un videojuego de la lista identificándolo por su ID.

> ✅ **Creado inicialmente** - Permite eliminar juegos desde Postman

![DELETE Eliminar Videojuego](./images/Captura%20de%20pantalla%202025-11-15%20041921.png)

**Configuración en Postman:**
- **Método:** `DELETE`
- **URL:** `http://localhost:3127/eliminar-juego/3`
  - Cambia el `3` por el ID del juego que quieras eliminar
- **Body:** No necesario (vacío)
- **Headers:** No necesario

**Pasos en Postman:**
1. Selecciona el método `DELETE`
2. Escribe la URL: `http://localhost:3127/eliminar-juego/3`
   - El número al final es el ID del juego que quieres eliminar
3. No necesitas tocar el Body (déjalo vacío)
4. Haz clic en `Send`

**Respuesta exitosa (200):**
```json
{
  "mensaje": "Juego eliminado correctamente"
}
```

**Respuesta si no existe (404):**
```json
{
  "mensaje": "Juego no encontrado"
}
```

**Explicación:**
- Este endpoint permite eliminar un videojuego de la lista
- El ID se pasa como parámetro en la URL (`:id`)
- No requiere body ni headers
- Si el juego no existe, devuelve un error 404
- Es la operación **DELETE** del CRUD

**Ejemplos de uso:**
- `DELETE /eliminar-juego/1` → Elimina el juego con ID 1
- `DELETE /eliminar-juego/999` → Devuelve error 404 (no existe)

---

## 🎯 Resumen de Operaciones CRUD

Esta API implementa todas las operaciones CRUD:

| Operación | Método HTTP | Endpoint | Estado | Descripción |
|-----------|-------------|----------|--------|-------------|
| **Create** | POST | `/guardar-juego` | ✅ Inicial | Crear un nuevo videojuego |
| **Read (Todos)** | GET | `/` | ✅ Inicial | Obtener todos los videojuegos |
| **Read (Específicos)** | GET | `/mis-videojuegos` | ✅ Inicial | Obtener algunos videojuegos específicos |
| **Read (Por ID)** | GET | `/videojuego/:id` | 🆕 Agregado | Obtener un videojuego por ID |
| **Update** | PUT | `/actualizar-juego/:id` | 🆕 Agregado | Actualizar un videojuego |
| **Delete** | DELETE | `/eliminar-juego/:id` | ✅ Inicial | Eliminar un videojuego |

**Leyenda:**
- ✅ **Inicial** = Creado al inicio del proyecto
- 🆕 **Agregado** = Agregado después para completar el CRUD

---

## 📸 Capturas de Pantalla

### Servidor en Ejecución

![Servidor Node.js](./images/Captura%20de%20pantalla%202025-11-15%20042158.png)

### Ejemplos de Respuestas en Postman

Las siguientes imágenes muestran ejemplos de las respuestas de cada endpoint:

![Respuesta GET Todos](./images/Captura%20de%20pantalla%202025-11-15%20042220.png)

![Respuesta POST](./images/Captura%20de%20pantalla%202025-11-15%20042303.png)

## 📝 Flujo Completo de Prueba en Postman

Sigue estos pasos para probar todas las funcionalidades:

### Paso 1: Ver todos los videojuegos
```
Método: GET
URL: http://localhost:3127/
```
**Resultado:** Verás todos los videojuegos disponibles y sus IDs.

### Paso 2: Ver un videojuego específico por ID
```
Método: GET
URL: http://localhost:3127/videojuego/1
```
**Resultado:** Verás solo el juego con ID 1.

### Paso 3: Ver algunos videojuegos específicos
```
Método: GET
URL: http://localhost:3127/mis-videojuegos
```
**Resultado:** Verás los juegos en las posiciones 1 y 2 del array.

### Paso 4: Crear un nuevo videojuego
```
Método: POST
URL: http://localhost:3127/guardar-juego
Body (raw JSON):
{
  "titulo": "FIFA 24",
  "precio": 60
}
```
**Resultado:** Se crea un nuevo juego con ID automático.

### Paso 5: Verificar que se creó
```
Método: GET
URL: http://localhost:3127/
```
**Resultado:** Verás el nuevo juego en la lista.

### Paso 6: Actualizar un videojuego
```
Método: PUT
URL: http://localhost:3127/actualizar-juego/1
Body (raw JSON):
{
  "precio": 50
}
```
**Resultado:** El precio del juego con ID 1 se actualiza.

### Paso 7: Verificar que se actualizó
```
Método: GET
URL: http://localhost:3127/videojuego/1
```
**Resultado:** Verás el juego con el precio actualizado.

### Paso 8: Eliminar un videojuego
```
Método: DELETE
URL: http://localhost:3127/eliminar-juego/1
```
**Resultado:** El juego con ID 1 se elimina de la lista.

### Paso 9: Verificar que se eliminó
```
Método: GET
URL: http://localhost:3127/
```
**Resultado:** El juego eliminado ya no aparece en la lista.

---

## ⚠️ Notas Importantes

- Los datos se almacenan **en memoria**, por lo que se pierden al reiniciar el servidor
- El servidor debe estar corriendo para que las peticiones funcionen
- Asegúrate de usar `Content-Type: application/json` en POST y PUT
- Los IDs en la URL siempre son números (ej: `/videojuego/3`)
- Para POST y PUT, el Body debe estar en formato JSON válido

---

## 🐛 Solución de Problemas

### El servidor no inicia
- Verifica que el puerto 3127 no esté en uso
- Asegúrate de haber ejecutado `npm install`

### Error 404 en Postman
- Verifica que el servidor esté corriendo
- Revisa que la URL sea correcta (incluye `http://localhost:3127`)
- Para DELETE y GET por ID, asegúrate de incluir el ID en la URL
- Verifica que el ID que estás usando realmente existe

### Error al crear/actualizar
- Verifica que el Body esté en formato JSON válido
- Asegúrate de tener el header `Content-Type: application/json`
- Revisa que los campos `titulo` y `precio` estén escritos correctamente
- Asegúrate de que el Body esté en modo `raw` y seleccionado como `JSON`

### No se actualiza nada con PUT
- Verifica que el ID en la URL sea correcto
- Asegúrate de que el Body tenga al menos un campo (`titulo` o `precio`)
- Revisa que el JSON esté bien formateado (comillas dobles, sin comas finales)

---

## 📖 Conceptos Aprendidos

Este proyecto cubre los siguientes conceptos de Node.js y Express:

- ✅ Creación de servidor con Express
- ✅ Endpoints REST (GET, POST, PUT, DELETE)
- ✅ Parámetros dinámicos en URLs (`:id`)
- ✅ Lectura de datos del body (`req.body`)
- ✅ Lectura de parámetros de URL (`req.params`)
- ✅ Códigos de estado HTTP (200, 404)
- ✅ Métodos de arrays JavaScript (find, findIndex, splice, push, filter)
- ✅ Conversión de tipos (parseInt)
- ✅ Middleware de Express (express.json())
- ✅ Operaciones CRUD completas

---

## 👨‍💻 Autor

**Cedric Lavin** - Developer Full Stack

## 📄 Licencia

MIT

---

**¡Disfruta aprendiendo Node.js! 🚀**