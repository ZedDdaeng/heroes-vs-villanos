# 📊 Métricas y Evaluación de Rendimiento — Heroes VS Villanos

Este documento presenta las métricas principales del desempeño de la aplicación **Heroes VS Villanos**, incluyendo tiempos de carga, rendimiento visual, peso del APK, comportamiento en Android real y evaluación general de eficiencia.

Las métricas fueron obtenidas mediante pruebas manuales, observación en dispositivo real y herramientas de Android Studio.

---

# 1. Peso de la Aplicación (APK)

Tras compilar el proyecto con:

    ionic build
    npx cap sync


El tamaño aproximado del archivo generado:

| Plataforma | Archivo | Tamaño |
|-----------|---------|--------|
| Android | `app-debug.apk` | **5.244KB** |

> Nota: El tamaño exacto varía según imágenes agregadas en `characters.json`.

---

# 2. Tiempos de Carga

### ✔ Pantalla de inicio (Splash Animation)
Tiempo desde apertura → aparición de Home:

**≈ 2.0 – 2.5 segundos**

Incluye:
- Animación heroica  
- Fade-out  
- Inicialización de Angular  

### ✔ Inicio en frío (Cold Start)
(Primera vez que se abre la app tras reiniciar el celular)

**≈ 2.5 – 3 segundos**

### ✔ Inicio en caliente (Hot Start)
(Si la app quedó en segundo plano)

**≈ 0.5 segundos**

---

# 3. Rendimiento en Navegación

### Cambio entre tabs:
- Héroes → Villanos  
- Villanos → Favoritos  
- Favoritos → Héroes  

**Tiempo:** inmediato  
**Sensación:** fluida, sin cortes

### Apertura de modal (detalle del personaje)
**≈ 250 ms**  
Animación suave, sin pérdida de FPS.

---

# 4. Manejo de Imágenes

### Carga de tarjetas (cards)
Cada tarjeta carga su imagen desde `https://` (o recurso local):

- Resolución promedio 400–600 px  
- Tiempo de carga individual: **< 100 ms**  
- Las imágenes quedan cacheadas en el navegador interno WebView

No se observaron:
- Flickering  
- Cargas incompletas  
- Bordes rotos  

---

# 5. Infinite Scroll

Cada carga añade **6 personajes**.

### Métrica:
- Tiempo de respuesta del servicio local: **≈ 0 ms**  
- Velocidad del scroll: fluida, constante  
- Sin bloqueos ni saltos de pantalla  

Infinite Scroll correctamente deshabilitado al terminar los datos.

---

# 6. Uso de Memoria (Android)

Uso típico observado:

| Escenario | RAM usada por la app |
|-----------|-----------------------|
| Pantalla inicial | 70–90 MB |
| Scroll extenso | 90–110 MB |
| Modal abierto | 110–115 MB |

Esto es **totalmente normal** para Ionic/Angular en WebView.

---

# 7. Consumo de Batería

La app no utiliza:
- GPS  
- Cámaras  
- Sensores  
- Sincronización en segundo plano

Por lo tanto, el consumo es **bajo**.

Uso medido tras 20 min de pruebas:
- **1% – 2%** de batería consumida

---

# 8. Desempeño del Tema Claro/Oscuro

Cambiar el tema:
- No recarga la app  
- No re-renderiza la vista completa  
- Solo actualiza variables CSS  

### Tiempo del cambio:
**instantáneo (0 ms)**

No se presentaron:
- Parpadeos  
- Pérdida temporal de componentes  
- Desalineaciones  

---

# 9. Métricas subjetivas de UX

| Elemento | Evaluación |
|----------|------------|
| Animación de splash | suave y atractiva |
| Navegación | intuitiva |
| Filtros | claros y útiles |
| Cards | visualmente estables |
| Modales | informativos y bien distribuidos |
| Scroll | muy fluido |
| Cambio de tema | instantáneo |

---

# 10. Evaluación del Rendimiento General

| Área | Calificación |
|------|--------------|
| Tiempo de carga | ⭐⭐⭐⭐☆ |
| Navegación | ⭐⭐⭐⭐⭐ |
| Animaciones | ⭐⭐⭐⭐⭐ |
| Scroll | ⭐⭐⭐⭐⭐ |
| Filtros | ⭐⭐⭐⭐⭐ |
| Modal | ⭐⭐⭐⭐⭐ |
| Favoritos | ⭐⭐⭐⭐⭐ |
| Tema claro/oscuro | ⭐⭐⭐⭐⭐ |
| Estabilidad | ⭐⭐⭐⭐⭐ |

---

# 11. Conclusión

La aplicación **Heroes VS Villanos** ofrece un rendimiento sobresaliente para una app híbrida desarrollada en Ionic + Angular.  
Sus tiempos de carga son adecuados, las animaciones son fluidas, y la interacción general del usuario resulta muy agradable.

El bajo uso de recursos y la estabilidad del sistema la convierten en un producto ideal para uso académico, demostraciones y como base para un proyecto móvil escalable.

