# FINANZAPP - Frontend Angular

Sistema de Control de Presupuestos por Proyecto - Interfaz Web

## Tecnologías

- Angular 19+ (Standalone Components)
- TypeScript
- HTML5 + CSS3
- RxJS

## Características Implementadas

✅ **Autenticación JWT**
- Login con roles (ADMIN_FINANCIAL, PROJECT_MANAGER, VIEWER)
- Interceptor HTTP automático
- Guards de ruta por rol

✅ **Gestión de Proyectos**
- Listado con indicadores visuales (verde, amarillo, rojo)
- Creación de proyectos
- Vista de presupuesto en tiempo real
- Barras de progreso por consumo

✅ **Registro de Gastos**
- Formulario con validación
- Selección de proyecto y categoría
- **Bloqueo automático** si excede presupuesto
- Mensajes de error claros del backend

✅ **Seguridad por Roles**
- ADMIN_FINANCIAL → acceso total
- PROJECT_MANAGER → crear proyectos y gastos
- VIEWER → solo lectura

## Estructura del Proyecto

```
src/app/
├── api/                          # Servicios HTTP
│   ├── auth.service.ts          # Autenticación y JWT
│   ├── project.service.ts       # API de proyectos
│   ├── expense.service.ts       # API de gastos
│   ├── category.service.ts      # API de categorías
│   ├── jwt.interceptor.ts       # Interceptor JWT
│   └── auth.guard.ts            # Guards de rutas
├── page/                         # Páginas (vistas)
│   ├── auth/login/              # Login
│   ├── project/
│   │   ├── project-get-all/     # Listado de proyectos
│   │   └── project-insert/      # Crear proyecto
│   └── expense/
│       └── expense-insert/      # Registrar gasto
├── component/                    # Componentes reutilizables
├── pipe/                         # Pipes personalizados
├── app.config.ts                # Configuración de la app
├── app.routes.ts                # Rutas de la aplicación
└── app.ts                       # Componente principal
```

## Instalación y Ejecución

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar la URL del backend

Los servicios apuntan a `http://localhost:8080`

Si el backend está en otro puerto, editar los archivos en `src/app/api/`:
- auth.service.ts
- project.service.ts
- expense.service.ts
- category.service.ts

### 3. Ejecutar en desarrollo

```bash
npm start
```

O con Angular CLI:

```bash
ng serve
```

La aplicación estará disponible en: `http://localhost:4200`

### 4. Build para producción

```bash
npm run build
```

O:

```bash
ng build --configuration production
```

## Usuarios de Prueba

| Usuario | Password | Rol |
|---------|----------|-----|
| admin | admin123 | ADMIN_FINANCIAL |
| manager | manager123 | PROJECT_MANAGER |
| viewer | viewer123 | VIEWER |

## Flujo de Uso

### 1. Login
- Ir a `http://localhost:4200`
- Ingresar credenciales
- El token JWT se guarda en localStorage

### 2. Ver Proyectos
- Dashboard con todos los proyectos
- Indicadores de color según estado:
  - 🟢 Verde: < 60% usado
  - 🟡 Amarillo: 60-85% usado
  - 🔴 Rojo: > 85% usado

### 3. Crear Proyecto
- Botón "Nuevo Proyecto"
- Llenar formulario
- Solo ADMIN_FINANCIAL y PROJECT_MANAGER

### 4. Registrar Gasto
- Botón "Nuevo Gasto" (desde menú)
- Seleccionar proyecto
- Ver presupuesto disponible en tiempo real
- Ingresar monto y detalles

**IMPORTANTE:** Si el gasto excede el presupuesto disponible, el backend **bloqueará** la operación y mostrará un mensaje claro.

### 5. Cerrar Sesión
- Botón "Cerrar Sesión" en la esquina superior derecha
- Limpia el localStorage
- Redirige al login

## Integración con el Backend

El frontend consume estas APIs:

**Autenticación:**
- `POST /auth/login`

**Proyectos:**
- `GET /projects`
- `POST /projects`
- `GET /projects/{id}`

**Gastos:**
- `POST /expenses`
- `GET /expenses/by-project/{id}`

**Categorías:**
- `GET /categories`
- `POST /categories`

Todas las peticiones (excepto login) incluyen el header:
```
Authorization: Bearer {token}
```

## Convenciones de Código

- **Código, clases, métodos:** INGLÉS
- **Textos visibles al usuario:** ESPAÑOL
- **Componentes:** Standalone (sin NgModule)
- **Formularios:** ReactiveFormsModule
- **HTTP:** Observable + RxJS

## Características de Seguridad

1. **Token JWT en localStorage**
   - Guardado después del login
   - Enviado automáticamente con cada request

2. **Guards de ruta**
   - `authGuard`: Verifica sesión activa
   - `roleGuard`: Valida roles específicos

3. **Interceptor HTTP**
   - Agrega token a cada petición
   - Excluye endpoint de login

4. **Validación de Formularios**
   - Validators de Angular
   - Mensajes de error claros

## Estilo Visual

- Paleta de colores: Púrpura (#667eea) como principal
- Cards con sombras sutiles
- Responsive design
- Estados visuales claros (verde, amarillo, rojo)
- Botones con estados hover y disabled

## Mejoras Futuras (Opcionales)

- [ ] Detalle de proyecto con historial de gastos
- [ ] Búsqueda y filtros de gastos
- [ ] Gestión de categorías (CRUD completo)
- [ ] Dashboard con gráficos
- [ ] Exportación a Excel/PDF
- [ ] Notificaciones push
- [ ] Modo oscuro

## Soporte

Este proyecto fue desarrollado siguiendo estrictamente la arquitectura del proyecto base `appcwds220252-master`.

Toda la lógica de negocio crítica (bloqueo de presupuesto) está en el backend.
El frontend solo presenta la información y envía peticiones.

---

**Desarrollado con Angular Standalone Components** 🚀
