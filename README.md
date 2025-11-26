# App Heroes VS Villanos
Aplicación móvil desarrollada con Ionic + Angular que permite explorar una colección de héroes y villanos, mirar sus detalles, filtrarlos por atributos y marcarlos como favoritos. El objetivo era crear una aplicación moderna, rápida y con enfoque visual minimalista que impacta bien.

---

## 1. Descripción
La aplicación **Heroes VS Villanos** presenta una lista interactiva de personajes de los universos Marvel y DC, con tarjetas dinámicas, filtros avanzados, modo oscuro/claro, animaciones personalizadas e integración con funciones nativas (modales, storage, share, etc.).  

Incluye una pantalla de bienvenida animada tipo “intro épica”, búsqueda con autocompletado, filtros desplegables, favoritos consistentes hasta con modo offline y un diseño adaptable a móviles Android.

---

## 2. Features principales

### Filtros y búsqueda
- Filtro por universo (Marvel / DC / Todos)
- Filtro por habilidades
- Ordenamiento A–Z, Z–A y por poder
- Panel de filtros desplegable
- Búsqueda por nombre y alias

### UI / UX Moderna
- Splash introductorio animado
- Theme Switch (modo claro / oscuro)
- Headers con gradientes personalizados
- Animaciones de hover, scroll, fade y modales
- Imágenes de tarjetas ajustadas para mostrar mejor los retratos

### Detalles de personaje
- Alias
- Poderes
- Debilidades
- Primera aparición
- Estadísticas (fuerza, velocidad, inteligencia)
- Representadas mediante barras de progreso

### Favoritos
- Agregar o quitar favoritos desde las tarjetas
- Favoritos persistentes usando Capacitor Storage
- Página dedicada para visualizar personajes marcados

### Funciones nativas
- Compartir personaje (Capacitor Share)
- Almacenamiento local persistente

---

## 3. Arquitectura del proyecto
La app sigue una arquitectura modular organizada en:

src/
├── app/
│ ├── pages/
│ │ ├── heroes/
│ │ ├── villanos/
│ │ ├── detalle/
│ │ ├── favoritos/
│ │ └── tabs/
│ ├── services/
│ │ ├── characters.service.ts
│ │ ├── favorites.service.ts
│ │ └── theme.service.ts
│ └── app.routes.ts
├── assets/
│ └── data/characters.json
├── global.scss
└── index.html (intro animada)


### Patrón general
- **Servicios** → lógica de datos  
- **Páginas** → vistas individuales  
- **JSON local** → base de datos estática  
- **Storage** → persistencia  
- **Capacitor** → funciones nativas  

---

## 4. Requisitos

### Software necesario
- Node.js (v18+)
- Ionic CLI
- Angular CLI
- Android Studio (si se prueba en Android)
- Capacitor 5

### Dependencias principales
- `@ionic/angular`
- `@capacitor/core`
- `@capacitor/android`
- `@capacitor/preferences`
- `@capacitor/share`

---

## 5. Instalación

Clonar el repositorio:

```bash
git clone <URL-del-repositorio>
cd heroes-vs-villanos

## 6. Scripts importantes

- Instalar dependenciaS:
npm install

- Ejecutar en navegador:
ionic serve

- Compliar producción:
ionic build

- Sincornizar con capacitor:
npx cap sync

- Abrir Android Studio:
npx cap open android

## 7. Build para android

- Compilar proyecto:
ionic build
npx cap sync

- Abrir en Android Studio:
npx cap open android
Ejecutar en dispositivo real → botón ▶ Run

- También se puede generar un APK:
cd android
./gradlew assembleDebug

- APK se genera en:
android/app/build/outputs/apk/debug/app-debug.apk

## 8. Cómo probar

1. Abrir la app en el celular (Android real)
2. Verificar:

    Intro animada
    Listas de héroes y villanos
    Búsqueda en tiempo real
    Filtros colapsables
    Cambios de tema
    Favoritos persistentes
    Detalle con estadísticas
    Share nativo
    Navegación por tabs

3. Forzar modo claro/oscuro para validar contraste
4. Probar que los filtros funcionan en conjunto
5. Cerrar y abrir la app para validar Storage

## 9. Decisiones técnicas

✔ Ionic + Angular
Escogido para aprovechar:
    
    Componentes UI listos
    Capacitor para funciones nativas
    Modales, tabs, toolbars y grillas responsive

✔ JSON local como base de datos
Suficiente para un catálogo estático.
Fácil de mantener y extender.

✔ Servicios centralizados

Para mantener:
    
    Código limpio
    Reutilización
    Separación de responsabilidades

✔ Capacitor Preferences
Para persistencia simple y rápida (favoritos y tema).

✔ Animación de intro en index.html
Permite cargar una animación antes de que Angular inicialice, evitando pantalla negra.

✔ Tema claro/oscuro con variables globales
Simplifica el mantenimiento visual y garantiza compatibilidad.

## APK Release + SHA256

**APK:**  
`/android/app/release/app-release.apk`

**SHA256:**  
B03D243C23C845270DD93124C9DFF173046F62B963BA88FF09CA9106709F4ED9

👨‍💻 Autores
Proyecto desarrollado por Jhan Peñaranda y Christian Arboleda, estudiantes de Ingeniería de Sistemas, como parte del curso de Desarrollo de Aplicaciones Móviles