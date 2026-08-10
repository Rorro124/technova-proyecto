# TechNova Soluciones - Proyecto Web (3er Parcial)

Proyecto de ejemplo para la práctica de **Desarrollo Colaborativo con Git y GitHub**.
Incluye: Login, Menú, páginas estáticas, galería, productos/servicios y 2 consumos de API
(JSONPlaceholder para usuarios, Open-Meteo para clima).

## Cómo abrir el proyecto
1. Descomprime la carpeta.
2. Ábrela en Visual Studio Code (`Archivo > Abrir carpeta...`).
3. Instala la extensión **Live Server** (o similar) y haz clic derecho en `index.html` > "Open with Live Server".
   - También puedes abrir `index.html` directamente en el navegador con doble clic, pero se recomienda usar
     un servidor local para que las peticiones fetch a las APIs funcionen sin restricciones.
4. Inicia sesión con cualquier usuario/contraseña (no valida credenciales reales) y navega el menú.

## Estructura de archivos
```
TechNova-Proyecto/
├── index.html          (Login)
├── menu.html           (Menú principal)
├── inicio.html
├── nosotros.html
├── galeria.html
├── productos.html
├── api-usuarios.html   (Consumo API JSONPlaceholder)
├── api-clima.html      (Consumo API Open-Meteo)
├── contacto.html       (Página para el conflicto de Git)
├── css/style.css
├── js/login.js
├── js/usuarios.js
└── js/clima.js
```

## IMPORTANTE: cómo cumplir con la parte de Git/GitHub de la práctica

Este ZIP te da el CÓDIGO YA FUNCIONANDO, pero la evaluación pide que el HISTORIAL DE GIT
demuestre trabajo colaborativo real de 3 integrantes (ramas, commits, pull requests, resolución
de un conflicto). Copiar y subir todo en un solo commit NO cumple el objetivo de la práctica y
se penalizará según las restricciones del documento ("no se permite que un integrante realice
todo el desarrollo").

Pasos sugeridos para generar el historial correctamente en equipo:

1. Crear el repositorio vacío en GitHub y agregar a los 3 integrantes + docente como colaboradores.
2. Cada integrante clona el repo y crea su propia rama primaria:
   ```
   git checkout -b integranteA
   git checkout -b integranteB
   git checkout -b integranteC
   ```
3. Repartir los archivos de este proyecto según la responsabilidad de cada integrante
   (ver tabla de "Organización del equipo" del documento) y crear una rama extra por página, ej:
   ```
   git checkout -b integranteA-login
   git add index.html js/login.js
   git commit -m "Agrega estructura del formulario de login"
   git commit -m "Agrega validación de campos vacíos"
   git commit -m "Aplica estilos al formulario de login"
   ```
4. Cada integrante hace push de su rama y abre un Pull Request hacia `main`.
5. El administrador revisa e integra cada PR.
6. Para el conflicto obligatorio: dos integrantes deben editar `contacto.html` en ramas distintas
   y modificar la MISMA línea (por ejemplo, el teléfono o el correo), luego intentar fusionar
   ambas ramas para generar el conflicto y resolverlo manualmente eligiendo la versión correcta.
7. Tomar capturas de pantalla del historial (`git log --graph --oneline --all`), de las ramas,
   de los Pull Requests y del conflicto resuelto para el "Reporte de Evidencias".

## Publicación
Puedes desplegar gratis con GitHub Pages:
```
Settings > Pages > Branch: main > /root > Save
```
Copia la URL generada para tu "Reporte de publicación".
