# Auction Website — Plataforma de Subastas Full Stack
 
Proyecto de la asignatura **Desarrollo de Aplicaciones Software** (IMAT — Comillas ICAI).  
Aplicación web de subastas con arquitectura desacoplada: **backend REST** en Django REST Framework con autenticación JWT y **frontend** en Next.js 13+ (App Router). Los usuarios pueden crear subastas, explorar el catálogo con filtros y realizar pujas en tiempo real.
 
---
 
## Descripción
 
La plataforma permite a los usuarios registrados publicar artículos en subasta, explorar los disponibles por categoría, precio o texto libre, y pujar por ellos. Cada subasta tiene precio inicial, fecha de cierre, imagen, stock y rating. El sistema gestiona sesiones con tokens JWT (access + refresh) con blacklist en logout.
 
---
 
## Estructura del proyecto
 
```
Auction-Website/
├── backend/
│   └── auctionsBackend/
│       ├── auctions/           # App: modelos Auction, Category, Bid + API REST
│       │   ├── models.py
│       │   ├── serializers.py
│       │   ├── views.py
│       │   └── urls.py
│       ├── users/              # App: CustomUser, auth JWT, perfil, pujas propias
│       │   ├── models.py
│       │   ├── views.py
│       │   └── urls.py
│       ├── auctionsBackend/    # Configuración Django
│       └── manage.py
│
└── my-das-project/             # Frontend Next.js 13 (App Router)
    ├── app/
    │   ├── page.js             # Home
    │   ├── subastas/           # Listado y detalle de subastas
    │   │   ├── page.js
    │   │   └── [id]/page.js    # Detalle + formulario de puja
    │   ├── inicio/page.js      # Login
    │   ├── registro/page.js    # Registro
    │   ├── crear_subasta/      # Crear nueva subasta
    │   ├── editar_subasta/     # Editar subasta propia
    │   ├── misSubastas/        # Subastas del usuario autenticado
    │   ├── misPujas/           # Historial de pujas del usuario
    │   ├── usuario/            # Perfil de usuario
    │   └── contacto/           # Página de contacto
    └── components/
        ├── Header/
        ├── Footer/
        ├── AuctionCard/
        └── Filters/
```
 
---
 
## Cómo ejecutar
 
### Backend (Django)
 
```bash
cd backend/auctionsBackend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```
 
El servidor arranca en `http://127.0.0.1:8000`
 
### Frontend (Next.js)
 
```bash
cd my-das-project
npm install
npm run dev
```
 
La app arranca en `http://localhost:3000`
 
---
 
## API REST — Endpoints
 
### Autenticación (`/api/users/`)
 
| Método | Endpoint | Auth | Descripción |
|---|---|---|---|
| POST | `/register/` | — | Registro de usuario |
| POST | `/login/` | — | Login → devuelve access + refresh token |
| POST | `/logout/` | ✅ | Invalidar refresh token (blacklist) |
| GET/PATCH | `/profile/` | ✅ | Ver y editar perfil |
| DELETE | `/profile/` | ✅ | Eliminar cuenta |
| POST | `/change-password/` | ✅ | Cambiar contraseña |
| GET | `/my-auctions/` | ✅ | Subastas creadas por el usuario |
| GET | `/my-bids/` | ✅ | Pujas realizadas por el usuario |
 
### Subastas (`/auctions/`)
 
| Método | Endpoint | Auth | Descripción |
|---|---|---|---|
| GET | `/auctions/` | — | Listado con filtros |
| POST | `/auctions/` | ✅ | Crear subasta |
| GET | `/auctions/{id}/` | — | Detalle de subasta |
| PATCH/PUT | `/auctions/{id}/` | ✅ | Editar subasta |
| DELETE | `/auctions/{id}/` | ✅ | Eliminar subasta |
| GET | `/auctions/categories/` | — | Listado de categorías |
| GET | `/auctions/{id}/bids/` | — | Pujas de una subasta |
| POST | `/auctions/{id}/bids/` | ✅ | Realizar una puja |
 
**Filtros disponibles en `GET /auctions/`:**
 
```
?texto=rolex          # Búsqueda en título y descripción
?categoria=3          # Filtrar por categoría
?precioMin=100        # Precio mínimo
?precioMax=500        # Precio máximo
```
 
---
 
## Modelos de datos
 
```python
class CustomUser(AbstractUser):
    birth_date  # Fecha de nacimiento
    locality    # Localidad
    municipality  # Municipio
 
class Category:
    name, description
 
class Auction:
    title, description, image
    start_date, end_date      # Fechas de subasta
    starting_price, stock, rating
    auctioneer → CustomUser   # FK: creador
    category → Category       # FK: categoría
    brand                     # Marca
 
class Bid:
    subasta → Auction         # FK: subasta
    cantidad                  # Importe de la puja
    bidder → CustomUser       # FK: pujador
    fecha                     # Timestamp automático
```
 
---
 
## Autenticación JWT
 
El sistema usa `djangorestframework-simplejwt` con blacklist de tokens en logout:
 
```javascript
// Login: guarda tokens en localStorage
localStorage.setItem('access', data.access);
localStorage.setItem('refresh', data.refresh);
 
// Peticiones autenticadas
headers: { Authorization: `Bearer ${access_token}` }
 
// Logout: invalida el refresh token en servidor
POST /api/users/logout/ { "refresh": token }
```
 
---
 
## Frontend — Páginas principales
 
| Página | Ruta | Descripción |
|---|---|---|
| Home | `/` | Página principal |
| Catálogo | `/subastas` | Listado de subastas con filtros por texto, categoría y precio |
| Detalle + Puja | `/subastas/[id]` | Detalle completo + formulario de puja con validación |
| Login | `/inicio` | Formulario de autenticación |
| Registro | `/registro` | Alta de nuevo usuario |
| Crear subasta | `/crear_subasta` | Formulario para publicar artículo |
| Editar subasta | `/editar_subasta` | Modificar subasta propia |
| Mis subastas | `/misSubastas` | Subastas publicadas por el usuario |
| Mis pujas | `/misPujas` | Historial de pujas realizadas |
| Perfil | `/usuario` | Ver y editar datos de usuario |
 
---
 
## Tecnologías
 
**Backend:**
- Python / Django 4.x
- Django REST Framework — API REST con ViewSets genéricos
- SimpleJWT — autenticación con tokens JWT + blacklist
- SQLite (desarrollo) / compatible con PostgreSQL
**Frontend:**
- Next.js 13+ con App Router
- React (hooks: useState, useEffect, useParams, useRouter)
- CSS modular por componente
- `fetch` nativo para llamadas a la API
---
 
## Autores
 
- **Guzmán Pérez Ibarz**
- **Ignacio Viadero**
- **Jaime Pedrosa**
Sprint 3 — Desarrollo de Aplicaciones Software (DAS), Grado en Ingeniería Matemática e Inteligencia Artificial (IMAT), Comillas ICAI.
