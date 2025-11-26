# 📘 Manual de Usuario — App *Heroes VS Villanos*

Este documento explica el uso general de la aplicación Heroes VS Villanos, sus pantallas, navegación y funciones principales. Está escrito en un estilo claro, sencillo y técnico, apto para usuarios finales y evaluadores académicos.

> **Nota:** Este manual puede complementarse con capturas de pantalla del APK final.

---

# 1. Introducción

La aplicación **Heroes VS Villanos** permite explorar personajes de los universos Marvel y DC, revisar sus características, filtrarlos, marcarlos como favoritos, alternar entre tema claro/oscuro y visualizar información detallada mediante modales animados.

La app está diseñada para Android y utiliza componentes nativos mediante Capacitor.

---

# 2. Instalación

### Instalación desde APK (Android)

1. Copie el archivo `app-debug.apk` a su dispositivo Android.  
2. Abra el archivo desde el gestor de archivos.  
3. Acepte la instalación de aplicaciones de origen desconocido (solo la primera vez).  
4. Espere a que la instalación finalice.  
5. Abra la app desde el menú de aplicaciones.

---

# 3. Pantalla de inicio (Splash)

Al abrir la app aparece una **intro animada** con:

- Fondo con degradado azul/rojo diagonal  
- Círculo pulsante  
- Título **“Heroes VS Villanos”**  
- Efecto de fade-out

Esta animación desaparece automáticamente después de unos segundos, mostrando la pantalla principal.

(Colocar aquí captura sugerida)

---

# 4. Navegación principal

La app tiene un menú inferior tipo **tabs**:

- 🦸 Héroes  
- 🦹 Villanos  
- ❤️ Favoritos  

Cada tab dirige a una sección distinta de la app.

(Colocar captura del menú inferior)

---

# 5. Sección: Héroes

En esta sección puede:

- Ver tarjetas de héroes con imágenes  
- Buscar héroes por nombre o alias  
- Abrir el panel de filtros  
- Ordenar alfabéticamente o por poder  
- Marcar héroes como favoritos  
- Ver detalles individuales

(Colocar captura de la pantalla de héroes)

### 5.1 Búsqueda
Use la barra superior para escribir el nombre del personaje.  
Los resultados se muestran en tiempo real.

### 5.2 Filtros avanzados
Presione el botón **“Filtros”** para desplegar:

- Universo (Marvel / DC / Todos)
- Poder (Vuelo, Fuerza, Magia, etc.)
- Orden (A-Z, Z-A, Poder ↑)

Al seleccionar un filtro, el panel se cierra automáticamente.

### 5.3 Favoritos
Presione el icono del corazón en la esquina de cada tarjeta.  
Se guarda en almacenamiento interno del dispositivo.

---

# 6. Sección: Villanos

La pantalla de villanos funciona igual que la de héroes, pero con:

- Encabezado degradado rojo  
- Ícono de villano en el tab  
- Búsqueda y filtros aplicados a personajes tipo *villain*

(Colocar captura)

---

# 7. Sección: Favoritos

Aquí se muestran únicamente los personajes marcados como favoritos.

Funciones:

- Listado filtrado automáticamente  
- Botón flotante para volver a la pantalla principal  
- Posibilidad de abrir el detalle desde esta vista  
- Los favoritos persisten aunque se cierre la app

(Colocar captura)

---

# 8. Pantalla de Detalle del Personaje

Al tocar un personaje, se abre un **modal** con detalles completos:

### Incluye:
- Nombre y alias  
- Universo  
- Imagen superior ampliada  
- Poderes  
- Debilidades  
- Primera aparición  
- Descripción  
- **Barras de estadísticas:**  
  - Fuerza  
  - Velocidad  
  - Inteligencia  
- Botón para compartir personaje (Share nativo)  
- Icono de favorito  

(Colocar captura del modal)

---

# 9. Cambio de tema (Claro / Oscuro)

En la esquina superior derecha encontrará el botón:
- 🌙 → activar modo oscuro  
- ☀️ → activar modo claro  

El tema se guarda automáticamente en el dispositivo.

Efectos del modo oscuro/claro:
- Fondos adaptados  
- Letras ajustadas  
- Tarjetas y modales reasignados  
- Chips y filtros con colores adaptados  

(Colocar captura comparativa)

---

# 10. Scroll infinito (Infinite Scroll)

Las secciones de héroes y villanos muestran los personajes por páginas de 6.  
Al bajar, automáticamente se cargan más personajes hasta finalizar la lista.

(Colocar captura bajando la lista)

---

# 11. Botón de regreso

En la sección de favoritos existe un botón flotante que permite regresar a la pantalla principal (Héroes).

---

# 12. Compartir personaje

En el modal del personaje, presione:

Compartir


Esto abrirá el menú de compartir del dispositivo, permitiendo enviar:

- Imagen  
- Nombre  
- Descripción  

---

# 13. Cierre de la aplicación

Puede cerrar la aplicación desde el menú multitarea del dispositivo Android.  
Todos los cambios se guardan automáticamente.

---

# 14. Problemas comunes

### ❗ No veo el splash animado
Haga un build nuevamente y sincronice Capacitor:
```bash
ionic build
npx cap sync

❗ No se guardan favoritos

Asegure que Capacitor Preferences esté instalado.

❗ No aparece el botón de tema

Verifique que el ThemeService esté declarado como public.

# 15. Conclusión
La aplicación Heroes VS Villanos ofrece una experiencia moderna, rápida y atractiva, con navegación fluida, filtros avanzados, favoritos persistentes y un diseño inspirado en apps profesionales.
Este manual cubre todas las funciones principales para el usuario final.