/**
 * Which docs and blog URLs exist, without their content, so the request proxy stays tiny.
 * A unit test keeps this in sync with `docs.tsx` and `blog.tsx`.
 */
export const DOC_SLUGS: readonly string[] = [
  "getting-started",
  "layers-groups-and-masks",
  "selections",
  "painting-and-fills",
  "retouching",
  "guides-grid-and-snapping",
  "filters",
  "paths-and-the-pen-tool",
  "transform-warp-and-crop",
  "smart-objects-and-smart-filters",
  "actions-batch-colours-and-history",
  "file-formats",
  "keyboard-shortcuts",
  "privacy-and-storage",
];

/** Converter pages (`/convert/<id>`); a unit test keeps this in sync with `converters.tsx`. */
export const CONVERTER_SLUGS: readonly string[] = [
  "webp-to-png",
  "webp-to-jpg",
  "png-to-jpg",
  "jpg-to-png",
  "png-to-webp",
  "svg-to-png",
  "psd-to-png",
  "heic-to-jpg",
];

/** Blog posts and whether they are published (drafts are 404 in production). */
export const POST_SLUGS: Readonly<Record<string, "draft" | "published">> = {
  "edit-psd-online-without-uploading": "published",
  "png-vs-jpeg-vs-webp": "published",
  "layers-and-masks-explained": "published",
  "levels-and-curves-explained": "published",
  "how-to-use-the-pen-tool": "published",
  "smart-objects-explained": "published",
  "open-psd-files-with-editable-text-and-adjustments": "published",
  "record-actions-and-batch-process-images": "published",
  "remove-blemishes-and-retouch-photos-in-your-browser": "published",
  "select-align-and-distribute-several-layers": "published",
  "vibrance-color-balance-gradient-map-and-more": "published",
  "layer-styles-blend-if-and-the-image-menu": "published",
  "change-the-color-of-an-object-in-a-photo": "published",
  "rulers-guides-and-snapping-for-exact-layouts": "published",
  "convert-heic-to-jpg-without-uploading": "published",
  "fix-exposure-and-colour-with-camera-raw": "published",
  "copy-and-paint-in-perspective-with-vanishing-point": "published",
  "paragraph-text-and-custom-fonts": "published",
  "make-a-gradient-background-for-a-banner": "published",
  "blur-gallery-tilt-shift-iris-path-spin-blur": "published",
  "pixelate-or-black-out-private-info-in-screenshots": "published",
  "straighten-document-photo-picstea-vs-photoshop-gimp": "published",
  "put-a-logo-on-a-mug-with-warp": "published",
  "open-tiff-pdf-and-psb-files-in-your-browser": "published",
  "fix-red-eye-and-flash-photos-online": "published",
  "filter-gallery-and-oil-paint-explained": "published",
  "make-a-sticker-with-a-white-border": "published",
  "export-a-logo-as-svg-picstea-vs-canva": "published",
  "turn-a-photo-into-a-stencil-with-threshold": "published",
  "distort-filters-polar-coordinates-twirl-and-more": "published",
  "color-a-line-drawing-with-the-paint-bucket": "published",
  "remove-halftone-dots-with-fourier-transform": "published",
  "make-a-seamless-texture-picstea-vs-photoshop-gimp": "published",
  "add-falling-snow-to-a-photo": "published",
  "transparent-signature-png-picstea-vs-gimp": "published",
  "prepare-a-photo-for-print": "published",
  "dodge-burn-and-sponge-tools-explained": "published",
  "make-a-before-and-after-photo": "published",
  "reduce-noise-and-grain-in-a-night-photo": "published",
  "add-a-lens-flare-picstea-vs-photoshop-gimp": "published",
  "make-neon-text-with-layer-styles": "published",
  "channel-mixer-explained": "published",
  "fix-lens-distortion-picstea-vs-photoshop-gimp": "published",
  "make-a-zoom-burst-effect-with-radial-blur": "published",
  "crystallize-pointillize-mezzotint-filters-explained": "published",
  "give-a-photo-a-vintage-film-look": "published",
  "undo-history-panel-and-autosave-explained": "published",
  "make-a-sale-badge-with-star-and-custom-shapes": "published",
  "expand-contract-and-transform-a-selection": "published",
  "emboss-solarize-and-wind-filters-explained": "published",
};

/** Author pages (`/authors/<slug>`); a unit test keeps this in sync with `authors.ts`. */
export const AUTHOR_SLUGS: readonly string[] = ["siavash-ghanbari"];
