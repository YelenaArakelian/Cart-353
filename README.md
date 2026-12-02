# Healing Memories

**Yelena Arakelian · CART 353 · Joachim Despland-Lichtert · Fall 2026**

**Play it:** [(https://yelenaarakelian.github.io/Cart-353/Project%201/)]

An interactive, hand-drawn and enhanced bedroom about nostalgia and how reconnecting with old memories can bring comfort. The room starts dim and quiet. As you explore, glowing dust gathers around familiar objects, memories surface, the music grows clearer and the room slowly warms up.

---

![The Homescreen](assets/screenshots/HomeScreenSS.png)
![The bedroom at night with glowing dust](assets/screenshots/GamePlaySS.png)
![The bedroom all light up](assets/screenshots/Ending.png)

## How to play

1. Type your name on the title screen and press **Begin**.
2. Move your mouse around the room. **Linger** near an object and the room's glowing dust will slowly gather around it. Once enough has gathered, its memory opens.
3. You can also **click** an object to revisit a memory.
4. Find all six memories to reach the ending.

| Object             | What happens                                                        |
| ------------------ | ------------------------------------------------------------------- |
| Plush              | A childhood memory, with soft hearts                                |
| Photos on the wall | A polaroid gallery to flip through (`<<` `>>`, arrow keys, `Esc`)   |
| Laptop             | A 28-second vaporwave internet montage (skippable), then the memory |
| Window / dove      | The mourning dove coos. It also coos on its own every so often      |
| Record player      | An MP3 player: play/pause, skip, shuffle, volume                    |
| Candle table       | Late-night talks. The ending gathers here                           |

---

## Concept

Healing Memories is not a game you win. It's a space you slow down in. Instead of rushing toward a goal, the room rewards **attention**: memories only appear when you stay with an object long enough for the room's dust to gather around it. Moving quickly scatters particles; moving slowly lets them follow you.

The objects also respond to each other. Music changes what some memories say, the dove reacts to the beat, and each discovery makes the music less muffled, as if the memory is becoming clearer. When everything has been found, all the particles drift into the candle, the one small light that was there the whole time.

---

## How it works (algorithms)

Built with **HTML, CSS and vanilla JavaScript** using the **Canvas 2D API** and the **Web Audio API**. No frameworks.

**1. Dust system: discovery through attention** (`js/dust.js`)

- About 150 glowing specks drift around the room at all times.
- When the mouse lingers near an undiscovered object, specks within range are pulled into a slowly rotating elliptical orbit around it.
- Each frame the code counts how many specks are inside the halo ring. A warm halo grows with that count and with how long the player has lingered.
- When enough dust has gathered **and** the player has stayed long enough, the memory is revealed.

**2. Object particles** (`js/script.js`)

- Each object releases its own particles: hearts, golden sparkles, 2000s internet words (`:)` `lol` `404`), drifting stars, music notes, candle embers.
- Every particle has position, velocity, drag, a sine-wave wiggle and a fade, and is removed when it disappears. The total is capped to keep things smooth.
- **Cursor forces:** slow mouse movement gently attracts nearby particles; fast movement pushes them away.

**3. Music that remembers** (Web Audio API)

- The record player runs through a **low-pass filter**. With no memories found, the music sounds muffled, like it's in another room. Each discovery raises the filter's cutoff, so the music grows clearer.
- An **analyser** measures the music's loudness every frame. That value (`beat`) makes the particles dance, makes the dove's glow pulse, and releases notes from the dove on loud moments.

**4. Connected memories**

- The laptop and window give different memories while music is playing.
- The dove coos at random intervals (25–45 seconds), never during the montage.
- Finding all six memories pulls every particle into the candle and shows a final message using the player's name.

**5. Generated montage** (`js/montage.js`)

- The laptop montage is **not a video file**. It's drawn live, frame by frame, on a 640×360 canvas: a boot-up sequence, fast meme "cards" that slow down over time, a soft old-internet section, then a vaporwave sunset with a scrolling neon grid.
- VHS and CRT effects are generated in code: scanlines, vignette, red/blue text offset, and glitch "tears" made by copying random strips of the canvas onto itself. They use randomness, so no two playthroughs glitch the same way.

---

## Process and iteration

- **Started as click-and-discover:** an early prototype used invisible hotspots, hover glows and a typing visual-novel dialogue box.
- **Feedback:** after the work-in-progress critique, I pushed the piece toward a living system where objects react to the player and to each other.
- **Back to the proposal:** the original proposal described particles gathering around objects to reveal memories. Adding the dust system brought that idea back, replacing clicking as the main way to discover things.
- **Debugging highlights:** a negative opacity value caused particles to flash before disappearing; moving files into folders broke CSS paths (paths inside CSS start from the CSS file's folder); slowing the dust made it trail behind its target, so "arrived" was redefined as "inside the halo ring" with a minimum linger time.

## Credits

- **Art:** bedroom background [Handrawn and colored by Yelena Arakelian, and AI enhanced for pixelated effect by Claude]
- **Font:** Pixelta [(https://www.dafont.com/pixelta.font)]
- **Music (record player):** Bullet Train (Stephen), Viva La Vida (Coldplay), Bad Romance (Lady Gaga), Animals (Martin Garrix), Memories (David Guetta), Thrift Shop (Macklemore), Get Lucky (Daft Punk), Boulevard of Broken Dreams (Green Day), First of the Day (Skrillex). Used for educational purposes; all rights belong to the artists.
- **Sounds:** title screen sound [(https://www.youtube.com/watch?v=Omr_RAu_Z8k)], laptop sound [https://www.youtube.com/watch?v=KxIe_riWrhE], mourning dove [PixaBay]
- **Photos:** personal photo by the artist; other images are internet memes and collages, used for educational purposes, all rights to their creators.

## References

- Daniel Shiffman, _The Nature of Code_: particle systems and forces
- _Life is Strange_, Dontnod Entertainment: environmental storytelling through objects and music
- MDN Web Docs: Canvas API "Basic animations"; Web Audio API
- The demoscene: real-time, code-generated audiovisual art (see Rhizome, "Introduction to the demoscene")
