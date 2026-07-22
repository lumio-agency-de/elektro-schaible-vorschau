# Bild-Slots — Elektro Schaible Vorschau

Jeder Slot lädt automatisch die Datei aus `img/` (fester Dateiname). Bild austauschen =
Datei ersetzen, Code bleibt unangetastet. Alle Bilder tragen in der Vorschau das
Badge „Bildplatzhalter — echtes Motiv folgt", bis echte Kundenfotos vorliegen.

**Status:** Alle 13 Slots sind mit ChatGPT-Bildern gefüllt (generiert 22.07.2026).
Die Prompts unten dienen zum Nachgenerieren einzelner Motive.

Regeln für alle Prompts: photorealistisch, „no text, no logos", Motiv nicht formatfüllend.
Heros 16:9 mit Motiv rechts / Freiraum links (Textzone!), warme natürliche Lichtstimmung
(passt zur Rot-Weiß-Marke).

| Datei | Slot | Format | Prompt |
|---|---|---|---|
| `hero.jpg` | Start-Hero | 16:9 | Cinematic warm golden-hour scene: a modern German family house with rooftop solar panels and a sleek heat pump unit outside, low sun glowing warmly in the sky, soft haze, photorealistic, the house in the right third with open sky on the left for text, warm luminous atmosphere, no text, no logos |
| `elektro-hero.jpg` | Elektro-Hero + Gewerk-Teaser | 16:9 | Neat modern electrical distribution board with perfectly organized wiring and circuit breakers, professional installation in a bright contemporary interior, soft warm daylight, clean and technical, photorealistic, wide composition with open space on the left, no text, no logos |
| `waerme-hero.jpg` | Wärme-Hero + Gewerk-Teaser | 16:9 | Modern air-source heat pump unit beside a contemporary German home, warm evening sunlight, tidy garden, photorealistic, high-tech and inviting, unit in the right third with open space on the left, warm atmosphere, no text, no logos |
| `sanitaer-hero.jpg` | Sanitär-Hero + Gewerk-Teaser | 16:9 | Bright modern bathroom with a walk-in glass shower, light natural stone tiles, warm wood accents and soft daylight from a window, spa-like calm atmosphere, photorealistic, wide composition with open space on the left, no text, no logos |
| `referenzen-hero.jpg` | Referenzen-Hero | 16:9 | Bright modern industrial workshop hall with clean electrical installations and cable trays along the ceiling, professional German manufacturing environment, warm daylight, photorealistic, wide composition with open space on the left, no text, no logos |
| `ueberuns-hero.jpg` | Über-uns-Hero | 16:9 | Warm inviting scene of a small-town German craft business building at golden hour, tidy forecourt with a plain unmarked work van, soft warm light, photorealistic, wide composition with open space on the left, no text, no logos |
| `waermepumpe.jpg` | Start: dunkles Kapitel | 1:1 | Modern heat pump indoor unit in a clean bright utility room, neat copper piping, small digital display glowing softly, photorealistic, technical and tidy, light background, no text, no logos |
| `solar.jpg` | Wärme: Fraunhofer-Kapitel | 1:1 | Rooftop solar panels on a German house catching warm evening sunlight, photovoltaic cells glinting, photorealistic, warm optimistic atmosphere, no text, no logos |
| `handwerk.jpg` | Über uns: Ausbildung | 1:1 | Professional friendly electrician in clean light workwear installing cabling in a bright interior, focused craftsmanship, natural warm daylight, softly blurred background, photorealistic, no text, no logos |
| `bad.jpg` | Sanitär: Feature | 1:1 | Detail of an elegant modern bathroom: freestanding washbasin on a wooden vanity, soft warm daylight, light tiles, wellness atmosphere, photorealistic, no text, no logos |
| `laden.jpg` | Elektro: Ausstellung | 1:1 | Interior of a small friendly German electrical appliance showroom, shelves with kitchen appliances and lamps warmly lit, inviting and tidy, photorealistic, no text, no logos, no readable branding |
| `flaechenheizung.jpg` | (Reserve) | 1:1 | Underfloor heating pipes neatly laid in loops on insulation panels during installation, bright construction interior, daylight, photorealistic, clean and precise, no text, no logos |
| `beratung.jpg` | Über uns: Feature | 4:5 | Friendly consultation scene in a bright office: a craftsman in workwear explaining plans on paper to a customer at a table, warm daylight, photorealistic, professional and personal, portrait orientation, no text, no logos |

**Optimierung nach Ablage:** `sips -s format jpeg -s formatOptions 82 --resampleWidth 1600` (Heros)
bzw. `--resampleWidth 1100` (Quadrate/4:5).
