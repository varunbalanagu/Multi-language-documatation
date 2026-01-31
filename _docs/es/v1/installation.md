---
title: Instalación
description: Cómo instalar y configurar el proyecto
---

# Instalación

Esta guía te guiará a través de la instalación y configuración del proyecto.

## Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- Node.js 18.x o posterior
- gestor de paquetes npm o yarn
- Git

## Pasos de Instalación

### 1. Clonar el Repositorio

```bash
git clone https://github.com/yourusername/project.git
cd project
```

### 2. Instalar Dependencias

Usando npm:

```bash
npm install
```

Usando yarn:

```bash
yarn install
```

### 3. Configurar el Entorno

Copia el archivo de entorno de ejemplo:

```bash
cp .env.example .env
```

Edita el archivo `.env` con tu configuración:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=Mi Documentación
```

### 4. Ejecutar el Servidor de Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`.

## Instalación con Docker

Para una configuración containerizada:

```bash
docker-compose up --build
```

## Verificación

Para verificar la instalación:

1. Abre tu navegador en `http://localhost:3000`
2. Deberías ver la página de inicio de la documentación
3. Intenta navegar entre páginas
4. Prueba la funcionalidad de búsqueda

## Próximos Pasos

- Configura tu [Configuración](settings)
- Aprende sobre [Conceptos Básicos](core-concepts)
