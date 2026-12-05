# GPT Image cover direction

The goal is visual unity, not a literal screenshot of each paper. Every cover should be generated or retouched from a representative paper figure, with the reference image serving as semantic and compositional guidance.

## Shared art direction

- 1:1 square composition for the card grid; keep important objects inside the central 80%.
- Warm ivory paper with subtle fibers and soft edge falloff.
- Graphite or ink outlines, restrained colored-pencil shading.
- Low-saturation orange, blue, green, and occasional violet accents.
- Scientific storyboard / research sketchbook feeling, with deliberate whitespace.
- Preserve the paper's main visual relationship, but simplify dense panels.
- Remove tiny labels, equations, legends, watermarks, and logos.
- Do not invent experimental outcomes or add unrelated objects.
- No fake interface chrome, play buttons, pause icons, or decorative UI.
- Project title, venue, authors, and tags remain HTML; they should not be generated inside the cover.

## Base prompt

```text
Use case: style-transfer
Asset type: square project cover for a research portfolio
Primary request: Retouch the supplied academic teaser into a warm hand-drawn scientific storyboard while preserving its central semantic relationships.
Input image: the supplied paper figure is a semantic and composition reference, not a pixel-perfect edit target.
Scene/backdrop: textured warm ivory paper with generous breathing room.
Style/medium: graphite and fine ink outlines, soft colored-pencil shading, restrained orange, blue, green, and violet accents, slightly imperfect human sketch lines.
Composition/framing: coherent 1:1 square composition; simplify dense subpanels; keep the main subject and causal flow readable at thumbnail size.
Constraints: preserve the paper's subject and high-level method/result relationships; remove tiny text, equations, legends, watermarks, and logos; leave project title and metadata to the webpage.
Avoid: invented experimental results, fake UI controls, play buttons, glossy 3D rendering, photorealistic stock-art style, illegible pseudo-text, excessive saturation.
```

## Reference inputs

The current inputs are in `assets/reference/`:

- `gigabrain05m.png`
- `gigabrain0.png`
- `gigaworld0.png`
- `gigaworld-policy.png`
- `swiftvla.png`
- `recondreamer-rl.png`
- `wonderturbo.png`
- `recondreamer.png`
- `drivedreamer4d.png`
- `recondreamer-plus.png`
- `humandreamer.png`
- `wonderfree.png`

Generate at least two variants per paper, review all covers together as a contact sheet, then replace the corresponding file in `assets/covers/` only after the full set is visually consistent.

