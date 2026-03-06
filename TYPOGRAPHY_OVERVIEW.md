# Typografi Oversigt - Landing Page

## Font Family
**Primær font:** `'Cormorant Garamond', serif`
- Bruges på alle hovedsektioner (Hero, BrandIntroBlock, CandyShowcaseBlock, KnowledgeBlock, AboutBlock, CtaCareersBlock)
- Tilgængelig weights: 300 (light), 400 (normal), 500 (medium), 600 (semibold), 700 (bold)
- Tilgængelig i både normal og italic

---

## Letter Spacing (Tracking)

### Generelle værdier:
- **0.05em** - Thumbnail labels (CandyShowcaseBlock)
- **0.08em** - Labels/uppercase tekst (mest brugt)
  - Hero subtitle
  - BrandIntroBlock label
  - CandyShowcaseBlock labels
  - KnowledgeBlock label
  - AboutBlock label
  - CtaCareersBlock labels
- **0.12em** - Header menu items
- **0.15em** - Buttons (DiscoverButton)
  - CandyShowcaseBlock size label
- **0.25em** - BrandIntroBlock label (største spacing)
- **tracking-wide** - ProductsBlock annotations, CandyShowcaseBlock annotations

### Specifikke anvendelser:
| Komponent | Letter Spacing | Anvendelse |
|-----------|---------------|------------|
| Hero | 0.08em | Subtitle |
| BrandIntroBlock | 0.25em | Label |
| CandyShowcaseBlock | 0.08em | Labels |
| CandyShowcaseBlock | 0.15em | Size label |
| CandyShowcaseBlock | 0.05em | Thumbnail labels |
| CandyShowcaseBlock | tracking-wide | Annotations |
| KnowledgeBlock | 0.08em | Label |
| AboutBlock | 0.08em | Label |
| CtaCareersBlock | 0.08em | Labels |
| DiscoverButton | 0.15em | Button text |
| Header | 0.12em | Menu items |
| ProductsBlock | tracking-wide | Annotations |

---

## Line Height (Leading)

### Generelle værdier:
- **0.95** - Store headlines (italic)
  - Hero hovedheadline
  - BrandIntroBlock headline
  - CandyShowcaseBlock italic headline
  - AboutBlock italic headline
  - CtaCareersBlock italic headlines
- **1.1** - Mellemstore headlines
  - CandyShowcaseBlock "behind the"
- **1.15** - Standard headlines
  - Hero hovedheadline (første span)
  - KnowledgeBlock heading
  - AboutBlock heading
  - CtaCareersBlock headings
- **1.2** - Body tekst (mest brugt)
  - KnowledgeBlock body
  - AboutBlock body
  - CtaCareersBlock body
  - Footer
  - ProductsBlock annotations
  - CandyShowcaseBlock annotations
- **1.3** - Buttons og labels
  - Thumbnail labels
  - AboutBlock label
- **1.5** - Labels med uppercase
  - Hero subtitle
  - CandyShowcaseBlock bold text
- **1.6** - Body tekst (længere linjer)
  - CandyShowcaseBlock description
- **1.8** - Body tekst (meget åbent)
  - BrandIntroBlock body

### Specifikke anvendelser:
| Komponent | Line Height | Anvendelse |
|-----------|------------|------------|
| Hero | 1.15 | Hovedheadline (første span) |
| Hero | 0.95 | Hovedheadline (italic spans) |
| Hero | 1.5 | Subtitle |
| BrandIntroBlock | 0.95 | Headline |
| BrandIntroBlock | 1.8 | Body text |
| CandyShowcaseBlock | 1.1 | "behind the" |
| CandyShowcaseBlock | 0.95 | Italic headline |
| CandyShowcaseBlock | 1.5 | Bold text |
| CandyShowcaseBlock | 1.6 | Description |
| CandyShowcaseBlock | 1.2 | Annotations |
| CandyShowcaseBlock | 1.3 | Thumbnail labels |
| KnowledgeBlock | 1.15 | Heading |
| KnowledgeBlock | 1.2 | Body text |
| AboutBlock | 1.15 | Heading |
| AboutBlock | 1.3 | Label |
| AboutBlock | 1.2 | Body text |
| CtaCareersBlock | 1.15 | Headings |
| CtaCareersBlock | 1.2 | Body text |
| Footer | 1.2 | All text |
| Header | 1.2 | Menu items |
| Header | 1.3 | Dropdown items |

---

## Font Sizes

### Responsive clamp() størrelser:

#### Headlines (store):
- `clamp(3.5rem, 8vw, 120px)` - BrandIntroBlock hovedheadline
- `clamp(3.5rem, 7.5vw, 120px)` - Hero hovedheadline (italic spans)
- `clamp(2.5rem, 5vw, 80px)` - Hero hovedheadline (første span)
- `clamp(2.8rem, 5vw, 72px)` - CandyShowcaseBlock italic headline
- `clamp(2.2rem, 4.8vw, 68px)` - AboutBlock italic headline, CtaCareersBlock italic headlines
- `clamp(2.2rem, 4.2vw, 61px)` - ProductsBlock category titles
- `clamp(2rem, 3.5vw, 48px)` - CandyShowcaseBlock "behind the"
- `clamp(1.6rem, 3.2vw, 44px)` - KnowledgeBlock heading, AboutBlock heading, CtaCareersBlock headings
- `clamp(1.5rem, 2.5vw, 36px)` - ProductsBlock subheadings
- `clamp(1.1rem, 2.4vw, 35px)` - TextBlock

#### Body tekst:
- `clamp(0.95rem, 1.45vw, 20px)` - KnowledgeBlock body, AboutBlock body, CtaCareersBlock body
- `clamp(0.7rem, 1.2vw, 18px)` - ProductsBlock annotations, CandyShowcaseBlock annotations
- `clamp(0.7rem, 0.95vw, 13px)` - Labels (mange komponenter)
- `clamp(0.65rem, 0.85vw, 12px)` - AboutBlock label

#### Faste størrelser:

##### Mobile/Desktop responsive:
- `11px / 13px` - Hero subtitle, CandyShowcaseBlock bold text
- `12px / 13px` - Thumbnail labels, DiscoverButton
- `13px / 15px` - CandyShowcaseBlock description
- `14px / 16px` - BrandIntroBlock body
- `15px` - Header dropdown items

##### Faste størrelser:
- `10px / 11px` - Thumbnail sublabels
- `11px / 12px` - CandyShowcaseBlock size label
- `12px` - Footer copyright, Footer links
- `13px` - Header menu items
- `14px` - Footer text

### Specifikke anvendelser:
| Komponent | Font Size | Anvendelse |
|-----------|-----------|------------|
| Hero | clamp(2.5rem, 5vw, 80px) | Hovedheadline (første span) |
| Hero | clamp(3.5rem, 7.5vw, 120px) | Hovedheadline (italic spans) |
| Hero | 11px / 13px | Subtitle |
| BrandIntroBlock | 11px / 12px | Label |
| BrandIntroBlock | clamp(3.5rem, 8vw, 120px) | Headline |
| BrandIntroBlock | 14px / 16px | Body text |
| CandyShowcaseBlock | clamp(2rem, 3.5vw, 48px) | "behind the" |
| CandyShowcaseBlock | clamp(2.8rem, 5vw, 72px) | Italic headline |
| CandyShowcaseBlock | 11px / 13px | Bold text |
| CandyShowcaseBlock | 13px / 15px | Description |
| CandyShowcaseBlock | clamp(0.7rem, 1.2vw, 18px) | Annotations |
| CandyShowcaseBlock | 11px / 12px | Size label |
| CandyShowcaseBlock | 12px / 13px | Thumbnail labels |
| CandyShowcaseBlock | 10px / 11px | Thumbnail sublabels |
| KnowledgeBlock | clamp(0.7rem, 0.95vw, 13px) | Label |
| KnowledgeBlock | clamp(1.6rem, 3.2vw, 44px) | Heading |
| KnowledgeBlock | clamp(0.95rem, 1.45vw, 20px) | Body text |
| AboutBlock | clamp(0.65rem, 0.85vw, 12px) | Label |
| AboutBlock | clamp(1.6rem, 3.2vw, 44px) | Heading |
| AboutBlock | clamp(2.2rem, 4.8vw, 68px) | Italic headline |
| AboutBlock | clamp(0.95rem, 1.45vw, 20px) | Body text |
| CtaCareersBlock | clamp(0.7rem, 0.95vw, 13px) | Labels |
| CtaCareersBlock | clamp(1.6rem, 3.2vw, 44px) | Headings |
| CtaCareersBlock | clamp(2.2rem, 4.8vw, 68px) | Italic headlines |
| CtaCareersBlock | clamp(0.95rem, 1.45vw, 20px) | Body text |
| DiscoverButton | 12px / 13px | Button text |
| Header | 13px | Menu items |
| Header | 15px | Dropdown items |
| Footer | 14px | Main text |
| Footer | 12px | Links, copyright |
| ProductsBlock | clamp(2.2rem, 4.2vw, 61px) | Category titles |
| ProductsBlock | clamp(1.5rem, 2.5vw, 36px) | Subheadings |
| ProductsBlock | clamp(0.7rem, 1.2vw, 18px) | Annotations |

---

## Font Weights

### Tilgængelige weights (Cormorant Garamond):
- **300** - `font-light` (light)
- **400** - `font-normal` (normal) - standard
- **500** - `font-medium` (medium)
- **600** - `font-semibold` (semibold)
- **700** - `font-bold` (bold)

### Specifikke anvendelser:
| Komponent | Font Weight | Anvendelse |
|-----------|------------|------------|
| BrandIntroBlock | font-light (300) | "our" (italic) |
| BrandIntroBlock | font-semibold (600) | "craft" |
| ProductsBlock | font-light (300) | Subheadings |
| Standard | font-normal (400) | Standard tekst (implicit) |
| Standard | font-medium (500) | UI komponenter (default) |

**Note:** De fleste komponenter bruger standard font-weight (400/normal), med undtagelse af:
- BrandIntroBlock hvor "our" er light (300) og "craft" er semibold (600)
- ProductsBlock subheadings er light (300)
- UI komponenter bruger typisk medium (500)

---

## Sammenfatning

### Generelle defaults:
- **Font:** Cormorant Garamond (serif)
- **Letter Spacing:** 0.08em (mest brugt for labels)
- **Line Height:** 1.2 (mest brugt for body tekst), 0.95 (for store italic headlines)
- **Font Size:** Responsive clamp() størrelser, typisk mellem 0.7rem-3.5rem
- **Font Weight:** 400 (normal) som standard, med 300 (light) og 600 (semibold) til accent

### Mønstre:
1. **Labels:** 0.7-0.95rem, 0.08em tracking, 1.3-1.5 line-height, uppercase
2. **Headlines:** 1.6-3.5rem, 0.95-1.15 line-height, ofte italic
3. **Body tekst:** 0.95-1.45vw, 1.2-1.8 line-height
4. **Buttons:** 12-13px, 0.15em tracking, uppercase
5. **Annotations:** 0.7-1.2vw, 1.2 line-height, tracking-wide, uppercase




