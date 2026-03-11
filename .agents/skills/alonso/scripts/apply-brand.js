#!/usr/bin/env node
/**
 * apply-brand.js (ESM)
 * Aplica la configuración de .agents/skills/alonso/resources/portal-config.json
 * al proyecto actual (tailwind, variables CSS, MegaMenu y index.html).
 *
 * Uso: node .agents/skills/alonso/scripts/apply-brand.js
 */

import fs from 'fs/promises'
import { existsSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

async function readJSON(p) {
  try {
    const raw = await fs.readFile(p, 'utf8')
    return JSON.parse(raw)
  } catch (e) {
    console.error(`❌ Error leyendo configuración en ${p}: ${e.message}`)
    process.exit(1)
  }
}

async function replaceInFile(p, replacements) {
  try {
    let content = await fs.readFile(p, 'utf8')
    let hasChanges = false

    for (const [regex, repl] of replacements) {
      if (regex.test(content)) {
        content = content.replace(regex, repl)
        hasChanges = true
      } else {
        console.warn(`⚠️  No se encontró coincidencia para: ${regex} en ${path.basename(p)}`)
      }
    }

    if (hasChanges) {
      await fs.writeFile(p, content, 'utf8')
      console.log(`✔ ${path.basename(p)} actualizado`)
    } else {
      console.log(`- ${path.basename(p)} sin cambios (ya actualizado o no coincide)`)
    }
  } catch (e) {
    if (e.code === 'ENOENT') {
      console.warn(`! Archivo no encontrado: ${p}`)
    } else {
      console.error(`❌ Error procesando ${p}:`, e)
    }
  }
}

async function main() {
  const repoRoot = path.resolve(__dirname, '../../../../')
  const cfgPath = path.join(__dirname, '..', 'resources', 'portal-config.json')

  if (!existsSync(cfgPath)) {
    console.error(`❌ No se encontró el archivo de configuración: ${cfgPath}`)
    console.error('Asegúrate de que el archivo exista antes de ejecutar el script.')
    process.exit(1)
  }

  const cfg = await readJSON(cfgPath)

  // 1) tailwind.config.js — actualizar colores bajo coffee
  const tailwindPath = path.join(repoRoot, 'tailwind.config.js')
  const tailwindRepls = [
    [/deep:\s*['"`]#[0-9A-Fa-f]{3,6}['"`]/g, `deep: '${cfg.colors.deep}'`],
    [/sand:\s*['"`]#[0-9A-Fa-f]{3,6}['"`]/g, `sand: '${cfg.colors.sand}'`],
    [/green:\s*['"`]#[0-9A-Fa-f]{3,6}['"`]/g, `green: '${cfg.colors.green}'`],
    [/gold:\s*['"`]#[0-9A-Fa-f]{3,6}['"`]/g, `gold: '${cfg.colors.gold}'`],
  ]
  await replaceInFile(tailwindPath, tailwindRepls)

  // 2) src/style.css — actualizar variables @theme
  const stylePath = path.join(repoRoot, 'src', 'style.css')
  const styleRepls = [
    [/--color-coffee-deep:\s*#[0-9A-Fa-f]{3,6};/g, `--color-coffee-deep: ${cfg.colors.deep};`],
    [/--color-coffee-sand:\s*#[0-9A-Fa-f]{3,6};/g, `--color-coffee-sand: ${cfg.colors.sand};`],
    [/--color-coffee-green:\s*#[0-9A-Fa-f]{3,6};/g, `--color-coffee-green: ${cfg.colors.green};`],
    [/--color-coffee-gold:\s*#[0-9A-Fa-f]{3,6};/g, `--color-coffee-gold: ${cfg.colors.gold};`],
  ]
  await replaceInFile(stylePath, styleRepls)

  // 3) src/components/MegaMenu.vue — actualizar nombre y tagline
  const megaPath = path.join(repoRoot, 'src', 'components', 'MegaMenu.vue')
  const megaRepls = [
    [/>(V[IÍ]NCULO)<\/span>/g, `>${cfg.displayName.toUpperCase()}<\/span>`],
    [/(Café de Origen|Portal de Asesor)/g, cfg.tagline || cfg.name], // Actualizado para coincidir con el código actual
  ]
  await replaceInFile(megaPath, megaRepls)

  // 4) index.html title
  const indexPath = path.join(repoRoot, 'index.html')
  await replaceInFile(indexPath, [[/<title>.*<\/title>/g, `<title>${cfg.displayName} Portal</title>`]])

  console.log('\nListo — la marca "' + cfg.displayName + '" se aplicó parcialmente.')
  console.log('Ejecuta `npm run dev` y revisa los cambios visuales en http://localhost:5173')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
