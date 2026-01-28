# 💜 Los Pendientes de Caro

Una aplicación web personalizada para organizar tareas con amor ✨

Creada por Nico para Caro 💕

---

## 📋 ¿Qué incluye?

✅ Organización por categorías (Escuela con materias específicas, Hogar, Personal)  
✅ Fechas límite con contador de días restantes  
✅ Opción "Para hoy" para priorizar tareas  
✅ Notas adicionales en cada tarea  
✅ Mensajes motivacionales al completar tareas  
✅ Galería de fotos personalizable  
✅ Datos guardados de forma segura en el servidor  
✅ Diseño hermoso con colores cálidos (beige, café, morado, rosa)  
✅ Optimizado para iPhone  

---

## 🚀 Instalación Rápida

### Paso 1: Subir archivos al servidor

1. **Conecta a tu servidor CasaOS** por SSH o usando el explorador de archivos
2. **Crea una carpeta** en tu ubicación preferida, por ejemplo:
   ```bash
   mkdir /home/usuario/pendientes-caro
   cd /home/usuario/pendientes-caro
   ```
3. **Sube todos los archivos** de este proyecto a esa carpeta

### Paso 2: Instalar

En la terminal de tu servidor, ejecuta:

```bash
./install.sh
```

Este script automáticamente:
- ✅ Verifica si tienes Node.js instalado (si no, lo instala)
- ✅ Instala todas las dependencias necesarias
- ✅ Prepara todo para funcionar

**Tiempo estimado:** 2-5 minutos

### Paso 3: Iniciar el servidor

```bash
./start.sh
```

O también puedes usar:

```bash
npm start
```

---

## 📱 ¿Cómo acceder desde el iPhone de Caro?

### Opción 1: Acceso desde la red local (Recomendada)

1. **Averigua la IP de tu servidor:**
   ```bash
   hostname -I
   ```
   Por ejemplo: `192.168.1.100`

2. **Desde el iPhone de Caro**, abre Safari y ve a:
   ```
   http://192.168.1.100:3000
   ```
   (Cambia la IP por la de tu servidor)

3. **Crear acceso directo:**
   - Toca el botón de compartir (↑)
   - Selecciona "Agregar a pantalla de inicio"
   - ¡Listo! Ahora tiene un ícono como cualquier app

### Opción 2: Acceso desde cualquier lugar (Avanzado)

Si quieres que Caro pueda acceder desde fuera de casa:

1. **Configura port forwarding en tu router** (puerto 3000)
2. **Usa un servicio de DNS dinámico** (como DuckDNS, No-IP, etc.)
3. **Considera usar un certificado SSL** para HTTPS

*Nota: Esto requiere conocimientos más técnicos. Si necesitas ayuda, pregúntame.*

---

## 🔐 Credenciales por defecto

- **Usuario:** caro
- **Contraseña:** caro2025

**Importante:** Puedes cambiar la contraseña editando el archivo `server.js` (línea 34)

---

## 🛠️ Comandos útiles

### Iniciar el servidor
```bash
npm start
```

### Detener el servidor
Presiona `Ctrl + C` en la terminal

### Ver los logs en tiempo real
Los verás automáticamente en la terminal donde iniciaste el servidor

### Backup de la base de datos
La base de datos está en el archivo `pendientes.db`. Para hacer un respaldo:
```bash
cp pendientes.db pendientes_backup_$(date +%Y%m%d).db
```

### Reinstalar dependencias
Si algo sale mal:
```bash
rm -rf node_modules
npm install
```

---

## 📂 Estructura del proyecto

```
pendientes-caro-server/
├── server.js           # Servidor backend
├── package.json        # Dependencias
├── pendientes.db       # Base de datos (se crea automáticamente)
├── public/
│   └── index.html     # Frontend (la aplicación visual)
├── install.sh         # Script de instalación
├── start.sh           # Script para iniciar
└── README.md          # Este archivo
```

---

## 🎨 Personalización

### Cambiar la contraseña

Edita `server.js`, línea 34:
```javascript
const passwordHash = bcrypt.hashSync('TU_NUEVA_CONTRASEÑA', 10);
```

Luego reinicia el servidor.

### Cambiar el puerto

Edita `server.js`, línea 8:
```javascript
const PORT = process.env.PORT || 3000; // Cambia 3000 por el puerto que quieras
```

### Agregar fotos a la galería

Edita `public/index.html` y busca la sección "Gallery" (línea ~1100). 

Reemplaza los placeholders con:
```html
<div class="gallery-item">
    <img src="/ruta/a/tu/foto.jpg" alt="Descripción">
</div>
```

---

## ❓ Solución de problemas

### El servidor no inicia

1. **Verifica que Node.js esté instalado:**
   ```bash
   node -v
   ```
   Debería mostrar algo como `v18.x.x`

2. **Reinstala las dependencias:**
   ```bash
   npm install
   ```

### No puedo acceder desde el iPhone

1. **Verifica que el servidor esté corriendo** (deberías ver el mensaje "Servidor corriendo en...")

2. **Verifica que estés en la misma red WiFi**

3. **Verifica la IP del servidor:**
   ```bash
   hostname -I
   ```

4. **Intenta ping desde tu iPhone** (usando una app de red)

### "Error: EADDRINUSE"

El puerto 3000 ya está en uso. Opciones:
- Detén el otro servicio que usa el puerto 3000
- Cambia el puerto en `server.js` (por ejemplo, a 3001 o 8080)

---

## 🔄 Actualizar la aplicación

Si haces cambios en el código:

1. Detén el servidor (`Ctrl + C`)
2. Guarda tus cambios
3. Inicia el servidor nuevamente (`npm start`)

---

## 📊 Características técnicas

- **Backend:** Node.js + Express
- **Base de datos:** SQLite (archivo local, muy ligero)
- **Autenticación:** bcrypt para contraseñas seguras
- **Frontend:** HTML5 + CSS3 + JavaScript vanilla (sin frameworks pesados)
- **Peso total:** < 10 MB
- **Consumo de recursos:** Mínimo (~50-100 MB RAM)

---

## 💝 Notas especiales

Esta aplicación fue creada con muchísimo amor para ayudar a Caro a organizar sus pendientes y reducir su estrés. 

### Materias de TecMilenio incluidas:
- 🔤 Inglés
- 💎 Habilidades y valores
- 🔢 Matemáticas
- ⚡ Materia y energía
- 🧬 Life science
- 🗿 Antropología humana
- 📖 Expresión Literaria

### Mensajes motivacionales:
Cada vez que Caro complete una tarea, verá mensajes como:
- "Nico tqm ✨"
- "Una tarea menos 💜"
- "¡Eres increíble! ✨"
- Y más...

---

## 📞 Soporte

Si tienes problemas o preguntas:
1. Lee esta documentación completa
2. Verifica los logs del servidor
3. Revisa la sección de "Solución de problemas"

---

## 📝 Cambios futuros

Ideas para mejorar la app:
- [ ] Notificaciones push cuando se acerque una fecha límite
- [ ] Modo oscuro
- [ ] Estadísticas de productividad
- [ ] Sincronización con Google Calendar
- [ ] Widget para iPhone
- [ ] Compartir tareas entre usuarios

---

## ❤️ Con amor

Hecho por Nico para Caro  
Enero 2026

**Versión:** 2.0.0 Server Edition  
**Licencia:** MIT (uso personal)

✨ Los pendientes de Caro ✨
