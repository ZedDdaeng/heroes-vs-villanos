# Arquitectura de la App — Heroes VS Villanos

Este documento describe la arquitectura general de la aplicación **Heroes VS Villanos**, incluyendo su estructura por capas, responsabilidades, flujo de datos y componentes principales. Se describe en un estilo combinado (técnico + explicativo) para fácil comprensión.

---

# 1. Arquitectura General

La aplicación sigue una **arquitectura modular basada en componentes y servicios**, típica de aplicaciones **Ionic + Angular**.  
Se divide principalmente en tres capas:

1. **Capa de Presentación (UI / Pages)**
2. **Capa de Lógica y Servicios (Services)**
3. **Capa de Datos (JSON Local + Storage)**

---

# 2. Diagrama (simple y conceptual)

      ┌─────────────────────────────────────────┐
      │                UI / Pages                │
      │  (heroes, villanos, detalle, favoritos)  │
      └───────────────▲───────────────▲─────────┘
                      │               │
                      │               │
           ┌──────────┴───────┐ ┌─────┴──────────┐
           │ CharactersService │ │ FavoritesService│
           └──────────▲────────┘ └────────▲────────┘
                      │                   │
                      │                   │
           ┌──────────┴──────────┐ ┌──────┴──────────┐
           │   characters.json    │ │ Capacitor Storage│
           └──────────────────────┘ └─────────────────┘


---

# 3. Capas y responsabilidades

## 3.1. Capa de Presentación — *Pages*

Ubicadas en:

src/app/pages/

Incluye:

- **heroes/** → listado, filtros, favoritos, búsqueda  
- **villanos/** → igual que héroes  
- **detalle/** → modal con información completa  
- **favoritos/** → personajes guardados  
- **tabs/** → navegación inferior  

### Responsabilidades:
- Presentar información al usuario  
- Ejecutar acciones (filtros, compartir, favoritos)  
- Recibir datos de los servicios  
- Activar modales  
- Controlar el estado del modo claro/oscuro  

---

## 3.2. Capa de Lógica — *Services*

Ubicada en:

src/app/services/


### **CharactersService**
Responsable de:
- Obtener listado completo desde `characters.json`
- Filtrar por universo, alias, poderes
- Paginar héroes y villanos
- Obtener personajes por ID
- Preparar datos para las páginas

### **FavoritesService**
Responsable de:
- Guardar favoritos con Capacitor Preferences
- Recuperar favoritos
- Alternar estado de favorito
- Mantener mapa de favoritos en memoria

### **ThemeService**
Responsable de:
- Cambiar tema claro/oscuro
- Guardar tema seleccionado en almacenamiento
- Aplicar clases a `<html>` (light/dark)

### **Share**
Integración nativa de Capacitor:
- Compartir información del personaje  
  (texto + imagen)

---

## 3.3. Capa de Datos — *JSON + Storage*

### `characters.json`
Contiene toda la base de datos mock:

- id  
- name  
- type  
- universe  
- alias  
- description  
- powers  
- weaknesses  
- stats (strength, speed, intelligence)  
- firstAppearance  

### Capacitor Storage
Usado para guardar:
- Favoritos  
- Tema claro/oscuro  

---

# 4. Flujo de datos

## 4.1. Desde el JSON a la UI

1. Página solicita datos → `CharactersService.getHeroes()`  
2. Servicio lee JSON local (assets/data/characters.json)  
3. Filtra, ordena o pagina según corresponda  
4. Devuelve Observable → UI se suscribe  
5. La página renderiza tarjetas  

---

## 4.2. Manejo de favoritos

1. Usuario marca personaje como favorito  
2. Página llama a `FavoritesService.toggleFavorite(id)`  
3. Se guarda el ID en Capacitor Preferences  
4. La UI actualiza el icono del corazón  

---

## 4.3. Manejo de tema claro/oscuro

1. Usuario toca el icono 🌙/☀️  
2. `ThemeService.toggleTheme()` cambia la clase `<html>`  
3. Variables globales cambian colores  
4. Todas las páginas se actualizan automáticamente  

---

# 5. Componentes clave

## 5.1. Splash intro épica
Definido en:

index.html + global.scss

Antes de iniciar Angular, muestra:
- Animación de logo  
- Fondo dividido azul-rojo  
- Título  
- Fade-in/fade-out  

---

## 5.2. Filtros colapsables
Construidos con:
- ion-chip  
- panel expandible  
- filtro universal  
- cierre automático al seleccionar  

---

# 6. Justificación técnica

- **Ionic + Angular**: estructura modular, soporte móvil nativo, UI lista.
- **JSON mock**: ligero, suficiente para catálogo de personajes.
- **Capacitor**: acceso a funciones nativas sin plugins pesados.
- **Servicios**: separan lógica de la UI, mejor mantenimiento.
- **Variables CSS globales**: permiten tema dinámico.
- **Modales**: presentación limpia de personajes.

---

# 7. Conclusión

La arquitectura de **Heroes VS Villanos** permite:
- Escalabilidad  
- Reutilización  
- Mantenimiento sencillo  
- Estabilidad  
- Integración con funciones nativas  

Es una estructura profesional, adecuada para apps híbridas modernas desarrolladas para Android usando Ionic + Angular.