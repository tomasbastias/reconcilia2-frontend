# Reconcilia2 Frontend

Aplicación web frontend para la plataforma de apoyo mutuo Reconcilia2, construida con Next.js.

## Tecnologías Utilizadas

- **Next.js 12.3.4** - Framework React
- **React 18.2.0** - Librería principal
- **Tailwind CSS 2.2.19** - Framework de CSS
- **Axios 1.13.6** - Cliente HTTP
- **PostCSS 8.4.31** - Procesador de CSS

## Requisitos Previos

- Node.js 18 o superior
- npm o yarn
- API backend de Reconcilia2 corriendo en `http://localhost:8080`

## Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <repositorio-url>
   cd reconcilia2-frontend
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   
   Crear archivo `.env.local` para desarrollo:
   ```bash
   # Ejemplo de configuración
   API_URL=http://localhost:8080
   NEXT_PUBLIC_API_URL=http://localhost:8080
   ```
   
   Para producción usar `.env.production` con las variables correspondientes.

## Ejecución

### Modo Desarrollo
```bash
npm run dev
```
La aplicación estará disponible en `http://localhost:3002`

### Modo Producción
```bash
# Construir la aplicación
npm run build

# Iniciar servidor de producción
npm start
```

## Docker

### Construir Imagen
```bash
docker build -t reconcilia2-frontend .
```

### Ejecutar Contenedor
```bash
docker run -p 3000:3000 reconcilia2-frontend
```

## Conexión con la API

La aplicación se conecta automáticamente con el backend para:
- Enviar mensajes de contacto
- Obtener y crear comentarios del muro comunitario
- Gestionar contenido dinámico

La configuración de la API se maneja a través de las variables de entorno definidas en el paso de instalación.

## Scripts Disponibles

- `npm run dev` - Inicia servidor de desarrollo
- `npm run build` - Construye aplicación para producción
- `npm start` - Inicia servidor de producción
- `npm run lint` - Ejecuta análisis de código
