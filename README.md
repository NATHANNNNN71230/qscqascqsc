# Wave Agency Enhancements

This folder contains a set of example components and styles showing how to
implement the enhancements requested for the Wave Agency website. The goal is to
add a custom font for headings, animate headings with a blur reveal on scroll,
overlay a gradual blur at the top of the page during scrolling, and apply a
gradient‑blind style background.

## Components

### `components/BlurText.tsx`

Wrap any heading text in this component to animate it from a blurred state
into focus as it enters the viewport. The words reveal sequentially for a
polished appearance. The component uses the
`IntersectionObserver` API and exposes a `threshold` prop to adjust when
the animation triggers.

### `components/GradualBlur.tsx`

Place this component at the top of your layout to overlay a blurred gradient
that becomes stronger as the user scrolls past the header. The `height` and
`maxBlur` props control how quickly the effect intensifies. Position can be
`top` or `bottom` depending on where you want the overlay.

## Styles

- `styles/blurText.css`: Defines the `.blur-text` classes used by
  `BlurText.tsx`. Adjust the blur radius, offsets and timing here to tweak the
  reveal effect.
- `styles/globals.css`: Imports the blur text styles, declares an
  `@font-face` rule for **ITC Garamond Stp Book Italic** (you must place the
  `.otf` file in `public/fonts/ITCGaramondStd-BookItalic.otf`), applies this
  font to all headings, and sets up a gradient‑blinds background using layered
  CSS gradients. Import this file in your root layout or `_app` component.

## Example Page

`pages/index.tsx` illustrates how to compose the `BlurText` and `GradualBlur`
components to build a hero section similar to the existing Wave Agency site.
Replace the text and layout as needed and drop these components into your
actual pages.

## Integration Steps

1. Copy the `components` and `styles` folders into your Next.js project.
2. Place your **ITC Garamond Stp Book Italic** font file in
   `public/fonts/ITCGaramondStd-BookItalic.otf` so that the `@font-face` rule
   resolves correctly.
3. Import the global styles in your root layout or `_app.tsx`:

   ```ts
   import '../styles/globals.css';
   ```

4. Replace your headings with `<BlurText text="Your heading here" />`. You can
   wrap the component in an `<h1>`/`<h2>` tag to preserve semantic structure.
5. Include `<GradualBlur />` once near the top of your layout to enable the
   scroll‑based blur overlay.
6. Commit and deploy the changes to GitHub/Vercel to see the effects live.

These snippets are intended to be straightforward to drop into an existing
Next.js site. Feel free to adjust the values (blur amount, colours, delays)
to better fit your brand.