# Contexto del proyecto — Hubert Torres Pozo (Portfolio + CV)

Usa este archivo para retomar el trabajo en una nueva sesión de Claude/Cowork.

---

## Qué hay en esta carpeta

Este es el código fuente del portfolio personal de Hubert Torres Pozo, deployado en:
**https://htp-portfolio.netlify.app/**

Es una app React (Create React App) con Tailwind CSS, hosteada en Netlify.

**Estructura:**
```
PersonalPortfolio/
├── src/
│   └── App.js        ← todo el código está aquí (un solo archivo)
├── public/
│   └── screenshot_1.jpg  ← foto de perfil
├── package.json
├── tailwind.config.js
└── netlify.toml
```

---

## Estado actual del proyecto

### Ya aplicado (no repetir):
- Texto humanizado (score de IA bajó de 100/100 → 7/100)
- Título alineado con CV: "Senior Data Engineer | Python & PySpark | Looker Tech Lead"
- Work Experience: bullets reescritos (eliminados "Spearheaded", "Architected", "Expertly", etc.)
- Skills reorganizadas: Python, PySpark, Looker/LookML movidos a columna principal
- "Competitive Advantage" → "What Made It Work" con lenguaje técnico concreto
- Email y teléfono obfuscados: click-to-reveal con char codes invertidos en JS
- Contact section: texto directo en lugar de frase genérica de IA

### Pendiente / posibles mejoras:
- Agregar métricas concretas al bullet de "BI Stack" de inswitch (# de equipos, dashboards)
- `HDInsight` aparece duplicado en Skills ("Other Languages & Tools") — borrar uno
- Las imágenes de arquitectura son placeholders (`placehold.co`) — reemplazar con capturas reales
- Solo hay un proyecto featured (Laundry Metric) — podría añadirse más proyectos

---

## CV mejorado

El CV Word mejorado está en:
`C:\Users\user\AppData\Roaming\Claude\...\outputs\Resume-Hubert-Torres-Pozo-Improved.docx`

> ⚠️ Esa ruta es temporal (sesión de Claude). Si ya no existe, el CV puede regenerarse
> con el script `/tmp/build_cv2.js` que se construyó en sesión anterior.

**Cambios aplicados al CV:**
- Professional Summary reescrita (sin buzzwords)
- Bullets de experiencia alineados con portfolio
- Python (advanced) → Python (expert)
- Frase final en summary: "I've shipped in production across 3 continents."
- Score final: 🟢 7/100 (falso positivo en "advanced joins" de LookML — no tocar)

---

## Herramienta de scoring

Scorer de IA basado en el skill `/humanizer`, reconstruido y guardado permanentemente en:

**Ubicación:** `score.js` (raíz del proyecto — ya no es temporal, persiste entre sesiones)

Para ejecutarlo:
```bash
echo "texto a evaluar" | node score.js
node score.js -f archivo.txt
node score.js -f archivo.txt --json
```

Evalúa patrones de las 5 categorías del skill (Content, Language, Style, Communication,
Filler) más 2 señales estadísticas (type-token ratio, variación de longitud de oración)
y devuelve un score 0–100 con detalle por categoría.

Nota: funciona mejor con texto plano/prosa. Si se le pasa un archivo con código (JSX, HTML),
el TTR puede salir bajo por clases repetidas (falso positivo) — no por el texto en sí.

---

## Cómo deployar cambios al portfolio

1. Editar `src/App.js`
2. Correr `npm run build` en la carpeta del proyecto
3. Subir a Netlify (drag & drop de la carpeta `build/` o push a git si está conectado)

---

## Contacto obfuscado (referencia interna)

El email y teléfono están almacenados como arrays de char codes invertidos en `App.js`:
```js
const _e = [109,111,99,...].reverse();  // email
const _p = [49,53,49,...].reverse();    // phone
```
Se decodifican con `arr.map(c => String.fromCharCode(c)).join('')` solo al hacer clic.
No modificar estos arrays a menos que cambie el email/teléfono.
