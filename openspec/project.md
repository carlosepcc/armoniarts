# Project Context: Armonia — Tactical Tilemap RTS

## Purpose
**Armonia** es un juego de estrategia en tiempo real (RTS) táctico para partidas rápidas en móvil con inspiración directa en *Domination Wars* y *StarCraft*. Combina el despliegue ágil de estructuras autónomas y poderes por cartas con una base sistémica de terrenos por casillas (tilemap `24×32`), huellas de estructuras poliminó (tipo Tetris), tiempos reales de construcción y enfriamiento inicial, y físicas derivadas exclusivamente de 4 atributos fundamentales.

## Tech Stack
- **Frontend & UI Shell**: React 19, TypeScript, Tailwind CSS v4, Lucide Icons.
- **Simulation & Rendering**: HTML5 Canvas 2D a 60fps con delta-time acotado (`Math.min(dt, 0.1)`), cámara con zoom/paneo táctil, screen-shake, hitstop y pool preasignado de partículas (0-GC en bucle caliente).
- **Audio**: Sintetizador procedural Web Audio API (`src/game/audio.ts`).
- **Testing & Specs**: Pruebas unitarias nativas con `node:test` (`src/game/rules.test.ts`) y especificaciones vivas en `openspec/` (incluyendo la referencia viva de unidades y estructuras de StarCraft en `openspec/references/starcraft-units-and-structures.md`).

## Core Architectural Principles

### 1. Derivación Pura por 4 Atributos Fundamentales
Ninguna unidad ni raza almacena velocidades fijas de desplazamiento, recolección o ataque. Todo cálculo dinámico emerge en tiempo de ejecución de:
- `strength` (**Fuerza**): Poder físico de impacto, perforación de materiales duros y capacidad de carga.
- `agility` (**Agilidad**): Cadencia de acción, velocidad de locomoción e impulso.
- `mass` (**Masa / Peso**): Inercia estructural, puntos de vida máximos, resistencia a empuje y penalización gravitatoria al moverse.
- `intelligence` (**Inteligencia**): Afinidad psiónica/arcana para extraer materiales complejos, alcance y eficiencia táctica.

### 2. Rejilla Táctica (Tilemap `24×32`) y Terrenos
- El campo de batalla es una matriz discreta de **24 columnas × 32 filas**.
- Cada casilla posee un `TerrainType` explícito (`void_water`, `cliff_rock`, `ground_plain`, `mineral_ground`) y un dominio físico (`ground`, `water`, `cliff`) que determinan su transitabilidad y si es construible (`buildable`).
- Las unidades declaran `traversableDomains: TraversalDomain[]` en orden de preferencia (soportando `'ground'`, `'water'`, `'cliff'` y `'air'`).

### 3. Huellas Poliminó (Tetris) y Nodos 1×1
- Cada estructura define su forma espacial como una lista de desplazamientos de casilla `TileOffset[]` respecto a su casilla ancla `(col, row)`.
- Los nodos de recursos ocupan exactamente `1×1` casilla (`[{ dc: 0, dr: 0 }]`).

### 4. Producción Autónoma Estilo Domination Wars y Ciclo de Vida
- Atendiendo al formato rápido y móvil estilo *Domination Wars*, el jugador no gestiona colas manuales ni elige cuántas unidades producir o cuándo: **sólo cuesta recursos construir la estructura, y cada estructura productora genera autónomamente un único tipo de unidad**.
- Ninguna estructura produce unidades ni ataca al instante de colocarse:
  1. **Fase de Construcción (`buildDurationSec`)**: La estructura se materializa progresivamente en el mapa.
  2. **Cooldown Inicial (`initialSpawnCooldownSec`)**: Una vez completada la construcción, la estructura espera su cooldown inicial antes de generar su primera unidad.
  3. **Intervalo Regular (`spawnIntervalSec`)**: Tiempo entre unidades subsecuentes después de la primera.

### 5. Razas y Mazo Base de 5 Cartas (`Gonn`, `Martians`, `Qentauri`)
- **Capa 1 (Rol Funcional / Arquetipo)**: Define las **5 cartas esenciales** del mazo (4 en mano + 1 siguiente):
  1. **1 Estructura de producción de recolectores** (`role_harvester_camp`).
  2. **2 Estructuras de producción de unidades de combate** (`role_melee_spawner` y `role_ranged_spawner`).
  3. **1 Estructura tipo torre defensiva de objetivo único (ataque tierra y aire)** (`role_defense_turret`).
  4. **1 Tarjeta de poder de un solo uso de daño en área** (`role_orbital_strike`).
- **Capa 2 (Identidad y Catálogo Racial de StarCraft)**:
  - **Gonn** (*Zerg*): **Hatchery** (`Zángano`), **Estanque de generación** (`Zergling`), **Cubil de hidraliscos** (`Hidralisco`), **Colonia de Esporas** (Torre tierra/aire), **Plaga de Esporas** (Poder AoE).
  - **Martians** (*Terran*): **Centro de Mando** (`VCE`), **Barracones** (`Marine`), **Fábrica** (`Goliat`), **Búnker** (Torre tierra/aire), **Cañón Yamato** (Poder AoE).
  - **Qentauri** (*Protoss*): **Nexo** (`Sonda`), **Acceso** (`Zealot`), **Núcleo cibernético** (`Dragón`), **Cañón de Fotones** (Torre tierra/aire), **Tormenta Psiónica** (Poder AoE).
