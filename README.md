# VibeApp

Es una aplicación web de catálogo de productos con API backend y base de datos MongoDB. Los usuarios pueden navegar por los productos, ver detalles y filtrar por disponibilidad.

**Estructura del Proyecto**

```
vibeapp/
├─ api/                # API Backend
│  ├─ src/
│  │  ├─ index.ts
│  │  ├─ products.router.ts
│  │  ├─ data/products.json
│  │  ├─ types.ts
│  │  └─ seed.ts       # Script de inicialización para MongoDB
│  ├─ package.json
│  └─ tsconfig.json
├─ web/                # Frontend (Next.js)
│  ├─ app/
│  │  ├─ products/page.tsx
│  │  └─ products/[id]/page.tsx
│  ├─ components/
│  │  └─ ProductCard.tsx
│  ├─ lib/
│  │  └─ api.ts
│  ├─ package.json
│  └─ tsconfig.json
└─ shared/
   └─ types.ts
```

**Configuración del Backend**
1. **Instalar dependencias**

```
cd api
npm install
```

2. **Establecer variable de entorno**
Crear `.env` en `/api`:

```
MONGO_URI=mongodb://localhost:27017
```

3. **Inicializar base de datos**

```
npx ts-node src/seed.ts
```

Esto cargará `data/products.json` en la colección `products` en MongoDB.

4. **Iniciar servidor backend**

```
npm run dev
```

Endpoints de la API:
* `GET /api/products?search=&sort=price|name&order=asc|desc&page=1&limit=10&available=true|false`
* `GET /api/products/:id`

**Configuración del Frontend**
1. **Instalar dependencias**

```
cd web
npm install
```

2. **Establecer variable de entorno**
Crear `.env.local` en `/web`:

```
NEXT_PUBLIC_API_BASE=http://localhost:4000
```

3. **Iniciar aplicación Next.js**

```
npm run dev
```

Abrir http://localhost:3000 para ver el frontend.

**Características**
* Lista de productos con cuadrícula adaptable
* Distintivo de disponibilidad: "En stock" (verde) / "Sin stock" (gris)
* Página de detalle del producto
* Botón para agregar a favoritos (solo interfaz)
* Filtrar productos por disponibilidad
* Buscar y ordenar productos por nombre o precio

**Tipos Compartidos**
Ubicados en `shared/types.ts` para mantener consistencia entre backend y frontend.
Ejemplo:

```
export interface Product {
  id: string;
  name: string;
  price: number;
  isAvailable: boolean;
  category: string;
  image: string;
}
```

**Notas**
* Las imágenes se almacenan en `/web/public/img/`
* La aplicación actualmente usa el botón "Agregar a Favoritos" solo para la interfaz
* Asegúrate de que MongoDB esté ejecutándose localmente antes de inicializar o arrancar el backend

Inicio Rápido

Ejecuta estos comandos en secuencia desde la raíz del proyecto:
# 1️⃣ Iniciar MongoDB (si no está ejecutándose)
# (Asegúrate de que MongoDB esté instalado localmente)
mongod

# 2️⃣ Instalar dependencias del backend
cd api
npm install

# 3️⃣ Inicializar la base de datos
npx ts-node src/seed.ts

# 4️⃣ Iniciar servidor backend
npm run dev

# 5️⃣ Instalar dependencias del frontend
cd ../web
npm install

# 6️⃣ Iniciar frontend Next.js
npm run dev
Después de ejecutar estos comandos:

La API backend estará disponible en http://localhost:4000
La aplicación frontend estará disponible en http://localhost:3000

Ahora puedes navegar por los productos, ver detalles, filtrar por disponibilidad y usar las funciones de la interfaz.
Notas

Las imágenes se almacenan en /web/public/img/
La aplicación actualmente usa el botón "Agregar a Favoritos" solo para la interfaz
Asegúrate de que MongoDB esté ejecutándose localmente antes de inicializar o arrancar el backend