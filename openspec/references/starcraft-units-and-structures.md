# Referencia Viva: Estructuras y Unidades de StarCraft (Clásico y Brood War)

> **Propósito de este documento**: Esta es una referencia viva (`.md`) dentro del repositorio con el catálogo de estructuras de generación, edificios de apoyo y unidades de las tres razas de *StarCraft* (Clásico y *Brood War*).
>
> **Nota de Diseño (Adaptación Domination Wars)**:
> De esta lista tomamos los **nombres y el diseño general** de estructuras y unidades por raza (más adelante podremos renombrarlos de cara al usuario final para respetar derechos de autor). Sin embargo, **no replicamos las mecánicas clásicas de colas manuales ni árboles tecnológicos complejos** porque no funcionan en el formato rápido y móvil estilo *Domination Wars*.
> En **Armonia**:
> - El jugador sólo invierte recursos al **colocar la estructura** en el mapa.
> - **Cada estructura productora genera de manera autónoma un único tipo de unidad** (sin elegir qué producir, cuántas ni cuándo).
> - El mazo activo de cada raza consta de **5 cartas**:
>   1. **1 estructura de producción de unidades de recolección de recursos**.
>   2. **2 estructuras de producción de unidades de combate**.
>   3. **1 estructura tipo torre defensiva de objetivo único** (ataque tanto a tierra como a aire).
>   4. **1 tarjeta de poder de un solo uso de daño en área**.

---

## 1. Raza Terran (Facción en Armonia: *Dominio Martians*)

### Estructuras de Generación y Edificios de Apoyo
- **Centro de Mando (Command Center)**: Edificio principal. Produce obreros (**VCE / SCV**). Se puede mejorar a Estación de ComSat o Silo nuclear (vía anexos).
- **Barracones (Barracks)**: Entrena infantería básica y avanzada.
- **Fábrica (Factory)**: Produce unidades mecánicas terrestres. Requiere Taller de máquinas (*Machine Shop*) como anexo para ciertas unidades y mejoras.
- **Puerto Estelar (Starport)**: Construye naves y unidades aéreas. Requiere la Torre de control (*Control Tower*) para desbloquear unidades avanzadas y habilidades como el camuflaje.
- **Academia (Academy)**: No produce unidades directamente, pero permite entrenar a los Médicos (*Medics*) y desarrollar mejoras (como estimulantes y rango de visión).
- **Instalación Científica (Science Facility)**: Edificio tecnológico avanzado; permite construir la Nave de ciencia (*Science Vessel*) y desplegar anexos como Operaciones encubiertas (*Covert Ops*, para entrenar Fantasmas y construir el Silo nuclear) o el Laboratorio de física (*Physics Lab*, para el Crucero de batalla y el cañón Yamato).
- **Defensa Estática (Referencia complementaria)**: *Búnker (Bunker)* / *Torreta de Misiles (Missile Turret)*.

### Unidades Terran por Estructura
- **VCE (SCV)** — *(Centro de Mando)* `[ACTIVA EN ARMONIA: Recolector]`
- **Marine** — *(Barracones)* `[ACTIVA EN ARMONIA: Combate 1]`
- **Murciélago de fuego (Firebat)** — *(Barracones, requiere Academia)*
- **Médico (Medic)** — *(Barracones, requiere Academia)*
- **Fantasma (Ghost)** — *(Barracones, requiere Academia + Operaciones encubiertas)*
- **Buitre (Vulture)** — *(Fábrica)*
- **Tanque de asedio (Siege Tank)** — *(Fábrica, requiere Taller de máquinas)*
- **Goliat (Goliath)** — *(Fábrica, requiere Taller de máquinas)* `[ACTIVA EN ARMONIA: Combate 2]`
- **Nave Espectro (Wraith)** — *(Puerto Estelar)*
- **Nave de evacuación (Dropship)** — *(Puerto Estelar)*
- **Nave de ciencia (Science Vessel)** — *(Puerto Estelar, requiere Instalación científica)*
- **Valquiria (Valkyrie)** — *(Puerto Estelar, requiere Torre de control)*
- **Crucero de batalla (Battlecruiser)** — *(Puerto Estelar, requiere Torre de control + Laboratorio de física)*

---

## 2. Raza Zerg (Facción en Armonia: *Enjambre Gonn*)

*(Nota: En el StarCraft clásico, las unidades provienen de Larvas generadas en la estructura principal y dependen de tener construidos los edificios específicos; en Armonia, cada estructura produce autónomamente su unidad correspondiente).*

### Estructuras de Generación y Evolución
- **Hatchery / Guarida (Lair) / Colmena (Hive)**: Estructura principal que genera larvas y se evoluciona a niveles superiores para desbloquear tecnología. Produce **Zánganos (Drones)** y Amos supremos (*Overlords*).
- **Estanque de generación (Spawning Pool)**: Permite crear **Zergling** y desbloquear su velocidad y ataque rápido.
- **Cubil de hidraliscos (Hydralisk Den)**: Permite transformar larvas en **Hidraliscos** y evolucionarlos a Acechadores (*Lurkers*, si se cuenta con la mejora de la Guarida).
- **Espira (Spire) / Espira mayor (Greater Spire)**: Permite crear Mutaliscos y mutarlos a Guardianes o Devoradores.
- **Nido de reina (Queen's Nest)**: Permite entrenar a la Reina (unidad lanzadora de hechizos).
- **Caverna de ultraliscos (Ultralisk Cavern)**: Permite generar Ultraliscos.
- **Túmulo de profanadores (Defiler Mound)**: Permite generar al Profanador (*Defiler*).
- **Canal de Nidus (Nidus Canal)**: Estructura de transporte subterráneo (no genera unidades de combate, pero desplaza al ejército).
- **Defensa Estática (Referencia complementaria)**: *Colonia de Esporas (Spore Colony)* / *Colonia Hundida (Sunken Colony)*.

### Unidades Zerg (desde la Larva / Estructura en Armonia)
- **Zángano (Drone)** — *(Hatchery / Lair / Hive)* `[ACTIVA EN ARMONIA: Recolector]`
- **Amo supremo (Overlord)** — *(Hatchery / Lair / Hive)*
- **Zergling** — *(Hatchery / Lair / Hive, requiere Estanque de generación)* `[ACTIVA EN ARMONIA: Combate 1 — producido en Estanque de generación]`
- **Hidralisco (Hydralisk)** — *(Hatchery / Lair / Hive, requiere Cubil de hidraliscos)* `[ACTIVA EN ARMONIA: Combate 2 — producido en Cubil de hidraliscos]`
- **Acechador (Lurker)** — *(Evoluciona del Hidralisco, requiere Cubil de hidraliscos + Guarida)*
- **Mutalisco (Mutalisk)** — *(Hatchery / Lair / Hive, requiere Espira)*
- **Guardián (Guardian)** — *(Evoluciona del Mutalisco, requiere Espira mayor)*
- **Devorador (Devourer)** — *(Evoluciona del Mutalisco, requiere Espira mayor)*
- **Reina (Queen)** — *(Requiere Nido de reina)*
- **Ultralisco (Ultralisk)** — *(Hatchery / Lair / Hive, requiere Caverna de ultraliscos)*
- **Profanador (Defiler)** — *(Hatchery / Lair / Hive, requiere Túmulo de profanadores)*
- **Terran infestado (Infested Terran)** — *(Se obtiene infestando un Centro de Comando Terran dañado con una Reina)*

---

## 3. Raza Protoss (Facción en Armonia: *Cónclave Qentauri*)

### Estructuras de Generación y Edificios de Apoyo
- **Nexo (Nexus)**: Estructura principal. Produce **Sondas (Probes)**.
- **Acceso (Gateway)**: Entrena a las unidades terrestres básicas y templarios.
- **Núcleo cibernético (Cybernetics Core)**: Desbloquea mejoras a distancia y es requisito para edificaciones y unidades aéreas/avanzadas.
- **Instalación de robótica (Robotics Facility)**: Construye unidades mecánicas de apoyo, observadores y transporte. Puede complementarse con la Bahía de soporte de robótica (*Robotics Support Bay*).
- **Puerto estelar (Stargate)**: Construye naves de combate y de la flota. Requiere la Baliza de la flota (*Fleet Beacon*) para naves capitales.
- **Ciudadela de Adun (Citadel of Adun)**: Desbloquea mejoras para Zealots y da paso a los archivos templarios.
- **Archivos templarios (Templar Archives)**: Permite entrenar Templarios altos (*High Templar*) y Templarios oscuros (*Dark Templar*). Dos Templarios se pueden fusionar para formar un Arconte o Arconte oscuro.
- **Tribunal del Árbitro (Arbiter Tribunal)**: Permite construir al Árbitro (*Arbiter*, unidad aérea de apoyo y camuflaje/teletransporte).
- **Defensa Estática (Referencia complementaria)**: *Cañón de Fotones (Photon Cannon)*.

### Unidades Protoss por Estructura
- **Sonda (Probe)** — *(Nexo)* `[ACTIVA EN ARMONIA: Recolector]`
- **Zealot** — *(Acceso)* `[ACTIVA EN ARMONIA: Combate 1 — producido en Acceso]`
- **Dragón (Dragoon)** — *(Acceso, requiere Núcleo cibernético)* `[ACTIVA EN ARMONIA: Combate 2 — producido en Núcleo cibernético / Acceso]`
- **Observador (Observer)** — *(Instalación de robótica)*
- **Transporte (Shuttle)** — *(Instalación de robótica)*
- **Reaver** — *(Instalación de robótica, requiere Bahía de soporte de robótica)*
- **Corsario (Corsair)** — *(Puerto estelar)*
- **Explorador (Scout)** — *(Puerto estelar)*
- **Portanaves (Carrier)** — *(Puerto estelar, requiere Baliza de la flota)*
- **Árbitro (Arbiter)** — *(Puerto estelar, requiere Tribunal del Árbitro)*
- **Alto templario (High Templar)** — *(Acceso, requiere Archivos templarios)*
- **Templario oscuro (Dark Templar)** — *(Acceso, requiere Archivos templarios)*
- **Arconte / Arconte oscuro (Archon / Dark Archon)** — *(Fusionando 2 Altos Templarios o 2 Templarios Oscuros)*

---

## 4. Mapeo Activo en Armonia (Mazo Base de 5 Cartas por Raza)

| Slot de Carta | Rol Funcional (`FunctionalRoleId`) | Dominio Martians (Terran) | Enjambre Gonn (Zerg) | Cónclave Qentauri (Protoss) |
| :--- | :--- | :--- | :--- | :--- |
| **Ciudadela Inicial (2×2)** | Base Principal | **Centro de Mando (Command Center)** | **Colmena (Hive)** | **Nexo Principal (Nexus)** |
| **Carta 1 (2×1)** | `role_harvester_camp` | **Centro de Mando** → produce **VCE (SCV)** | **Hatchery (Criadero)** → produce **Zángano (Drone)** | **Nexo (Nexus)** → produce **Sonda (Probe)** |
| **Carta 2 (2×2)** | `role_melee_spawner` | **Barracones (Barracks)** → produce **Marine** | **Estanque de generación (Spawning Pool)** → produce **Zergling** | **Acceso (Gateway)** → produce **Zealot** |
| **Carta 3 (2×1)** | `role_ranged_spawner` | **Fábrica (Factory)** → produce **Goliat (Goliath)** | **Cubil de hidraliscos (Hydralisk Den)** → produce **Hidralisco (Hydralisk)** | **Núcleo cibernético (Cybernetics Core)** → produce **Dragón (Dragoon)** |
| **Carta 4 (1×1)** | `role_defense_turret` | **Búnker (Bunker)** *(Tierra y Aire, Objetivo Único)* | **Colonia de Esporas (Spore Colony)** *(Tierra y Aire, Objetivo Único)* | **Cañón de Fotones (Photon Cannon)** *(Tierra y Aire, Objetivo Único)* |
| **Carta 5 (Hechizo)** | `role_orbital_strike` | **Cañón Yamato** *(Daño en área)* | **Plaga de Esporas** *(Daño en área)* | **Tormenta Psiónica** *(Daño en área)* |
