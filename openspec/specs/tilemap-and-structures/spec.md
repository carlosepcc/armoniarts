# Specification: Tilemap 24×32, Ordered Traversal Domains & Polyomino Structures

## Overview
Define las reglas espaciales del campo de batalla en rejilla (`24×32`), la lista ordenada de dominios transitables (`traversableDomains`) con pesos para el pathfinding, las formas poliminó para estructuras, el ciclo de vida de producción autónoma (una unidad por estructura) y el comportamiento de las torres defensivas de objetivo único (tierra y aire).

## Requirements

### Requirement: Grid Dimensions & Ordered Traversal Domains
El mapa principal DEBE representarse como una rejilla discreta de `24` columnas por `32` filas donde cada casilla declara su `TerrainType`, su dominio físico (`domain: 'ground' | 'water' | 'cliff'`) y su bandera `buildable`.
Cada unidad DEBE declarar `traversableDomains: TraversalDomain[]` como una lista ordenada de **más preferido a menos preferido** (por ejemplo, `['ground']` para terrestre pura, `['ground', 'water']` para una unidad que prefiere tierra pero puede cruzar agua, o `['air']` para unidades aéreas).

#### Scenario: Unidades sólo caminan por sus dominios declarados y prefieren los primeros de la lista
- **GIVEN** una unidad con `traversableDomains: ['ground', 'water']`
- **WHEN** `getTileTraversalCost` y `findWalkablePathOnGrid` evalúan casillas
- **THEN** las casillas con `domain: 'cliff'` son intransitables (`null`), las casillas `'ground'` tienen peso base `1.0` (índice 0) y las casillas `'water'` tienen un peso mayor (`2.25`, índice 1), haciendo que el pathfinding A* elija tierra siempre que sea razonable y sólo cruce agua cuando sea necesario o mucho más directo.

### Requirement: Polyomino Structure Footprints & 1x1 Resources
Las estructuras DEBEN definir su ocupación en la rejilla mediante una lista de offsets relativos `TileOffset[]` (`dc`, `dr`), soportando tamaños `1×1`, `2×1`, `2×2` y formas arbitrarias tipo Tetris (`L`, `T`, `Z`). Los nodos de recursos DEBEN ocupar exactamente `1×1` casilla.

#### Scenario: Validación de colocación de estructura sin radio de territorio
- **GIVEN** una carta de estructura con huella `TileOffset[]` y una casilla ancla `(col, row)` en cualquier parte del mapa
- **WHEN** se evalúa `canPlaceStructureOnGrid`
- **THEN** la colocación es válida si y sólo si todas las casillas del poliminó están dentro de `24×32`, tienen `buildable === true`, no están ocupadas por otra estructura ni por un recurso `1×1`, y cumplen el filtro de terreno de la facción (`canFactionBuildOnTile`), sin exigir cercanía a otras estructuras aliadas.

### Requirement: Autonomous Single-Unit Structure Production & Lifecycle
Cada estructura productora DEBE producir de manera autónoma un solo tipo de unidad (`unitArchetype`), sin requerir selección manual ni pago adicional por unidad. Las estructuras productoras o defensivas NO DEBEN generar unidades ni atacar inmediatamente al colocarse en el mapa.

#### Scenario: Construcción seguida de cooldown inicial antes de la primera unidad
- **GIVEN** una estructura recién colocada con `buildDurationSec > 0`, `initialSpawnCooldownSec > 0` y `spawnIntervalSec > 0`
- **WHEN** transcurre el tiempo de simulación
- **THEN** durante los primeros `buildDurationSec` segundos su estado es `constructing` y no avanza la producción de unidades ni dispara; al alcanzar `buildDurationSec`, pasa a estado `active` con `0` unidades generadas y debe esperar `initialSpawnCooldownSec` segundos adicionales antes de generar su primera unidad; las unidades posteriores se generan cada `spawnIntervalSec` segundos.

### Requirement: Single-Target Ground & Air Defense Towers
Las estructuras de tipo torre defensiva (`role_defense_turret`, `isDefenseTower: true`) DEBEN atacar a un **único objetivo** por disparo (`splashRadius === 0`) y DEBEN poder seleccionar como objetivo tanto unidades de **tierra** (`ground` / `water`) como de **aire** (`air`).

#### Scenario: Selección de objetivos terrestres y aéreos sin daño en área
- **GIVEN** una torre defensiva activa con `targetDomains: ['ground', 'water', 'air']`
- **WHEN** una unidad enemiga terrestre (`['ground']`) o aérea (`['air']`) entra en su rango de ataque
- **THEN** `canTowerTargetUnit` devuelve `true` para ambos dominios y la torre dispara un proyectil de objetivo único (`splashRadius: 0`) que impacta exclusivamente a la unidad seleccionada.
