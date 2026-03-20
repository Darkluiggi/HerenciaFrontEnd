# Herencia Joyería

Landing “próximamente” (React + Vite). Incluye `Dockerfile` y `nginx` para despliegue.

## Desarrollo

```bash
npm install
npm run dev
```

## Build local

```bash
npm run build
```

## Docker

```bash
docker compose up -d --build
```

Abre `http://localhost:8080`.

## Subir a GitHub (primera vez)

1. En [github.com/new](https://github.com/new) crea un repositorio **vacío** (sin README ni `.gitignore`; ya están en el proyecto).
2. En esta carpeta:

```bash
git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
git push -u origin main
```

(Si usas SSH: `git@github.com:TU_USUARIO/TU_REPO.git`.)

## Clonar en el servidor

```bash
git clone https://github.com/TU_USUARIO/TU_REPO.git
cd TU_REPO
docker compose up -d --build
```

Actualizar después de un `git pull`:

```bash
docker compose up -d --build
```
