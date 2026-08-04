# Creator Theme Guide

Companion to `theme-tokens.json`. Use this when generating UI for the Creator webapp so it stays on-brand.

## Brand voice

Creator is a B2B ad-operations platform — power users spending hours moving sprints, matrices, and creatives through pipelines. The aesthetic is **dense, utilitarian, and high-contrast**: pure white surfaces, pure black primary text, a small saturated amber as the only chromatic accent, and a monospaced font (IBM Plex Mono) on interactive surfaces (buttons, chips) to lean into the "operations console" feel. Body copy is IBM Plex Sans. Default density is **compact** — small form controls, small icon buttons (32×32), tight table rows. Only a light mode is shipped today (dark is stubbed as a TODO).

## Colours

| Token | Hex | Use for |
|---|---|---|
| `primary.main` | `#F5B942` | Primary brand accent (amber). Contained primary buttons, key highlights. |
| `primary.light` | `#FADCA0` | Hover state for contained primary buttons; soft amber backgrounds. |
| `secondary.main` | `#000000` | Default button/text colour. Outlined buttons, links, checked controls. |
| `secondary.light` | `#7F7F7F` | Muted text, table-header labels, secondary surfaces. |
| `tertiary.main` | `#635FF6` | Accent (indigo) for badges, tertiary buttons. White text on it. |
| `tertiary.light` | `#E9EAFE` | Tinted background for tertiary chips/badges. |
| `reverse.main` | `#FFFFFF` | "Reverse" colour for buttons placed on dark/coloured surfaces. |
| `error.main` | `#F44B4B` | Destructive actions, error states, invalid inputs. |
| `error.light` | `#F9A5A5` | Error-state backgrounds. |
| `warning.main` | `#FF8620` | Warning chips, attention-needed states. |
| `warning.light` | `#FFC28F` | Warning-state backgrounds. |
| `success.main` | `#5CB85C` | Success/active confirmations. |
| `success.light` | `#ADDBAD` | Success-state backgrounds. |
| `text.primary` | `#000000` | Default body text. |
| `text.secondary` | `#7F7F7F` | Captions, helper text, column headers. |
| `text.disabled` | `#CCCCCC` | Disabled labels, indeterminate states. |
| `background.default` | `#FFFFFF` | Page background. |
| `background.paper` | `#FFFFFF` | Card, dialog, menu surfaces. |
| `divider` | `#CCCCCC` | Rules between rows and sections. |
| `grey[200]` | `#EEEEEE` | Small-cell table borders, hover fills on outlined-secondary buttons. |
| `grey[400]` | `#BDBDBD` | Default cell/table-row borders, disabled chip background. |
| `grey[700]` | `#616161` | `h6` heading colour. |
| `grey[800]` | `#424242` | `h5` heading colour. |

`primary` and `secondary` are the only colours the user sees on most screens. Reach for `tertiary` deliberately — usually to mark something distinct (templates, AI, automation). Reserve `error` / `warning` / `success` for state, never decoration.

## Typography

Base font: **IBM Plex Sans, Roboto, sans-serif**. Monospaced: **IBM Plex Mono, Roboto Mono, monospace** (used on `Button` and `Chip`). HTML base size is 16px. Bold weight is `500`, not the MUI default `700`.

| Variant | Family | Size | Weight | Use for |
|---|---|---|---|---|
| `h1` | Plex Sans | 24px | 500 | Page titles. |
| `h2` | Plex Sans | 20px | 500 | Section headings. |
| `h3` | Plex Sans | 18px | 500 | Sub-section headings. |
| `h4` | Plex Sans | 18px | 500 | Card titles. |
| `h5` | Plex Sans | 18px | 400 (grey[800]) | Tertiary headings, slightly de-emphasised. |
| `h6` | Plex Sans | 18px | 400 (grey[700]) | Quietest heading. |
| `subtitle1` | Plex Sans | 16px | 400 | Lead text. |
| `subtitle2` | Plex Sans | 14px | 500 | Labels above content blocks. |
| `body1` | Plex Sans | 16px | 400 | Default body copy. |
| `body2` | Plex Sans | 14px | 400 | Dense body copy in tables, side panels. |
| `button` | Plex **Mono** | 14px | 500 | Button labels (mono is set globally on `MuiButton`). |
| `caption` | Plex Sans | 12px | 400 | Helper text, timestamps. |
| `overline` | Plex Sans | 12px | 400, uppercase | Eyebrow labels. |

## Spacing

Base unit: **8px** (the MUI default; `theme.spacing(n) === n*8`px). Use the `sx` shorthand: `p: 1` → 8px, `p: 2` → 16px, etc.

Common multiples actually used in the codebase: **4, 8, 16, 24, 32** (i.e. `0.5, 1, 2, 3, 4`).

Page content padding follows breakpoints: `xs: 4, md: 6, lg: 10` (with-sidebar layouts divide by 3). See `frontend/styles/theme/variables.ts` → `CONTENT_PADDING`.

## Radius and elevation

Border radius: **4px** everywhere (the MUI default — no overrides). Use `borderRadius: 1` in `sx` (which means `1 * shape.borderRadius`).

Elevation in this product is **minimal**. The `AppBar` is flat (elevation 0). Dialogs and menus get MUI's default shadows. There is no custom shadow scale.

- `boxShadow: 0` — page chrome (app bar, toolbars).
- `boxShadow: 1` — default for cards and small popovers. **This is your default container shadow.**
- `boxShadow: 8` — menus, popovers.
- `boxShadow: 24` — modals/dialogs.

DataGrid frozen columns use a custom 2-layer shadow for the "sticky edge" effect — don't try to reproduce manually; use the DataGrid borders.

## Usage rules for AI-generated code

- **Never hardcode** hex, px, or rem values. Always reference the theme.
- Prefer the `sx` prop with token references: `sx={{ color: 'primary.main', bgcolor: 'background.paper', p: 2 }}`.
- For spacing, use shorthand multipliers (`p`, `px`, `py`, `m`, `gap: 2`) — they go through `theme.spacing()`. Never raw pixels.
- Default container = `Box` with `p: 2`, `borderRadius: 1`, `bgcolor: 'background.paper'`, `boxShadow: 1`. Adjust from there.
- Default `Button` variant is **outlined secondary** (black border, mono label). Use `variant="contained" color="primary"` only for the single most important action on a screen. For destructive actions: `color="error"`.
- Default `TextField` / `FormControl` / `Select`: `size="small"`, `variant="outlined"`, `fullWidth` (for `TextField`). The theme already sets these defaults — don't repeat them.
- `IconButton` default is `size="small"` (32×32). Stick to that unless you need a hit target inside a header.
- For monospaced text (IDs, tokens, code-ish values) reach for `fontFamily: 'IBM Plex Mono, monospace'` directly, or use a `Chip`/`Button` (which are mono by default).
- Tables: use MUI `Table` with `size="small"` for dense data; for anything sortable/filterable use `DataGrid` and let the theme overrides handle styling.
- Snackbars are top-centre, 5-second auto-hide — the theme sets this; don't override.
- Dialogs have a `minWidth: 648px` — don't try to fight it on desktop layouts.

## Example components

### Primary action button

```tsx
import { Button, Stack } from "@mui/material";

<Stack direction="row" spacing={1}>
  <Button onClick={onCancel}>Cancel</Button>
  <Button variant="contained" color="primary" onClick={onSave}>
    Save sprint
  </Button>
</Stack>
```

### Card

```tsx
import { Box, Stack, Typography } from "@mui/material";

<Box
  sx={{
    p: 2,
    borderRadius: 1,
    bgcolor: "background.paper",
    boxShadow: 1,
    border: 1,
    borderColor: "divider",
  }}
>
  <Stack spacing={1}>
    <Typography variant="h4">Matrix progress</Typography>
    <Typography variant="body2" color="text.secondary">
      12 of 24 line items uploaded.
    </Typography>
  </Stack>
</Box>
```

## What's not in here

Component-level style overrides (DataGrid borders, dialog min-width, etc.), animation/motion tokens, the icon set, illustrations, and the Creative Editor's `--ubq-*` design tokens (a separate, self-contained system in `frontend/styles/constants.ts`). Match the system — colour, spacing, density, typography — rather than trying to replicate every pixel.
