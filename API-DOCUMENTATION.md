# Reconcilia2 API Documentation

## Overview
Reconcilia2 API es una plataforma de apoyo mutuo construida con Spring Boot 3.2.0 y Java 17. La API proporciona endpoints para gestionar mensajes de contacto y comentarios en un muro comunitario.

## Base URL
```
http://localhost:8080
```

## Configuración CORS
La API está configurada para aceptar peticiones desde:
```
http://localhost:3002
```

## Endpoints

### 1. Contacto (Mensajes de Contacto)

#### POST /api/contact
Crea un nuevo mensaje de contacto.

**Request Body:**
```json
{
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "message": "Necesito apoyo con mi situación familiar"
}
```

**Validaciones:**
- `name`: Obligatorio, máximo 100 caracteres
- `email`: Obligatorio, debe ser un email válido
- `message`: Obligatorio, entre 10 y 1000 caracteres

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Contact message sent successfully",
  "data": {
    "uuid": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Juan Pérez",
    "email": "juan@example.com",
    "message": "Necesito apoyo con mi situación familiar",
    "timestamp": "2024-01-15T10:30:00"
  }
}
```

### 2. Comments (Comentarios Comunitarios)

#### GET /api/comments
Obtiene todos los comentarios ordenados por timestamp descendente.

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "uuid": "550e8400-e29b-41d4-a716-446655440001",
      "text": "Estoy aquí para apoyar a quien lo necesite",
      "author": "María García",
      "timestamp": "2024-01-15T10:25:00"
    },
    {
      "uuid": "550e8400-e29b-41d4-a716-446655440002",
      "text": "Gracias por este espacio de apoyo",
      "author": "Anónimo",
      "timestamp": "2024-01-15T09:15:00"
    }
  ]
}
```

#### POST /api/comments
Crea un nuevo comentario.

**Request Body:**
```json
{
  "text": "Este espacio me ha ayudado mucho",
  "author": "Carlos López"
}
```

**Validaciones:**
- `text`: Obligatorio, máximo 500 caracteres
- `author`: Opcional, máximo 100 caracteres (si no se proporciona, usa "Anónimo")

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Comment created successfully",
  "data": {
    "uuid": "550e8400-e29b-41d4-a716-446655440003",
    "text": "Este espacio me ha ayudado mucho",
    "author": "Carlos López",
    "timestamp": "2024-01-15T11:00:00"
  }
}
```

#### DELETE /api/comments
Elimina todos los comentarios.

**Response (200 OK):**
```json
{
  "success": true,
  "message": "All comments deleted successfully"
}
```

## Ejemplos de Peticiones

### Usando curl

#### Enviar mensaje de contacto:
```bash
curl -X POST http://localhost:8080/api/contacto \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Ana Martínez",
    "email": "ana@example.com",
    "message": "Busco apoyo emocional para superar una pérdida reciente"
  }'
```

#### Obtener todos los comentarios:
```bash
curl -X GET http://localhost:8080/api/comments \
  -H "Content-Type: application/json"
```

#### Crear nuevo comentario:
```bash
curl -X POST http://localhost:8080/api/comments \
  -H "Content-Type: application/json" \
  -d '{
    "text": "No estás solo, estamos aquí para apoyarte",
    "author": "Pedro Rodríguez"
  }'
```

#### Eliminar todos los comentarios:
```bash
curl -X DELETE http://localhost:8080/api/comments \
  -H "Content-Type: application/json"
```

### Usando JavaScript (fetch)

#### Enviar mensaje de contacto:
```javascript
const contactData = {
  name: "Laura Sánchez",
  email: "laura@example.com",
  message: "Necesito orientación sobre cómo manejar la ansiedad"
};

fetch('http://localhost:8080/api/contacto', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(contactData)
})
.then(response => response.json())
.then(data => console.log('Mensaje enviado:', data))
.catch(error => console.error('Error:', error));
```

#### Obtener comentarios:
```javascript
fetch('http://localhost:8080/api/comments')
.then(response => response.json())
.then(data => {
  console.log('Comentarios:', data.data);
})
.catch(error => console.error('Error:', error));
```

#### Crear comentario:
```javascript
const commentData = {
    text: "La comunidad es nuestra fortaleza",
    author: "Sofía Torres"
};

fetch('http://localhost:8080/api/comments', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify(commentData)
})
    .then(response => response.json())
    .then(data => console.log('Comentario creado:', data))
    .catch(error => console.error('Error:', error));
```

## Manejo de Errores

La API devuelve respuestas con el siguiente formato en caso de error:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "field": "email",
      "message": "El formato del email no es válido"
    }
  ]
}
```

## Tecnologías
- **Spring Boot 3.2.0**
- **Java 17**
- **PostgreSQL**
- **Spring Data JPA**
- **Spring Validation**

## Base de Datos
La API utiliza PostgreSQL con las siguientes tablas:
- `contact_messages`: Almacena mensajes de contacto
- `comments`: Almacena comentarios del muro comunitario

## Notas
- Todos los timestamps están en formato ISO 8601
- Cada registro tiene un UUID único para identificación
- Los comentarios anónimos usan "Anónimo" como autor por defecto
