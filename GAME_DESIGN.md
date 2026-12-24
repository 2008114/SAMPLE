# Echoes of the Amphitheater — Game Concept & Design Document

## 1. High-Level Concept
**Echoes of the Amphitheater** is a 2D/2.5D rhythmic action-adventure platformer set inside a colossal, ancient percussion amphitheater. Sound is physical: every drumbeat sends visible shockwaves through stone and air, opening pathways, launching the player across tiered bleachers, and shattering discordant barriers.

* **Genre:** Rhythm-Action Adventure Platformer
* **Player Role:** **Cadence**, a nimble percussionist-acolyte wielding twin resonant mallets.
* **Core Loop:** Explore amphitheater tiers -> Strike drums & gongs on the beat to traverse and solve acoustic puzzles -> Defeat or evade discordant hazards -> Activate anchor gongs / collect tuning forks -> Unlock and complete the stage climax.

---

## 2. Percussion Amphitheater Theme
### Setting & World
The game takes place in **The Resonance Bowl**, a sun-baked limestone and burnished-bronze amphitheater built around a sunken central orchestra pit. Once a thriving temple of rhythm, its instruments have been silenced by *Dissonance*—jagged obsidian growths that absorb vibration.

### Environmental Storytelling & Visuals
* **Architecture:** Concentric stone seating tiers, giant suspended bronze gongs, hollow log bridges, tuned stone marimba steps, and taut timpani membranes embedded in the floor.
* **Visual Feedback:** A subtle **Pulse Ring** emanates from the environment and around Cadence on every beat. Striking instruments on-beat triggers golden/cyan acoustic ripples; off-beat or discordant hits flash harsh magenta.
* **Audio Identity:** Layered, dynamic percussion soundtrack (djembe, taiko, timpani, marimba, brass gongs, and shakers) that builds in instrumentation as the player restores each section of the amphitheater.

---

## 3. Adventure Mechanics
### Movement & Traversal
* **Run & Jump:** Responsive platforming across stepped amphitheater tiers, scaffolding, and suspended chimes.
* **Rhythmic Dash:** A short burst of horizontal speed with brief invulnerability; dashing on the beat leaves a resonant afterimage and extends distance slightly.

### Percussion & Resonance Interactions
* **Timpani Bounce Pads:** Taut drumheads embedded in the ground. Jumping or landing on them launches Cadence upward.
  * *On-Beat Bounce:* Triggers a golden shockwave, launching Cadence **1.5x higher** to reach upper tiers.
  * *Off-Beat Bounce:* Standard bounce height.
* **Mallet Strike (Action / Combat):** Swing twin mallets to:
  * **Ring Resonance Gongs:** Sends out an expanding circular shockwave that shatters cracked obsidian barriers, activates distant switches, and stuns nearby enemies.
  * **Strike Marimba Keys:** Temporarily extends or solidifies spectral stone bridges for a set number of beats.
  * **Deflect Projectiles:** Timing a Mallet Strike against incoming discordant orbs reflects them back at hazards.
* **Beat-Synced Platforms:** Certain stone marimba blocks phase in and out on alternating beats (e.g., Beats 1–2 vs. Beats 3–4), signaled visually by glowing runes and audio cues.

### Health, Checkpoints & Collectibles
* **Tempo Hearts (Health):** Cadence has **3 Tempo Hearts** (expandable or refillable via *Resonance Orbs*). Taking damage from hazards or falling into the pit costs 1 heart.
* **Bongo Beacons (Checkpoints):** Small standing drums along the path. Striking one lights its flame and saves the player's respawn point.
* **Tuning Forks (Collectibles):** Optional mastery collectibles hidden on high-risk rhythmic paths.

---

## 4. Objectives
### Primary Objective
Restore the amphitheater's rhythmic pulse across two escalating levels by awakening the **Tier Gongs** in the outer stands and conquering the **Grand Stage** in the central pit.

### Secondary / Mastery Objectives
* **On-Beat Streak:** Chain consecutive on-beat bounces, strikes, and dashes to build a **Resonance Multiplier** (up to 4x).
* **Full Tuning:** Collect all hidden **Tuning Forks** in each level.
* **Clean Performance:** Complete a level without losing all Tempo Hearts (no checkpoint respawns).

---

## 5. Two-Level Progression

| Aspect | Level 1: The Outer Tiers | Level 2: The Resonance Stage |
| :--- | :--- | :--- |
| **Setting** | Sunlit upper limestone bleachers & wooden scaffolding | Sunken central orchestra pit & towering bronze-and-obsidian stage |
| **Tempo** | **100 BPM** (Steady, forgiving 4/4 pulse) | **120 BPM** (Energetic, syncopated 4/4 pulse) |
| **Mechanics Introduced / Expanded** | Basic platforming, Timpani Bounce Pads, Mallet Strike, 2-beat alternating Marimba Bridges | Chained Timpani Bounces, Gong Shockwaves to break barriers, 4-beat syncopated platforms, projectile deflection |
| **Hazards** | Static *Obsidian Spikes*, slow-patrolling *Mute Drones* | *Discordant Turrets* (fire rhythmic orbs), crumbling stone tiers, faster *Mute Drones* |
| **Level Goal** | Ring the **3 Tier Gongs** to unseal the Descent Gate | Collect **4 Stage Tuning Forks** (or shatter the **Discordant Core**'s 3 shields) and strike the **Grand Amphitheater Gong** |

### Level 1: The Outer Tiers (*The Awakening Pulse*)
1. **Opening Bleachers (Safe Zone):** Introduces movement, jumping, and the 100 BPM visual/audio pulse. Player rings the first Bongo Beacon.
2. **The Timpani Ascent:** Teaches Timpani Bounce Pads—normal vs. on-beat super-bounces—to reach the first **Tier Gong**.
3. **Marimba Crossing:** Introduces 2-beat alternating stone marimba platforms over a shallow gap, guarded by a patrolling *Mute Drone*. Player rings the second **Tier Gong**.
4. **The Shattered Arch:** Player uses a Mallet Strike on a nearby gong to shatter an obsidian barrier, revealing the third **Tier Gong** and opening the **Descent Gate** to Level 2.

### Level 2: The Resonance Stage (*The Grand Crescendo*)
1. **The Sunken Pit:** Faster 120 BPM tempo. Player chains two consecutive on-beat Timpani Bounces across obsidian spike pits.
2. **Syncopated Scaffolding:** 4-beat marimba platforms paired with *Discordant Turrets* firing slow, deflectable orbs on every second beat.
3. **The Orchestra Climax:** At the center stage stands the **Discordant Core**—a towering obsidian metronome pulsing out shockwaves. The player must deflect its orbs or strike surrounding **Stage Gongs** on-beat across **3 rhythmic phases** to shatter its armor.
4. **Finale:** With the Core shattered, the **Grand Amphitheater Gong** rises at center stage. Striking it restores the full layered percussion track and completes the game.
