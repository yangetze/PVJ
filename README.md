# PVJ 2026 — In-Cómoda-Mente

Sitio web estático de marketing para el **Campamento Juvenil PVJ ("Plan Vacacional Juvenil") 2026 "In-Cómoda-Mente"**, organizado por el Ministerio Juvenil de la Iglesia Bautista Emanuel (IBE), La Castellana, Caracas, Venezuela.

## Estado del sitio

La edición 2026 quedó como archivo. `index.html` muestra el aviso de cierre incluso sin JavaScript, `pagos.html` conserva un contacto para consultas de pagos anteriores y `calculadora.html` redirige a ese aviso. Cuando se confirme una próxima edición, actualiza portada, navegación y sus alternativas sin JavaScript con las nuevas fechas y enlaces antes de volver a publicar inscripciones o pagos.

## Sobre el evento

- **Nombre:** In-Cómoda-Mente
- **Fecha:** 24–28 de agosto de 2026
- **Lugar (edición 2026):** Campamento Nacional Bautista, Campo Carabobo, Valencia, Venezuela — la sede varía cada año, no asumir que se repite
- **Público:** Jóvenes de 14 a 25 años
- **Tema bíblico (edición 2026):** Romanos 12:2 (NVI) — *"No se amolden al mundo actual, sino sean transformados mediante la renovación de su mente. Así podrán comprobar cómo es la voluntad de Dios: buena, agradable y perfecta."* — tema específico de esta edición, puede cambiar en años futuros
- **Precio:** €95 por persona (todo incluido: comidas, transporte, alojamiento, actividades)

## Tecnología

Sitio 100% estático — sin frameworks, sin build tools, sin dependencias.

| Archivo | Función |
|---|---|
| `index.html` | Página principal |
| `pagos.html` | Aviso de cierre y contacto para consultas de pagos anteriores |
| `donaciones.html` | Programa de becas y donaciones |
| `mercancia.html` | Venta de camisas pro-fondo (catálogo + pedido por WhatsApp) |
| `styles.css` | Sistema de diseño completo (variables CSS, layout, responsive) |
| `config.js` | Constantes globales del sitio (`SITE_URL`, contactos de WhatsApp, etc.) |
| `components.js` | Header y footer compartidos — única fuente de verdad |
| `main.js` | FAQ y animaciones de la portada |
| `donaciones.js` | FAQ de donaciones, animaciones de scroll |
| `mercancia.js` | Catálogo de camisas, formulario de pedido, mensaje de WhatsApp |
| `llms.txt` | Resumen del sitio para agentes de IA |
| `assets/` | Imágenes: favicon, logo de navegación, fotos de mercancía |

## Desarrollo local

No se requiere instalación. Abre `index.html` directamente en el navegador, o usa un servidor local para evitar restricciones CORS:

```bash
python3 -m http.server 8080
# Abre http://localhost:8080
```

## Características

- **Tasa BCV en tiempo real** — consulta la API de `dolarvzla.com` para mostrar el equivalente en bolívares
- **Calculadora €→Bs** — conversión instantánea según la tasa del día
- **Archivo 2026** — aviso de cierre sin fechas ni inscripciones de una próxima edición
- **Diseño responsive** — adaptado para móvil, tablet y desktop
- **Tema oscuro** con acentos lima y azul neón
- **Sin JavaScript requerido para contenido estático** — el header/footer se inyecta en runtime vía `components.js`

## Despliegue

El despliegue a producción (https://pvjcampamento.com/) es **manual, vía Hostinger**. No hay pipeline automático: los cambios en `main` no llegan solos al servidor.

El flujo anterior — GitHub Actions llamando a `deploy.php` por webhook HTTPS, que hacía `git pull` + `rsync` en el servidor — está **desactivado**. `.github/workflows/deploy.yml` se conserva sin triggers (`on: []`) y `deploy.php` sigue en el repo por si se quisiera reactivar; ninguno de los dos se ejecuta hoy.
