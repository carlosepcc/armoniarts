# Change Proposal 002: Classic StarCraft Units & Structures in 5-Card Domination Wars Format

## Why
- Necesitamos reemplazar los nombres y unidades placeholder actuales por las **estructuras y unidades básicas de las tres razas de StarCraft** (Terran / *Martians*, Zerg / *Gonn*, Protoss / *Qentauri*), manteniendo una referencia viva `.md` en el repositorio.
- Para conservar el ritmo rápido y móvil estilo *Domination Wars*, el jugador no gestiona colas de producción manuales ni árboles de requisitos: **cada estructura cuesta recursos únicamente al construirse y produce de forma autónoma un solo tipo de unidad**.
- El mazo activo de cada raza debe simplificarse a **5 cartas fundamentales**:
  1. **1 estructura de producción de recolectores** (`VCE`, `Zángano`, `Sonda`).
  2. **2 estructuras de producción de unidades de combate** (`Barracones -> Marine` y `Fábrica -> Goliat`; `Estanque de generación -> Zergling` y `Cubil de hidraliscos -> Hidralisco`; `Acceso -> Zealot` y `Núcleo cibernético -> Dragón`).
  3. **1 estructura tipo torre defensiva de objetivo único** con ataque tanto a **tierra como a aire** (`Búnker`, `Colonia de Esporas`, `Cañón de Fotones`).
  4. **1 tarjeta de poder de un solo uso de daño en área** (`Cañón Yamato`, `Plaga de Esporas`, `Tormenta Psiónica`).

## What Changes
1. **Referencia Viva de StarCraft (`openspec/references/starcraft-units-and-structures.md`)**:
   - Almacena la lista completa de edificios de generación, apoyo y unidades de Terran, Zerg y Protoss de *StarCraft / Brood War*, indicando cómo se proyectan al formato móvil *Domination Wars*.
2. **Catálogo Simplificado de 5 Cartas (`CARDS_CATALOG` y `FACTIONS`)**:
   - Se ajusta `CARDS_CATALOG` a las 5 cartas esenciales por facción (4 cartas en mano + 1 carta en el slot *Siguiente*).
   - `resolveCardForFaction` aplica los nombres clásicos de *StarCraft* para estructuras y unidades por raza y permite overrides por facción (p. ej. el **Marine** de *Martians* dispara a distancia con rifle Gauss mientras **Zergling** y **Zealot** combaten cuerpo a cuerpo, y **Goliat**, **Hidralisco** y **Dragón** operan como segunda estructura de combate).
3. **Torre Defensiva de Objetivo Único (Tierra + Aire)**:
   - Las estructuras defensivas (`isDefenseTower: true`) declaran `targetDomains: ['ground', 'water', 'air']` y disparan proyectiles de objetivo único (`splashRadius: 0`), pudiendo atacar tanto unidades terrestres como aéreas.
4. **Actualización de UI y Pruebas**:
   - El mazo inicial en `App.tsx`, la IA rival en `engine.ts` y la cuadrícula del Santuario en `StatusModal.tsx` se sincronizan con el mazo de 5 cartas.
   - Se añaden pruebas unitarias en `src/game/rules.test.ts` validando el catálogo de 5 cartas, el mapeo de unidades de StarCraft por raza y el alcance tierra/aire de objetivo único de las torres defensivas.

## Impact
- **Specs afectadas**:
  - `openspec/specs/factions-and-attributes/spec.md`
  - `openspec/specs/tilemap-and-structures/spec.md`
  - `openspec/project.md`
- **Código afectado**:
  - `src/game/types.ts`
  - `src/game/rules.ts`
  - `src/game/engine.ts`
  - `src/App.tsx`
  - `src/components/StatusModal.tsx`
  - `src/game/rules.test.ts`
