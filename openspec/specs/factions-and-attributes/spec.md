# Specification: Factions (Gonn, Martians, Qentauri), StarCraft Roster & Attribute Physics

## Overview
Define la arquitectura separada en capas para las tres razas inspiradas en *StarCraft* (**Gonn**, **Martians**, **Qentauri**), el catálogo activo de 5 cartas por raza adaptado al estilo autónomo de *Domination Wars* (con referencia viva en `openspec/references/starcraft-units-and-structures.md`) y las fórmulas puras que derivan velocidades, extracción y combate a partir de los 4 atributos fundamentales.

## Requirements

### Requirement: Layered Faction Architecture & StarCraft Unit Mapping
El sistema de facciones DEBE separar el **Arquetipo Funcional** (`FunctionalRoleId`) de la **Presentación y Modificadores Raciales** (`FactionConfig` y `FactionRoleSkin`) para que **Gonn**, **Martians** y **Qentauri** desplieguen las estructuras y unidades clásicas de *StarCraft* en un mazo estricto de **5 cartas** (1 estructura recolectora, 2 estructuras de combate autónomas, 1 torre defensiva de objetivo único tierra/aire y 1 poder de daño en área).

#### Scenario: Resolución de las 5 cartas por raza con estructuras y unidades de StarCraft
- **GIVEN** el catálogo activo de 5 cartas (`CARDS_CATALOG`) y cualquiera de las 3 facciones (`gonn`, `martians`, `qentauri`)
- **WHEN** se invoca `resolveCardForFaction(card, factionId)`
- **THEN** cada estructura produce un único tipo de unidad de forma autónoma según su raza:
  - `martians` (*Terran*): **Centro de Mando** (`VCE`), **Barracones** (`Marine`), **Fábrica** (`Goliat`), **Búnker** y **Cañón Yamato**.
  - `gonn` (*Zerg*): **Hatchery** (`Zángano`), **Estanque de generación** (`Zergling`), **Cubil de hidraliscos** (`Hidralisco`), **Colonia de Esporas** y **Plaga de Esporas**.
  - `qentauri` (*Protoss*): **Nexo** (`Sonda`), **Acceso** (`Zealot`), **Núcleo cibernético** (`Dragón`), **Cañón de Fotones** y **Tormenta Psiónica**.

### Requirement: Pure Fundamental Attribute Derivation
Ninguna entidad DEBE almacenar velocidades precalculadas de movimiento, picado de recursos o cadencia de ataque.

#### Scenario: Derivación de velocidad y extracción
- **GIVEN** los atributos efectivos `(strength, agility, mass, intelligence)` de una unidad y un material con `(hardness, arcaneComplexity)`
- **WHEN** se calculan `deriveMovementSpeed` y `deriveExtractionRate`
- **THEN** la velocidad de movimiento aumenta con `agility` y `strength` pero disminuye con `mass` y carga transportada, y la tasa de extracción pondera `strength` frente a `hardness` e `intelligence` frente a `arcaneComplexity`.
