# Change Proposal 003: Ironhide (Kingdom Rush / Iron Marines) Art Style Overhaul

## Why
- El usuario solicitó actualizar el arte del juego para que tenga un **estilo visual similar a los juegos de Ironhide Game Studio (*Kingdom Rush*, *Iron Marines*)**.
- Este estilo se caracteriza por:
  1. **Contornos gruesos de tinta oscura (`#1b130e` / `#0f172a`)** que definen con claridad la silueta de cada torre, estructura, unidad y elemento de terreno.
  2. **Sombreado Cel-Shading vibrante y proporciones "chunky" / heroicas**, con colores saturados y cálidos (praderas esmeralda con caminos de tierra y flores/piedras estilo *Kingdom Rush*, riscos esculpidos en escalones y espuma blanca animada en la costa).
  3. **Estructuras y Torres con silueta arquitectónica distintiva en el mapa** (en vez de simples círculos con foto recortada):
     - **Martians (*Iron Marines / Terran*)**: Centro de Mando con cúpula de radar, Barracones blindados con puertas de acero y estandarte, Fábrica con grúa amarilla y chimeneas de fusión, y Búnker artillado con cañón rotativo.
     - **Gonn (*Zerg*)**: Hatchery orgánico sobre biomasa (*creep*) con sacos de incubación, Estanque de generación burbujeante de ácido verde con garras óseas, Cubil de hidraliscos con crestas quitinosas y Colonia de Esporas con tentáculo biocañón.
     - **Qentauri (*Protoss*)**: Nexo dorado con prisma Khaydarin flotante, Acceso (Gateway) con portal de transposición energético, Núcleo cibernético con bobinas de plasma y Cañón de Fotones con esfera antimateria levitante.
  4. **Unidades caricaturescas expresivas** con cascos/visores, armas sobredimensionadas, patas quitinosas o armaduras doradas con ojos brillantes.
  5. **Ilustraciones vectoriales SVG dedicadas por facción y carta (`src/game/kingdomRushArt.ts`)**: Cada una de las 5 cartas cambia su arte automáticamente según la facción seleccionada (*Martians*, *Gonn* o *Qentauri*), con estética de pergamino/marco robusto estilo *Kingdom Rush*.

## What Changes
1. **Generador de Arte Vectorial Estilo Ironhide (`src/game/kingdomRushArt.ts`)**:
   - Provee Data URLs SVG en alta definición con contornos gruesos de tinta y cel-shading para las **3 facciones** (`faction_martians`, `faction_gonn`, `faction_qentauri`) y las **15 variantes raciales de cartas** (las 5 cartas adaptadas visualmente a *Martians*, *Gonn* y *Qentauri*).
2. **Actualización de `resolveCardForFaction` en `src/game/rules.ts`**:
   - Resuelve automáticamente el `artworkUrl` específico de la facción con el nuevo arte estilo *Kingdom Rush / Iron Marines*.
3. **Renderizador de Mapa, Estructuras y Unidades en `src/game/engine.ts`**:
   - **Terreno**: Paleta viva estilo *Kingdom Rush*, bordes de acantilado con volumen cartoon, matices de hierba/piedra y línea costera con espuma definida.
   - **Estructuras**: Dibujo vectorial chunk-isométrico con tinta gruesa diferenciado por `factionId` y `functionalRole` (`role_harvester_camp`, `role_melee_spawner`, `role_ranged_spawner`, `role_defense_turret`, `isCitadel`).
   - **Unidades**: Siluetas estilo *Iron Marines / Kingdom Rush* para **VCE / Zángano / Sonda**, **Marine / Zergling / Zealot** y **Goliat / Hidralisco / Dragón**.

## Impact
- **Specs & Docs**: `openspec/changes/003-kingdom-rush-art-style/proposal.md`
- **Código**: `src/game/kingdomRushArt.ts`, `src/game/rules.ts`, `src/game/engine.ts`, `src/components/GameHud.tsx`, `src/components/TitleScreen.tsx`, `src/components/StatusModal.tsx`
