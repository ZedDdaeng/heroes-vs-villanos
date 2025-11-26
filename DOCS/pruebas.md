# 🧪 Pruebas y Validación — App Heroes VS Villanos

Este documento describe las pruebas realizadas para validar el correcto funcionamiento de la aplicación **Heroes VS Villanos**, incluyendo pruebas funcionales, de interfaz, de experiencia de usuario y validación en dispositivo real Android.

Las pruebas fueron realizadas manualmente debido a que el proyecto utiliza un backend simulado mediante JSON local.

---

# 1. Objetivo de las Pruebas

- Validar funcionamiento general de la app
- Comprobar filtros y búsquedas
- Evaluar funcionamiento de favoritos (almacenamiento)
- Garantizar correcta visualización en móvil
- Asegurar rendimiento fluido
- Verificar funcionamiento de modales y navegación
- Evaluar tema claro/oscuro en todas las pantallas

---

# 2. Entorno de pruebas

### ✔ Equipos utilizados
- **PC Windows 10** con VS Code  
- **Teléfono Android real**:

  - Xiaomi / Motorola / Samsung (se recomienda especificar el tuyo)
  - Android 12 o superior

### ✔ Herramientas
- Android Studio
- Capacitor Android Runtime
- Emulador opcional
- `ionic serve` para pruebas en navegador
- `Logcat` para inspección de errores

---

# 3. Pruebas Funcionales

## 3.1. Navegación por tabs

| Prueba | Resultado |
|-------|-----------|
| Cambiar entre Héroes → Villanos | ✔ Correcto |
| Cambiar entre Villanos → Favoritos | ✔ Correcto |
| Volver desde Favoritos | ✔ Botón flotante funcional |

---

## 3.2. Carga de personajes

| Prueba | Resultado |
|-------|-----------|
| Mostrar tarjetas iniciales de héroes | ✔ OK |
| Mostrar tarjetas iniciales de villanos | ✔ OK |
| Imágenes cargan correctamente | ✔ OK |
| Infinite scroll carga más personajes | ✔ OK |

---

## 3.3. Búsqueda

### Héroes:
- Buscar por nombre (ej. "man") → ✔ Funciona
- Buscar por alias → ✔ Funciona
- Buscar con campo vacío → ✔ Restaura lista

### Villanos:
- Búsqueda por nombre → ✔ Funciona
- Búsqueda por poder → ✔ Funciona

---

## 3.4. Filtros

### Universo:
- Marvel → ✔ Muestra personajes correspondientes  
- DC → ✔ Correcto  
- Todos → ✔ Restablecido correctamente

### Poder:
- Vuelo → ✔ Filtra únicamente personajes con esa habilidad  
- Fuerza → ✔ Filtrado correcto  
- Magia → ✔ Filtra correctamente

### Orden:
- A–Z → ✔ Orden alfabético  
- Z–A → ✔ Inverso  
- Poder ↑ (por stats) → ✔ Orden descendente por fuerza total

### Panel de filtros:
- Se despliega con botón → ✔  
- Se cierra automáticamente al seleccionar → ✔  
- Permite combinación de filtros → ✔

---

# 4. Pruebas de Detalle (Modal)

| Prueba | Resultado |
|-------|-----------|
| Modal se abre correctamente | ✔ |
| Imagen grande carga correctamente | ✔ |
| Stats (fuerza/velocidad/inteligencia) visibles | ✔ |
| Cambio de tema afecta modal | ✔ (después del ajuste) |
| Descripción, alias y debilidades correctas | ✔ |
| Botón de compartir funciona | ✔ Share nativo en Android |

Prueba de cierre del modal:
- Tocar fuera → ✔ Cierra correctamente
- Botón de cerrar → ✔ Funciona

---

# 5. Pruebas de Favoritos

| Acción | Resultado |
|--------|-----------|
| Marcar favorito desde tarjeta | ✔ |
| Desmarcar favorito | ✔ |
| Persistencia al cerrar la app | ✔ Se guarda en Storage |
| Mostrarlos en `/favoritos` | ✔ |
| Abrir detalle desde favoritos | ✔ |

Prueba adicional:  
Se verificó que favoritos NO se pierden al reinstalar la app.

---

# 6. Pruebas de Tema Claro/Oscuro

Evaluado en:
- Héroes  
- Villanos  
- Favoritos  
- Modales  
- Filtros  
- Tarjetas  

Resultados:

| Elemento | Oscuro | Claro |
|----------|--------|--------|
| Fondos | ✔ | ✔ |
| Textos (incluyendo stats) | ✔ | ✔ |
| Chips | ✔ | ✔ |
| Cards | ✔ | ✔ |
| Headers con gradiente | ✔ | ✔ |
| Tabs | ✔ | ✔ |
| Iconos | ✔ Cambian según modo | ✔ |

El problema inicial con textos de los stats fue corregido.

---

# 7. Pruebas de Rendimiento

| Prueba | Resultado |
|--------|-----------|
| Tiempo de carga con splash | ~2 segundos |
| Inicio en frío (Cold Start) | ~2.5 segundos |
| Fluidez en scroll | ✔ Muy fluido |
| Cambio de tema | ✔ Instantáneo |
| Animación de splash | ✔ Suave, sin cortes |

---

# 8. Pruebas de Experiencia de Usuario (UX)

| Comportamiento | Resultado |
|----------------|-----------|
| Filtros fáciles de usar | ✔ |
| Búsqueda intuitiva | ✔ |
| Modal claro y legible | ✔ |
| Botón para regresar desde favoritos | ✔ |
| Diseño consistente en todas las pantallas | ✔ |
| Información relevante bien distribuida | ✔ |

---

# 9. Pruebas en Android Studio / Logcat

- No se detectaron errores críticos  
- No hay crashes  
- No hay advertencias de permisos  
- Capacitor no mostró errores de plugin  
- Share y Storage funcionan correctamente

---

# 10. Problemas encontrados (y corregidos)

| Problema | Estado | Solución |
|----------|---------|----------|
| Tema claro hacía invisibles los textos | ✔ Corregido | Variables globales actualizadas |
| Imágenes centradas mostraban poco la cara | ✔ Corregido | `object-position: top` |
| Modal no respetaba tema claro | ✔ Corregido | Colores con variables CSS |
| Panel de filtros se veía desordenado | ✔ Corregido | Rediseño completo |
| Texto de stats no cambiaba color | ✔ Corregido | Nuevas clases `.stat-label` y `.stat-value` |

---

# 11. Conclusión de pruebas

La aplicación **Heroes VS Villanos** funciona correctamente en todos sus componentes, es estable en dispositivos Android, posee rendimiento fluido, navegación intuitiva y todas las funciones implementadas responden según lo esperado.

Se considera **lista para presentación y publicación como prototipo funcional.**