# Skill: Alonso

Descripción
-----------
Este skill adapta el proyecto actual para la marca "Alonso". Incluye una configuración base y un script que aplica los cambios visuales principales (paleta de colores, variables CSS, y textos de marca) sobre el código existente.

Contenido
---------
- `resources/portal-config.json` — configuración de la marca (nombre, colores, tagline y módulos).
- `scripts/apply-brand.js` — script Node que aplica la configuración al repositorio (modifica `tailwind.config.js`, `src/style.css`, `src/components/MegaMenu.vue` e `index.html`).

Instrucciones de uso
--------------------
1. Revisa y edita `resources/portal-config.json` para adaptar colores, nombre y mensaje de marca.
2. Desde la raíz del repo ejecuta:

```bash
node .agents/skills/alonso/scripts/apply-brand.js
```

3. Levanta el servidor de desarrollo (`npm run dev`) y abre http://localhost:5173 para verificar la marca.

Notas y limitaciones
---------------------
- El script hace reemplazos puntuales (no refactoriza clases ni renombra tokens globales). Para cambios más profundos (renombrar las utilidades de Tailwind como `text-coffee-*` a otro prefijo) habrá que ejecutar transformaciones adicionales.
- Este skill está pensado como punto de partida: ajusta los nombres, rutas de assets o iconos según tus necesidades.
