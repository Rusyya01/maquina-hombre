# ESCALL Control — Prototipo IHM

Frontend independiente, creado desde cero con React, TypeScript y Vite. Fase 1: inicio de sesión.

## Windows
Extraer el ZIP en `C:\proyecto de ihm` (los archivos deben quedar directamente dentro de esa carpeta). Requiere Node.js 22 LTS y npm. Ejecutar `iniciar.cmd` o abrir PowerShell y ejecutar:

```powershell
Set-Location -LiteralPath 'C:\proyecto de ihm'
npm install
npm run dev
```
Abrir http://localhost:5173. Para compilar: `npm run build`.

## Cuenta ficticia
- Correo: admin@demo.test
- Contraseña: EscallDemo2026!

También se pueden completar automáticamente los campos con el botón de cuenta demo. La sesión es exclusivamente local en memoria; recargar reinicia el login. No conectar datos reales ni desplegar como autenticación de producción. No se ha incluido un logo oficial: la marca textual es una propuesta visual.

## Alcance
Login responsive, validación, errores, contraseña visible/oculta, estado de carga, preferencias de tamaño y contraste persistentes, acceso por teclado y pantalla posterior de confirmación. Falta validar formalmente con NVDA y zoom del navegador; no se afirma conformidad WCAG.

Pendientes: dashboard, navegación, roles reales y autenticación Laravel, gestión documental y APIs. Ningún repositorio existente se modifica.
