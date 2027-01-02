import type { ReactNode } from "react";
import Link from "next/link";
import { BlogFigure } from "@/components/site/BlogFigure";
import { EditorLink } from "@/components/site/EditorLink";

/**
 * Blog posts (docs/10 "Content strategy"). A post with `draft: true` is not listed, not in the
 * sitemap and returns 404 in production — posts go live only after the product owner approves
 * them. In development drafts are visible with a "Draft" badge for review.
 */

export interface BlogPost {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  /** ISO date. */
  readonly published: string;
  readonly updated?: string;
  readonly draft: boolean;
  /** Cover image under `/blog/<slug>/` for search results and social previews (1200 × 630). */
  readonly image?: string;
  readonly body: () => ReactNode;
}

export const POSTS: readonly BlogPost[] = [
  {
    slug: "edit-psd-online-without-uploading",
    title: "How to edit a PSD file online without uploading it",
    description:
      "Open and edit Photoshop files in your browser while the file stays on your computer — with layers, groups and masks intact.",
    published: "2026-10-18",
    draft: false,
    body: () => (
      <>
        <p>
          Most online editors that open PSD files work the same way: you upload the file, a server
          converts it, and you edit a copy that now lives on someone else&apos;s computer. For
          client work, unreleased designs or personal photos, that is often not acceptable.
        </p>
        <p>
          Picstea takes a different approach. It reads the PSD file inside your browser, so the file
          never leaves your device. Here is how to edit one, and what to expect.
        </p>
        <h2>Step by step</h2>
        <ol>
          <li>
            Open <EditorLink>the Picstea editor</EditorLink>.
          </li>
          <li>
            Click <strong>Open image</strong> and choose your <code>.psd</code> file, or drop it
            onto the page.
          </li>
          <li>
            The layers appear in the Layers panel with their names, groups, opacity, visibility,
            blend modes and layer masks.
          </li>
          <li>Edit as usual: move layers, paint, add adjustment layers, mask, select.</li>
          <li>
            Save it back with <strong>File → Export As… → PSD</strong>, or export a PNG, JPEG, WebP
            or PDF.
          </li>
        </ol>
        <h2>What comes across</h2>
        <p>
          Picstea supports 8-bit RGB and greyscale PSD files — the most common kind. Pixel layers,
          groups, layer names, opacity, visibility, blend modes and layer masks are kept. Text
          layers stay editable, and adjustment layers, shapes, smart objects, vector and clipping
          masks and common layer styles open as their Picstea equivalents.
        </p>
        <h2>What changes</h2>
        <p>
          Some Photoshop features have no equivalent yet. Rather than changing them silently,
          Picstea lists them when the file opens:
        </p>
        <ul>
          <li>
            Selective Color and Color Lookup adjustments, warped text and Photoshop smart filters
            keep their look as pixels; Photoshop pattern images become built-in patterns.
          </li>
          <li>PSB, 16/32-bit and CMYK files cannot be opened yet.</li>
        </ul>
        <h2>Why it can work without a server</h2>
        <p>
          Modern browsers can decode images, run code in background threads and store data locally.
          Picstea reads the PSD format itself, inside the page, and keeps projects in your
          browser&apos;s storage. The editor is not even allowed to send document data anywhere: the
          browser enforces that.
        </p>
        <p>
          <EditorLink>Open a PSD in Picstea</EditorLink> — no account, no upload.
        </p>
      </>
    ),
  },
  {
    slug: "png-vs-jpeg-vs-webp",
    title: "PNG vs JPEG vs WebP: which format to use?",
    description:
      "A practical guide to choosing between PNG, JPEG and WebP: transparency, file size, quality and where each format works best.",
    published: "2026-10-18",
    draft: false,
    body: () => (
      <>
        <p>
          Short answer: use <strong>JPEG</strong> for photos when you need the widest compatibility,{" "}
          <strong>PNG</strong> for graphics, screenshots and anything that needs crisp edges or
          transparency without loss, and <strong>WebP</strong> for the web when you want small files
          — with or without transparency.
        </p>
        <h2>The differences at a glance</h2>
        <table>
          <thead>
            <tr>
              <th scope="col"></th>
              <th scope="col">PNG</th>
              <th scope="col">JPEG</th>
              <th scope="col">WebP</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Compression</th>
              <td>Lossless</td>
              <td>Lossy</td>
              <td>Lossy or lossless</td>
            </tr>
            <tr>
              <th scope="row">Transparency</th>
              <td>Yes</td>
              <td>No</td>
              <td>Yes</td>
            </tr>
            <tr>
              <th scope="row">Best for</th>
              <td>Graphics, logos, screenshots</td>
              <td>Photos, maximum compatibility</td>
              <td>Web images of all kinds</td>
            </tr>
            <tr>
              <th scope="row">File size</th>
              <td>Larger for photos</td>
              <td>Small for photos</td>
              <td>Usually smallest</td>
            </tr>
          </tbody>
        </table>
        <h2>PNG</h2>
        <p>
          PNG never throws away detail. Every save is identical to the original, which makes it
          ideal for screenshots, interface graphics, logos and text. It supports full transparency.
          The downside: photos saved as PNG are often several times larger than as JPEG.
        </p>
        <h2>JPEG</h2>
        <p>
          JPEG discards detail your eye is unlikely to notice, which makes photos small. At high
          quality settings the loss is hard to see; at low settings you get blocky artefacts,
          especially around sharp edges and text. JPEG has no transparency — transparent areas
          become a solid colour, usually white.
        </p>
        <h2>WebP</h2>
        <p>
          WebP can be lossy like JPEG or lossless like PNG, and supports transparency in both modes.
          For the same visual quality it is usually smaller than either. All current major browsers
          support it, but some older software and some upload forms still don&apos;t.
        </p>
        <h2>A simple rule of thumb</h2>
        <ul>
          <li>Sharing a photo anywhere, by email or upload form: JPEG.</li>
          <li>A logo, screenshot or graphic with text: PNG.</li>
          <li>Images for your own website: WebP.</li>
          <li>Anything you will keep editing: keep the original project, not a flattened image.</li>
        </ul>
        <p>
          In Picstea, <strong>File → Export As…</strong> offers all three. The quality slider for
          JPEG and WebP lets you trade size against detail, and the image is created on your device.{" "}
          <EditorLink>Try it in the editor</EditorLink>.
        </p>
      </>
    ),
  },
  {
    slug: "layers-and-masks-explained",
    title: "Layers and masks explained",
    description:
      "What layers, blend modes, adjustment layers and layer masks are, and how they let you edit images without destroying the original.",
    published: "2026-10-18",
    draft: false,
    body: () => (
      <>
        <p>
          Layers are what separate a real image editor from a simple photo app. They let you change
          one part of an image without touching the rest — and change your mind later.
        </p>
        <h2>Layers: sheets of glass</h2>
        <p>
          Think of layers as sheets of glass stacked on top of each other. Each holds part of the
          image: a photo, some text, a shape. Where a sheet is transparent you see through to the
          ones below. Reordering the sheets changes what covers what.
        </p>
        <h2>Opacity and blend modes</h2>
        <p>
          A layer&apos;s <strong>opacity</strong> makes the whole sheet see-through.
          <strong> Blend modes</strong> change how its colours mix with what is below: Multiply
          darkens (great for shadows), Screen lightens, Overlay adds contrast.
        </p>
        <h2>Adjustment layers: changes you can undo any time</h2>
        <p>
          An adjustment layer doesn&apos;t contain pixels. It changes the colours of everything
          below it — brightness, hue, saturation, black and white — without altering the original
          pixels. Hide or delete it and the original is back, untouched.
        </p>
        <h2>Masks: hide without erasing</h2>
        <p>
          A mask decides which parts of a layer are visible. Paint black on the mask to hide, white
          to reveal, grey for something in between. Unlike the eraser, nothing is lost: paint white
          again and it comes back. Masks on adjustment layers let you apply an adjustment to just
          one area, such as brightening only a face.
        </p>
        <h2>Groups</h2>
        <p>
          Groups collect layers into folders. Moving a group moves everything in it, and a group can
          have its own opacity, blend mode and mask.
        </p>
        <h2>Try it</h2>
        <ol>
          <li>
            Open a photo in <EditorLink>Picstea</EditorLink>.
          </li>
          <li>Choose Layer → New Adjustment Layer → Black &amp; White.</li>
          <li>Click the adjustment layer&apos;s mask thumbnail and paint black over one object.</li>
          <li>That object is in colour again; everything else stays black and white.</li>
        </ol>
        <p>
          Read more in the <Link href="/docs/layers-groups-and-masks">layers documentation</Link>.
        </p>
      </>
    ),
  },
  {
    slug: "levels-and-curves-explained",
    title: "Levels and Curves: fix brightness and contrast",
    description:
      "What Levels and Curves do, when to use which, and how to correct a dull or dark photo with them — without changing the original pixels.",
    published: "2026-10-18",
    draft: false,
    body: () => (
      <>
        <p>
          Brightness and contrast sliders are blunt: they move every tone by the same amount. Levels
          and Curves let you decide which tones change and by how much. They are the two tools
          photographers reach for first when a picture looks flat, dark or washed out.
        </p>
        <h2>Levels: set the black point, white point and midtones</h2>
        <p>
          Levels shows a histogram — how many pixels there are at each brightness, from black on the
          left to white on the right. A dull photo often has a histogram that doesn&apos;t reach
          either end.
        </p>
        <ul>
          <li>
            Move <strong>Input black</strong> to where the histogram starts: those pixels become
            pure black.
          </li>
          <li>
            Move <strong>Input white</strong> to where it ends: those become pure white. The tones
            in between stretch to fill the full range, and contrast improves.
          </li>
          <li>
            <strong>Gamma</strong> brightens or darkens the midtones without moving black and white.
          </li>
          <li>
            <strong>Output black and white</strong> do the opposite — they compress the range, for a
            faded, matte look.
          </li>
        </ul>
        <h2>Curves: control every tone</h2>
        <p>
          Curves draws a line from dark (bottom left) to light (top right). Bending it changes
          tones: lift a point and those tones get brighter, lower it and they get darker.
        </p>
        <ul>
          <li>
            <strong>S-curve</strong>: lower a point in the shadows and raise one in the highlights
            for punchier contrast.
          </li>
          <li>
            <strong>Lift the bottom-left end</strong> for faded blacks.
          </li>
          <li>
            <strong>One channel at a time</strong>: switch to Red, Green or Blue to remove a colour
            cast — for example, lower the blue curve slightly to warm up a cold photo.
          </li>
        </ul>
        <h2>Why adjustment layers</h2>
        <p>
          In Picstea, Levels and Curves are adjustment layers. They change how the image looks, not
          its pixels: hide the layer to compare, change the settings later, or paint on its mask to
          apply the correction to only part of the image.
        </p>
        <h2>Try it</h2>
        <ol>
          <li>
            Open a photo in <EditorLink>Picstea</EditorLink>.
          </li>
          <li>
            Choose Layer → New Adjustment Layer → Levels and drag the black and white inputs to the
            ends of the histogram.
          </li>
          <li>Add Layer → New Adjustment Layer → Curves above it and make a gentle S-curve.</li>
          <li>Toggle the layers&apos; eye icons to compare before and after.</li>
        </ol>
        <p>
          Everything happens in your browser — the photo is never uploaded. Read more in the{" "}
          <Link href="/docs/layers-groups-and-masks">layers documentation</Link>.
        </p>
      </>
    ),
  },
  {
    slug: "how-to-use-the-pen-tool",
    title: "How to use the Pen tool for shapes and cut-outs",
    description:
      "A practical introduction to the Pen tool: corner and curve points, closing a path, editing it, and turning it into a shape, a selection or a vector mask.",
    published: "2026-10-18",
    draft: false,
    body: () => (
      <>
        <p>
          The Pen tool has a reputation for being hard. It isn&apos;t — it just works differently
          from a brush. Instead of painting pixels, you place points and the editor draws perfectly
          smooth lines between them. Once you have the outline, you can use it for almost anything.
        </p>
        <h2>Two kinds of points</h2>
        <ul>
          <li>
            <strong>Click</strong> to place a corner point. Straight lines connect corner points.
          </li>
          <li>
            <strong>Click and drag</strong> to place a smooth point. The direction you drag sets the
            direction of the curve, and the distance sets how strongly it bends.
          </li>
        </ul>
        <p>
          A good habit: use as few points as you can, and put smooth points at the widest part of a
          curve rather than at its ends.
        </p>
        <h2>Close it, then fix it</h2>
        <p>
          Click the first point to close the path. It rarely comes out perfect the first time —
          that&apos;s expected. Switch to the Direct Selection tool (A) and drag points or their
          handles until the outline sits exactly where you want it. Alt-click a point to switch it
          between corner and smooth.
        </p>
        <h2>What to do with a path</h2>
        <ul>
          <li>
            <strong>A shape</strong>: in Shape mode the path becomes a filled shape layer that stays
            sharp at any size.
          </li>
          <li>
            <strong>A cut-out</strong>: in Path mode, trace around an object, then press
            Cmd/Ctrl+Enter to turn the path into a selection with clean edges.
          </li>
          <li>
            <strong>A mask</strong>: Layer → Vector Mask → Add Vector Mask from Path hides
            everything outside the outline, without deleting anything.
          </li>
        </ul>
        <h2>Try it</h2>
        <ol>
          <li>
            Open a photo in <EditorLink>Picstea</EditorLink> and press P.
          </li>
          <li>Choose Path in the options bar and click around an object, closing the path.</li>
          <li>Press A and adjust the points, then press Cmd/Ctrl+Enter.</li>
          <li>Press Cmd/Ctrl+J to copy the object to its own layer.</li>
        </ol>
        <p>
          Read more in <Link href="/docs/paths-and-the-pen-tool">Paths and the Pen tool</Link>.
          Everything happens in your browser — nothing is uploaded.
        </p>
      </>
    ),
  },
  {
    slug: "smart-objects-explained",
    title: "Smart objects: scale without losing quality",
    description:
      "Why resizing pixels loses detail, how smart objects avoid it, and how smart filters let you change your mind later.",
    published: "2026-10-18",
    draft: false,
    body: () => (
      <>
        <p>
          Shrink a photo to place it in a layout, then decide it should be bigger after all — and it
          comes back blurry. That&apos;s because resizing pixels throws detail away. Smart objects
          solve this.
        </p>
        <h2>What a smart object is</h2>
        <p>
          A smart object is a layer that keeps its original contents inside it. When you scale,
          rotate or flip it, the editor draws it again from that original at the new size, instead
          of stretching pixels that were already resized. You can scale it down to 10% and back to
          100% and it looks exactly like it did.
        </p>
        <h2>Smart filters: effects you can undo any time</h2>
        <p>
          Filters normally change pixels for good. On a smart object, a filter becomes a smart
          filter: it sits on top of the contents. You can switch it off to compare, change its
          settings later, reorder several filters or delete one — the original is never touched.
        </p>
        <h2>Edit the contents</h2>
        <p>
          Double-click a smart object to open its contents in their own tab. Change anything, save,
          and every place that smart object appears updates.
        </p>
        <h2>Try it</h2>
        <ol>
          <li>
            In <EditorLink>Picstea</EditorLink>, choose File → Place → Place Embedded… and pick a
            photo.
          </li>
          <li>Scale it down with the Move tool, then scale it back up — it stays sharp.</li>
          <li>
            Add Filter → Blur → Gaussian Blur, then hide or change it in the Properties panel.
          </li>
        </ol>
        <p>
          More in{" "}
          <Link href="/docs/smart-objects-and-smart-filters">Smart objects and smart filters</Link>.
          As always, nothing leaves your device.
        </p>
      </>
    ),
  },
  {
    slug: "open-psd-files-with-editable-text-and-adjustments",
    title: "Open PSDs with editable text and adjustments",
    description:
      "Picstea opens Photoshop files with their structure intact: editable text, adjustment layers, shapes, smart objects, vector masks and layer styles.",
    published: "2026-10-18",
    draft: false,
    body: () => (
      <>
        <p>
          A PSD is more than its pixels. The value is in the structure: text you can still change,
          adjustments you can still tweak, shapes that stay sharp. Picstea now keeps much more of
          that structure when it opens a Photoshop file — still entirely in your browser.
        </p>
        <h2>What opens editable</h2>
        <ul>
          <li>
            <strong>Text layers</strong> open as text you can edit, with their size, colour, bold
            and italic, alignment and spacing. Fonts are matched to common fonts, so give the layout
            a quick check.
          </li>
          <li>
            <strong>Adjustment layers</strong> — Levels, Curves, Brightness/Contrast,
            Hue/Saturation, Exposure, Invert, Posterize, Threshold and Black &amp; White.
          </li>
          <li>
            <strong>Shape and fill layers</strong> become path shapes and colour fills.
          </li>
          <li>
            <strong>Smart objects</strong> with embedded images or PSDs open as smart objects —
            double-click to edit their contents.
          </li>
          <li>
            <strong>Vector masks and clipping masks</strong> stay masks.
          </li>
          <li>
            <strong>Layer styles</strong>: drop shadow, outer glow, stroke and colour overlay.
          </li>
        </ul>
        <h2>And back again</h2>
        <p>
          Exported PSDs now keep adjustment layers, vector masks and clipping masks, so a file can
          go back to Photoshop without being flattened.
        </p>
        <h2>What still changes</h2>
        <p>
          Some Photoshop features don&apos;t have a Picstea equivalent yet — for example Selective
          Color, satin styles or warped text. Those layers keep their look as pixels, and Picstea
          lists exactly what changed when the file opens.
        </p>
        <p>
          <EditorLink>Open a PSD in Picstea</EditorLink> — no account, no upload. Details are in{" "}
          <Link href="/docs/file-formats">file formats</Link>.
        </p>
      </>
    ),
  },
  {
    slug: "record-actions-and-batch-process-images",
    title: "Record actions and batch-process images",
    description:
      "Picstea can now record a sequence of edits and replay it on any image — or on a whole folder of photos at once — without uploading anything.",
    published: "2026-10-18",
    draft: false,
    body: () => (
      <>
        <p>
          Resizing a product shot, adding the same adjustment, blurring the same corner: some edits
          are the same every time. Picstea can now record them once and replay them — on one image
          or on a hundred.
        </p>
        <h2>Record once</h2>
        <p>
          Open the Actions panel, choose New… and start editing. Filters, adjustment layers,
          selections, fills, new layers, flips, alignment and crops are recorded with their
          settings. Choose Stop when you&apos;re done; you can see every step and remove the ones
          you don&apos;t want.
        </p>
        <h2>Play anywhere</h2>
        <p>
          Select the action and choose Play. The whole action is a single step in the History panel,
          so one Undo takes it back.
        </p>
        <h2>Batch a whole folder</h2>
        <p>
          File → Automate → Batch… applies an action to many files at once and saves the results as
          one ZIP file — PNG, JPEG or WebP. Everything happens in your browser tab: the photos are
          not uploaded and not stored.
        </p>
        <h2>Also new</h2>
        <ul>
          <li>
            A colour picker with a saturation/brightness field, a hue slider and exact Hex, RGB and
            HSB values.
          </li>
          <li>A Swatches panel for your own colours.</li>
          <li>A History panel to jump back to any step — and forward again.</li>
        </ul>
        <p>
          <EditorLink>Try it in Picstea</EditorLink> — no account needed. The details are in{" "}
          <Link href="/docs/actions-batch-colours-and-history">
            Actions, batch processing, colours and history
          </Link>
          .
        </p>
      </>
    ),
  },
  {
    slug: "remove-blemishes-and-retouch-photos-in-your-browser",
    title: "Remove blemishes and retouch photos online",
    description:
      "Picstea now has a Clone Stamp, Healing Brush, Dodge and Burn, Sponge, Blur, Sharpen and Smudge — classic retouching tools that run entirely in your browser.",
    published: "2026-10-18",
    draft: false,
    body: () => (
      <>
        <p>
          A speck of dust on a product shot, a power line across the sky, a blemish in a portrait:
          small distractions that take seconds to fix with the right tool. Picstea now has those
          tools — and like everything else in Picstea, your photos never leave your device.
        </p>
        <h2>Heal it</h2>
        <p>
          Choose the Healing Brush (J), Alt-click on a clean area nearby and paint over the blemish.
          When you let go, the patch takes on the colour and brightness of its new surroundings
          while keeping the texture you copied, so it blends in.
        </p>
        <h2>Clone it</h2>
        <p>
          The Clone Stamp (S) copies exactly, which is what you want for removing an object or
          duplicating a detail. With Sample set to All layers you can clone onto an empty layer and
          keep the original photo untouched.
        </p>
        <h2>Shape the light</h2>
        <p>
          Dodge and Burn (O) lighten or darken just where you paint — shadows, midtones or
          highlights. Sponge adds or removes colour. Blur, Sharpen and Smudge (R) soften, crisp up
          or push pixels around.
        </p>
        <p>
          <EditorLink>Open a photo in Picstea</EditorLink> and try them — no account, no upload. The
          details are in <Link href="/docs/retouching">Retouching</Link>.
        </p>
      </>
    ),
  },
  {
    slug: "select-align-and-distribute-several-layers",
    title: "Select, align and distribute several layers",
    description:
      "Picstea now lets you select several layers, move and transform them together, scale and rotate whole groups, and align or distribute them evenly.",
    published: "2026-10-18",
    draft: false,
    body: () => (
      <>
        <p>
          Laying out a banner, a product grid or a social post means arranging many things at once.
          Until now Picstea worked on one layer at a time. Now you can select as many as you like.
        </p>
        <h2>Select several layers</h2>
        <p>
          Cmd-click (Ctrl-click) layers in the Layers panel to add them, Shift-click to select a
          range, or press Cmd/Ctrl+Alt+A to select them all. On the canvas, Shift-click with the
          Move tool adds the layer under the pointer.
        </p>
        <h2>Move, scale and rotate together</h2>
        <p>
          The selected layers get one frame: drag inside to move them, drag a handle to scale, or
          drag outside a corner to rotate. The same frame appears on a group, so a whole group can
          now be scaled and rotated too. Flip, group, duplicate and delete work on the whole
          selection — and each is a single undo step.
        </p>
        <h2>Align and distribute</h2>
        <p>
          Line layers up by their edges or centres, or spread three or more of them evenly — by
          centre or with equal gaps — from the Layer menu, the Move tool&apos;s options bar or the
          Properties panel.
        </p>
        <p>
          <EditorLink>Try it in Picstea</EditorLink> — free, no account, nothing uploaded. More in{" "}
          <Link href="/docs/layers-groups-and-masks">Layers, groups and masks</Link>.
        </p>
      </>
    ),
  },
  {
    slug: "vibrance-color-balance-gradient-map-and-more",
    title: "Vibrance, Color Balance, Gradient Map and more",
    description:
      "Five new adjustment layers — Vibrance, Color Balance, Photo Filter, Channel Mixer and Gradient Map — plus inner shadow, bevel and gradient overlay effects.",
    published: "2026-10-18",
    draft: false,
    body: () => (
      <>
        <p>
          Colour is where a photo gets its mood. Picstea now has the adjustment layers photographers
          and designers reach for most often after Levels and Curves — all non-destructive, all
          running in your browser.
        </p>
        <h2>Five new adjustments</h2>
        <ul>
          <li>
            <strong>Vibrance</strong> lifts muted colours while leaving already vivid ones (and
            skin) mostly alone.
          </li>
          <li>
            <strong>Color Balance</strong> shifts shadows, midtones and highlights separately — cool
            shadows and warm highlights in a few clicks.
          </li>
          <li>
            <strong>Photo Filter</strong> works like a coloured lens filter, warming or cooling the
            whole image.
          </li>
          <li>
            <strong>Channel Mixer</strong> rebuilds each colour channel from the others, and makes
            precise black-and-white conversions.
          </li>
          <li>
            <strong>Gradient Map</strong> maps the image&apos;s tones onto any gradient — duotones,
            colour grades and glow effects.
          </li>
        </ul>
        <h2>Three new layer styles</h2>
        <p>
          Inner shadow, bevel and gradient overlay join drop shadow, glow, stroke and colour overlay
          in the Properties panel.
        </p>
        <h2>Better PSD round trips</h2>
        <p>
          Photoshop files that use these adjustments and styles now open with them editable instead
          of baked into the pixels.
        </p>
        <p>
          <EditorLink>Try them in Picstea</EditorLink> — free, no account, nothing uploaded.
        </p>
      </>
    ),
  },
  {
    slug: "layer-styles-blend-if-and-the-image-menu",
    title: "Layer styles, Blend If and the Image menu",
    description:
      "Photoshop's full Layer Style dialog, Blend If sliders and a complete Image menu — Image Size, Canvas Size, rotation and Auto Tone — free and private.",
    published: "2026-10-19",
    draft: false,
    body: () => (
      <>
        <p>
          This release brings three things people coming from Photoshop or Photopea reach for every
          day: the full Layer Style dialog, Blend If, and an Image menu that sizes, rotates and
          tidies the whole picture. As always, everything runs in your browser and your images stay
          on your device.
        </p>

        <h2>The full Layer Style dialog</h2>
        <p>
          Double-click a layer (or choose Layer → Layer Style → Blending Options…) to open it. On
          the left are all ten effects Photoshop has: Bevel and Emboss with Contour and Texture,
          Stroke, Inner Shadow, Inner Glow, Satin, Color, Gradient and Pattern Overlay, Outer Glow
          and Drop Shadow. A preview swatch on the right shows the style as you change it.
        </p>
        <ul>
          <li>
            <strong>Every option you know.</strong> Each effect has its own blend mode and opacity,
            plus spread or choke, size, noise, contour and anti-aliasing. Gradients come in linear,
            radial, angle, reflected and diamond styles, with perceptual or linear colour blending.
            Strokes can sit inside, centred on or outside the edge, in a colour or a gradient.
          </li>
          <li>
            <strong>More than one of an effect.</strong> The + next to Drop Shadow, Inner Shadow,
            Stroke, Color Overlay and Gradient Overlay adds another copy, so a double outline or a
            soft shadow under a hard one takes seconds. The arrows under the list reorder them.
          </li>
          <li>
            <strong>Global light.</strong> Tick Use Global Light and every shadow and bevel in the
            document follows one angle; change it once and they all move.
          </li>
          <li>
            <strong>Fill opacity.</strong> Under Blending Options, Fill fades a layer&apos;s own
            pixels but not its effects — set it to 0 for a stroke-only outline or a glass look.
          </li>
          <li>
            <strong>Saved styles.</strong> New Style… keeps a style in your browser; the Styles page
            applies it to any other layer, next to a few built-in ones such as Neon, Gold and Glass.
          </li>
        </ul>
        <p>
          Photoshop files keep their layer styles when you open them in Picstea, including every
          copy and option (Photoshop&apos;s own pattern images become the closest built-in pattern).
          Bevel, satin and texture are drawn closely to Photoshop&apos;s, not pixel for pixel. See{" "}
          <Link href="/docs/layers-groups-and-masks">layers, groups and masks</Link> for the
          details.
        </p>

        <h2>Blend If: hide pixels by brightness</h2>
        <p>
          Blend If, also in Blending Options, hides a layer&apos;s pixels depending on how bright
          they are — or how bright the pixels underneath are. It is the quickest way to put a
          texture only on the darks of a photo, drop a logo onto a wall without its white
          background, or let clouds show through a sky replacement.
        </p>
        <ol>
          <li>
            Drag the white slider of <strong>This Layer</strong> to the left to hide the
            layer&apos;s brightest pixels, or the black slider to the right to hide its darkest.
          </li>
          <li>
            Use <strong>Underlying Layer</strong> instead to show the layer only where the image
            below is dark (or light).
          </li>
          <li>
            Hold Alt (Option) while dragging a slider to split it into two halves: pixels between
            the halves fade gradually instead of switching off at once.
          </li>
        </ol>
        <p>
          The Blend If menu works on grey or on the red, green or blue channel alone, and the R, G,
          and B checkboxes above it limit which colour channels the layer changes at all.
        </p>

        <h2>A complete Image menu</h2>
        <ul>
          <li>
            <strong>Image Size…</strong> scales the whole picture. Pixel layers keep their original
            pixels and are drawn at the new size, so making an image smaller and then larger again
            loses nothing; text and shapes stay sharp.
          </li>
          <li>
            <strong>Canvas Size…</strong> adds or removes room around the image without scaling it.
            Pick one of nine anchors to choose where the new space goes, or tick Relative to type
            how much to add.
          </li>
          <li>
            <strong>Image Rotation</strong> turns the canvas 90° either way or 180°, or flips it,
            with every layer, mask, path and guide.
          </li>
          <li>
            <strong>Trim…</strong> crops away transparent edges or edges of one colour;{" "}
            <strong>Reveal All</strong> grows the canvas to show layers that reach past it.
          </li>
          <li>
            <strong>Auto Tone, Auto Contrast and Auto Color</strong> fix a flat or tinted photo in
            one click. Unlike in Photoshop, each adds a Levels adjustment layer, so you can still
            tweak or delete the result.
          </li>
          <li>
            <strong>Duplicate</strong> opens a copy of the document in a new tab, for trying an idea
            without touching the original.
          </li>
        </ul>

        <h2>Menus that fit on the screen</h2>
        <p>
          Related commands now live in submenus — Layer → New, Arrange and Align, filters grouped by
          kind, View → Guides — so no menu needs scrolling. Point at an item marked › or press Arrow
          Right to open it. There are new commands too: Edit → Copy Merged and Stroke…, Select →
          Grow and Similar, and a Window menu that brings any panel forward. The{" "}
          <Link href="/docs/getting-started">getting started guide</Link> walks through the
          workspace.
        </p>

        <p>
          <EditorLink>Try it in Picstea</EditorLink> — free, no account, nothing uploaded.
        </p>
      </>
    ),
  },
  {
    slug: "change-the-color-of-an-object-in-a-photo",
    title: "How to change the colour of an object in a photo",
    description:
      "Recolour a jacket, car or wall in your browser: select it with Color Range, shift its hue with a clipped Hue/Saturation layer, and check it with Color Sampler.",
    published: "2026-11-08",
    draft: false,
    body: () => (
      <>
        <p>
          To change the colour of one thing in a photo, select that colour, copy it to its own
          layer, and shift its hue with an adjustment layer clipped to the copy. In Picstea that
          means <strong>Select → Color Range…</strong>, then{" "}
          <strong>Layer → New → Layer via Copy</strong>, then a Hue/Saturation adjustment layer with{" "}
          <strong>Layer → Create Clipping Mask</strong>. The shading and texture stay as they were
          because only the hue moves. For small areas there is also the Color Replacement tool,
          which paints a new colour over the old one. Everything happens in your browser, and the
          photo stays on your device.
        </p>
        <p>The example below follows one photo: someone in a red jacket, which we want blue.</p>

        <h2>How do I select only the red parts?</h2>
        <p>
          Open the photo in <EditorLink>Picstea</EditorLink> (drop it on the window or use{" "}
          <strong>File → Open Image…</strong>). Pick the Eyedropper (I) and click a typical part of
          the jacket, not a highlight or the darkest fold. That sets the foreground colour, and
          Color Range starts from the foreground colour.
        </p>
        <p>
          Now choose <strong>Select → Color Range…</strong>. The dialog has three settings:
        </p>
        <ul>
          <li>
            <strong>Colour</strong>, already set to the red you picked. You can change it here too.
          </li>
          <li>
            <strong>Fuzziness</strong>, from 0 to 255 and 40 by default. Pixels within half the
            fuzziness of the colour are fully selected, and pixels further away are selected less
            and less until the full value, so the edge of the selection is soft.
          </li>
          <li>
            <strong>Sample all layers</strong>, on by default. Untick it to look only at the active
            layer.
          </li>
        </ul>
        <p>
          While the dialog is open, marching ants show what would be selected, and a line under the
          slider gives the size of the selected area or says &quot;Nothing matches&quot;. Raise
          Fuzziness until the shadowed folds are in, and stop before the skin or a red sign in the
          background joins them. Click OK.
        </p>
        <p>
          Color Range checks every pixel in the image, including ones nowhere near the jacket. If
          something else in the frame is the same red, it gets selected too, and you remove it in
          the next step. Each run of Color Range replaces the current selection.
        </p>

        <h2>How do I clean up the selection?</h2>
        <p>
          Use the Lasso (L) to fix the leftovers. Hold Alt while you draw around the stray red sign
          to subtract it, or hold Shift and draw around a missed patch to add it. Under{" "}
          <strong>Select → Modify</strong> there are <strong>Feather…</strong> (Shift+F6) to soften
          the edge further, and <strong>Expand…</strong> and <strong>Contract…</strong> to grow or
          shrink it by a few pixels. <strong>Select → Grow</strong> adds neighbouring pixels of a
          similar colour, and <strong>Select → Similar</strong> adds matching pixels anywhere in the
          image; both use the Magic Wand&apos;s tolerance. The{" "}
          <Link href="/docs/selections">Selections guide</Link> covers every selection tool.
        </p>

        <h2>How do I change the colour and keep the shading?</h2>
        <p>
          With the photo layer active and the selection still on, press Cmd/Ctrl+J or choose{" "}
          <strong>Layer → New → Layer via Copy</strong>. The selected pixels go to a new layer
          called &quot;… copy&quot; above the photo, and the original stays untouched underneath.
        </p>
        <p>
          Next choose <strong>Layer → New Adjustment Layer → Hue/Saturation…</strong>. The new layer
          appears above the copy, and its settings are in the Properties panel. On its own it would
          change the whole photo, so choose <strong>Layer → Create Clipping Mask</strong>{" "}
          (Cmd/Ctrl+Alt+G). The adjustment is indented with ↳ in the Layers panel and now only
          affects the jacket copy.
        </p>
        <p>
          Drag <strong>Hue</strong> (−180 to 180) until the red turns the blue you want. Leave{" "}
          <strong>Lightness</strong> at 0 if you want the folds and highlights to keep their
          contrast, and use <strong>Saturation</strong> (−100 to 100) for a softer or stronger blue.
          Since this is an adjustment layer, you can come back and change the numbers later, hide it
          to compare, or paint on its mask to take the effect off a button or zip. The{" "}
          <Link href="/docs/layers-groups-and-masks">layers, groups and masks guide</Link> explains
          clipping in more detail.
        </p>
        <p>
          One limit: Hue only rotates colours that have some saturation. White, black and grey have
          none, so a white car stays white whatever Hue says. Picstea&apos;s Hue/Saturation has no
          Colorize option, so for neutral objects use the Color Replacement tool below.
        </p>

        <h2>When is the Color Replacement tool the better choice?</h2>
        <p>
          The Color Replacement tool is a brush. It shares a toolbar slot with the Brush and Pencil:
          right-click or hold the Brush button, or press Shift+B to cycle to it. The colour under
          your first dab is the one it replaces. Pixels within the <strong>Tolerance</strong> (0 to
          255, 60 by default) take the hue and saturation of the foreground colour and keep their
          own lightness, so shading survives. The options bar also has Size and Hardness.
        </p>
        <p>
          It suits small or awkward areas, like a logo on a mug or a single stripe, and it works on
          a grey or white object, since the saturation comes from the foreground colour. It changes
          the pixels directly and works on pixel layers only, so make a copy first (Cmd/Ctrl+J with
          no selection duplicates the layer). Each stroke is one undo step, and if a selection is
          active the stroke stays inside it. The other brush-style tools are in the{" "}
          <Link href="/docs/retouching">Retouching guide</Link>.
        </p>

        <h2>How do I check the new colour is right?</h2>
        <p>
          If the jacket has to match a brand colour or another photo, use the Color Sampler. It sits
          with the Eyedropper (Shift+I cycles to it). Click to place up to four sample points; the
          options bar lists each one as R, G, B and a hex code, and the readings update as you move
          the Hue slider. Drag a point to move it, Alt-click it to remove it, or press Clear. The
          points are a working aid and are not saved with the image.
        </p>

        <h2>How does this compare with Photoshop?</h2>
        <p>
          Photoshop&apos;s <strong>Select → Color Range</strong> does more than Picstea&apos;s. It
          can sample several colours with Shift and Alt, has Localized Color Clusters to keep the
          selection to nearby areas, and has Skin Tones and Out of Gamut presets. Adobe&apos;s own
          recolouring method also uses a Hue/Saturation adjustment layer, and there a selection
          turns straight into the adjustment layer&apos;s mask; it also has a Colorize option for
          colours that tint the result.
        </p>
        <p>
          In Picstea a new adjustment layer comes with a mask that shows everything, which is why
          this guide copies the jacket to its own layer and clips the adjustment to it. The result
          is the same kind of non-destructive edit. If you are weighing the two editors for other
          work, the <Link href="/photoshop-alternative">Photoshop alternative page</Link> compares
          them feature by feature.
        </p>

        <h2>How do I save the result?</h2>
        <p>
          <strong>File → Export As…</strong> writes a PNG, JPEG or WebP of the finished image, and
          the same dialog can write a layered PSD. To keep everything editable in Picstea, use{" "}
          <strong>File → Save Project As…</strong> for a .picstea file.
        </p>

        <h2>Questions people ask</h2>
        <h3>Can I change a colour without making a selection?</h3>
        <p>
          Yes, with the Color Replacement tool. It only changes pixels close to the colour under
          your first dab, so you can brush over the edges of an object and nearby colours that are
          different enough are left alone.
        </p>
        <h3>Why did part of the background change colour too?</h3>
        <p>
          Color Range selects matching colours across the whole image. Subtract the extra areas with
          the Lasso while holding Alt, or lower Fuzziness and run it again.
        </p>
        <h3>Can I recolour a white or black object?</h3>
        <p>
          Hue/Saturation can&apos;t, because those colours have no hue to rotate. The Color
          Replacement tool can, since it takes the hue and saturation from your foreground colour.
        </p>
        <h3>Is my photo uploaded anywhere?</h3>
        <p>
          No. Picstea runs in your browser, and opening, editing and exporting all happen on your
          device.
        </p>
        <p>
          <EditorLink>Open a photo in Picstea</EditorLink> and try it on something you want in a
          different colour.
        </p>
      </>
    ),
  },
  {
    slug: "rulers-guides-and-snapping-for-exact-layouts",
    title: "Rulers, guides and snapping for exact layouts",
    description:
      "Use rulers, guides, the grid, snapping and the Ruler tool in Picstea to straighten a photo and place text on exact margins, with notes on Photoshop and Canva.",
    published: "2026-11-09",
    draft: false,
    body: () => (
      <>
        <p>
          To place things exactly in Picstea, turn on the rulers with{" "}
          <strong>View → Show → Rulers</strong> (Cmd/Ctrl+R), drag guides out of them where your
          margins go, and leave <strong>View → Snap</strong> on so layers, selections, shapes and
          the crop box jump to those guides as you drag. A grid from{" "}
          <strong>View → Grid Size…</strong> gives you an even pattern to snap to, and the Ruler
          tool measures distances and angles, which is how you find out how far a crooked photo
          needs to turn. None of these marks are saved into the exported image. The whole thing runs
          in your browser, so your photo never leaves your device.
        </p>
        <p>
          The example here is a 1080 × 1350 Instagram portrait post: a beach photo with a slightly
          tilted horizon, a headline and a small logo, both kept 60 pixels from the edges.
        </p>

        <h2>How do I set up the canvas and the rulers?</h2>
        <p>
          In <EditorLink>Picstea</EditorLink>, choose <strong>File → New…</strong> and pick{" "}
          <strong>Instagram portrait</strong> from the Social sizes (1080 × 1350 px). Bring the
          photo in with <strong>File → Place Image as Layer…</strong>.
        </p>
        <p>
          Now press Cmd/Ctrl+R. Rulers appear along the top and left of the canvas, measured in
          document pixels. The tick spacing changes with the zoom so the labels stay readable, and a
          marker on each ruler follows the pointer. Rulers are off by default. Picstea remembers
          this choice, and the grid and snap settings, in your browser.
        </p>

        <h2>How do I straighten a tilted photo?</h2>
        <p>
          The Ruler tool sits in the same toolbar slot as the Eyedropper and Color Sampler. Press
          Shift+I until it&apos;s active, or right-click or hold the Eyedropper button to pick it.
          Drag along the horizon from left to right. The options bar shows six readings: X and Y for
          the start point, W and H for the horizontal and vertical distance, A for the angle and L
          for the length in pixels. The angle is counted counter-clockwise, as in Photoshop, so a
          horizon that rises to the right gives a positive number. Hold Shift to lock the line to
          45° steps. A click without dragging, or the <strong>Clear</strong> button, removes the
          line. The measurement is only a working aid and is not saved with the document.
        </p>
        <p>
          Say the readout shows A 2.4°. Select the photo layer and find the{" "}
          <strong>Transform</strong> section in the Properties panel. It has X, Y, W and H fields
          and a <strong>°</strong> field for rotation, from −180 to 180 in steps of 0.1. Positive
          values turn the layer clockwise, so type 2.4 to bring a horizon that rises to the right
          back to level. You can change the number again later.
        </p>
        <p>
          Turning a layer leaves empty corners. Press Cmd/Ctrl+T and drag a corner handle outward
          with Shift held to scale the photo up evenly until the corners are filled. If the final
          size doesn&apos;t matter, the Crop tool (C) is the other option: drag its edges inward and
          press Enter. Picstea has no straighten button that does this in one step, and{" "}
          <strong>Image → Image Rotation</strong> only offers 90° and 180° turns, so measuring and
          typing the angle is the way to do it for now.
        </p>

        <h2>How do I add guides for margins?</h2>
        <p>
          Drag down from the top ruler to make a horizontal guide, or right from the left ruler for
          a vertical one. For exact numbers, use <strong>View → Guides → New Guide…</strong>. The
          dialog asks for <strong>Vertical</strong> or <strong>Horizontal</strong> and a position in
          pixels from the left or the top. For 60 px margins on this canvas, add vertical guides at
          60 and 1020 and horizontal guides at 60 and 1290. You don&apos;t need a guide at 540 for
          the centre, because the canvas centre is already a snap target.
        </p>
        <p>
          To move a guide, switch to the Move tool (V) and drag it. Dragging it back onto a ruler or
          off the canvas deletes it. Each new guide, move or delete is one undo step.{" "}
          <strong>View → Guides → Lock Guides</strong> stops them moving while you work near them,{" "}
          <strong>View → Show → Guides</strong> (Cmd/Ctrl+;) hides them, and{" "}
          <strong>View → Guides → Clear Guides</strong> removes them all. Guides are saved with the
          project, so they are still there when you reopen a .picstea file, and they never appear in
          an exported PNG, JPEG or WebP.
        </p>

        <h2>What does snapping actually snap to?</h2>
        <p>
          With <strong>View → Snap</strong> on (the default), a dragged item pulls onto the nearest
          target once it comes within six screen pixels. The targets are the guides, the grid lines
          when the grid is visible, the canvas edges and centre, and the edges and centres of other
          visible layers. A pink line shows what it snapped to. If a guide and a layer edge are
          equally close, the guide wins.
        </p>
        <p>
          Snapping works when you move layers, drag scale handles, draw a marquee selection, draw
          shapes, place Pen anchors, adjust the crop box and drag guides. Hold Cmd (macOS) or Ctrl
          while dragging to place something freely for that one drag, or turn snapping off
          altogether with <strong>View → Snap</strong> (Cmd/Ctrl+Shift+; on a US keyboard).
        </p>
        <p>
          For the example post, add a text layer with the Type tool (T) and drag it with the Move
          tool until its left edge snaps to the guide at 60 and its top to the guide at 60. Drag the
          logo down until its bottom edge catches the guide at 1290, then along until its right edge
          catches the guide at 1020.
        </p>

        <h2>When is the grid more useful than guides?</h2>
        <p>
          Guides suit a few fixed lines, such as margins or a centre line. The grid suits layouts
          with many equal steps, like a row of product tiles or icons spaced 40 px apart.{" "}
          <strong>View → Grid Size…</strong> sets the spacing, from 2 to 1000 px (50 px by default),
          and turns the grid on. <strong>View → Show → Grid</strong> (Cmd/Ctrl+&apos;) toggles it.
          When you zoom far out, Picstea draws only every second or fourth line so the canvas
          doesn&apos;t fill with lines. While the grid is visible, edges and centres snap to the
          nearest grid line as well.
        </p>
        <p>
          Once several layers are roughly in place, <strong>Layer → Align</strong> and{" "}
          <strong>Layer → Distribute</strong> finish the job. The post on{" "}
          <Link href="/blog/select-align-and-distribute-several-layers">
            selecting, aligning and distributing several layers
          </Link>{" "}
          covers those, and the{" "}
          <Link href="/docs/guides-grid-and-snapping">rulers, guides, grid and snapping guide</Link>{" "}
          is the short reference for everything above.
        </p>

        <h2>How does this compare with Photoshop and Canva?</h2>
        <p>
          The shortcuts will feel familiar if you come from Photoshop: Cmd/Ctrl+; shows and hides
          guides and Cmd/Ctrl+&apos; the grid in both editors. Photoshop&apos;s Ruler tool can do
          more than Picstea&apos;s. It has a protractor mode, where you Alt-drag (Option-drag on
          macOS) a second line from one end to measure the angle between two lines. Adobe&apos;s
          straightening method is the same idea as the one above: draw the line along the horizon,
          then choose <strong>Image → Image Rotation → Arbitrary</strong> and enter the angle.
          Picstea has no arbitrary canvas rotation yet, so you rotate the layer instead. The{" "}
          <Link href="/photoshop-alternative">Photoshop alternative page</Link> compares the two
          editors more broadly.
        </p>
        <p>
          Canva also has rulers and guides, under <strong>File → Rulers and guides</strong>. You can
          drag guides from the rulers, and it offers preset layouts (12 columns, 3 columns or a 3 ×
          3 grid) and custom ones. Its help pages note that adding individual guides with the rulers
          isn&apos;t available on mobile, and preset and custom guides start locked. Picstea has no
          preset column layouts, so you add each guide yourself, but it does have the Ruler tool for
          measuring and angles. More differences are on the{" "}
          <Link href="/canva-alternative">Canva alternative page</Link>.
        </p>

        <h2>Questions people ask</h2>
        <h3>Do guides show up in the exported image?</h3>
        <p>
          No. Guides, the grid, rulers and Ruler tool lines are only drawn in the editor. Guides are
          saved in .picstea project files so you can keep working with them.
        </p>
        <h3>Why won&apos;t my layer snap to a guide?</h3>
        <p>
          Check that <strong>View → Snap</strong> is ticked and that guides are visible, because
          hidden guides are not snap targets. Also make sure you aren&apos;t holding Cmd or Ctrl,
          which turns snapping off for that drag.
        </p>
        <h3>Can I measure in inches or centimetres?</h3>
        <p>
          The rulers, guide positions, grid size and Ruler tool all work in pixels. The New document
          dialog accepts inches, centimetres and millimetres, but it converts them to pixels for the
          canvas.
        </p>
        <h3>Is my photo uploaded while I edit?</h3>
        <p>
          No. Picstea runs in your browser and everything, from opening to exporting, happens on
          your device.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and drag a guide out of the ruler to try it.
        </p>
      </>
    ),
  },
  {
    slug: "convert-heic-to-jpg-without-uploading",
    title: "Convert HEIC photos to JPG without uploading them",
    description:
      "Turn iPhone HEIC photos into JPGs in your browser. The photos are decoded on your device, so they never go to a server. Here is how, and what to expect.",
    published: "2026-11-10",
    draft: false,
    body: () => (
      <>
        <p>
          Open <Link href="/convert/heic-to-jpg">Picstea&apos;s HEIC to JPG converter</Link>, drop
          your .heic photos on it, pick a quality and save. The conversion runs inside your browser,
          so the photos stay on your phone or computer the whole time. You can convert one photo or
          a whole batch, and nothing needs an account.
        </p>
        <h2>Why are my iPhone photos HEIC files?</h2>
        <p>
          iPhones and iPads save photos as HEIC (High Efficiency Image File) by default because the
          files are smaller than JPEGs of the same quality. Apple&apos;s own apps open them without
          a second thought. Many Windows PCs, Android phones, websites and upload forms still
          don&apos;t, which is usually when you find out your photos are in a format you never
          chose.
        </p>
        <h2>Why do most online converters upload your photos?</h2>
        <p>
          Decoding HEIC is real work, and the usual way to offer it on a website is to send your
          file to a server, convert it there and send a JPG back. That works, but your photos now
          sit on someone else&apos;s computer for a while. Holiday pictures, a scan of your passport
          or photos of your kids are exactly the files people convert, and exactly the ones you
          might not want to hand over.
        </p>
        <h2>How does Picstea convert HEIC on your device?</h2>
        <p>
          Picstea decodes HEIC with libheif, an open-source decoder, running in your browser. The
          first time you convert a HEIC file, Picstea loads the decoder (about 2 MB) from its own
          site. After that it is cached, and it keeps working offline once you install Picstea as an
          app. Your photo is read, turned the right way up and written out as a JPG without leaving
          the page.
        </p>
        <h2>Step by step</h2>
        <ol>
          <li>
            Go to <Link href="/convert/heic-to-jpg">HEIC to JPG</Link> and click{" "}
            <strong>Convert now</strong>.
          </li>
          <li>Drop one or more .heic or .heif files, or choose them from your device.</li>
          <li>
            Choose a quality. 90 is the default, and 85 to 90 keeps photos looking the same as the
            original.
          </li>
          <li>Save the JPGs. Several photos can be saved together as a ZIP file.</li>
        </ol>
        <BlogFigure
          src="/blog/convert-heic-to-jpg-without-uploading/converter.png"
          alt="Picstea's Convert HEIC to JPG dialog with two iPhone photos chosen, JPEG selected at quality 90"
          caption="Two HEIC photos ready to become JPEGs at quality 90. Nothing leaves the device."
          width={840}
          height={636}
        />
        <h2>Can I edit a HEIC photo before converting it?</h2>
        <p>
          Yes. Open the photo in <EditorLink>the Picstea editor</EditorLink> with{" "}
          <strong>File → Open</strong>, like any other image. It opens as a normal document,
          upright, and you can crop it, fix the colours, add text and export it as a JPG, PNG or
          WebP.
        </p>
        <h2>What is left out?</h2>
        <p>
          Picstea reads the main photo only. Live Photo videos, depth maps and burst frames are not
          converted, and camera details such as the location are not copied into the JPG. For most
          people that last part is a plus when they share a photo. The{" "}
          <Link href="/docs/file-formats">file formats guide</Link> lists everything Picstea opens
          and saves.
        </p>
        <h2>Questions people ask</h2>
        <h3>Is it really not uploaded?</h3>
        <p>
          Really. The decoder comes from Picstea&apos;s own site and runs in your browser; your
          photo is never sent anywhere.
        </p>
        <h3>Will the JPG look worse?</h3>
        <p>
          At quality 85 to 90 you won&apos;t see a difference in normal viewing. The JPG will be
          bigger than the HEIC, because JPEG compresses less efficiently.
        </p>
        <h3>Can I convert HEIC to PNG instead?</h3>
        <p>Yes. Choose PNG instead of JPG in the converter; PNG files are larger but lossless.</p>
        <p>
          <Link href="/convert/heic-to-jpg">Convert your HEIC photos</Link>, free and without
          uploading them.
        </p>
      </>
    ),
  },
  {
    slug: "fix-exposure-and-colour-with-camera-raw",
    title: "Fix exposure and colour with Camera Raw",
    description:
      "Correct white balance, exposure, highlights and shadows in one dialog with Picstea's Camera Raw filter, and keep it editable as a smart filter.",
    published: "2026-11-10",
    draft: false,
    image: "/blog/fix-exposure-and-colour-with-camera-raw/after.jpg",
    body: () => (
      <>
        <p>
          To fix a photo that is too dark, too blue or flat, open it in Picstea and choose{" "}
          <strong>Filter → Camera Raw…</strong>. One dialog has the controls photographers reach for
          first: white balance, exposure, contrast, highlights, shadows, whites, blacks, clarity,
          dehaze, vibrance and saturation. Everything runs in your browser and the photo is never
          uploaded.
        </p>
        <h2>What does each slider do?</h2>
        <ul>
          <li>
            <strong>Temperature</strong> and <strong>Tint</strong> set the white balance: warmer or
            cooler, greener or more magenta. Use them first, so whites look white.
          </li>
          <li>
            <strong>Exposure</strong> brightens or darkens the whole photo, in stops (EV), from −5
            to +5.
          </li>
          <li>
            <strong>Contrast</strong> spreads the tones apart or pulls them together.
          </li>
          <li>
            <strong>Highlights</strong> and <strong>Shadows</strong> recover the bright and dark
            parts on their own, so a bright sky and a dark foreground can both keep detail.
          </li>
          <li>
            <strong>Whites</strong> and <strong>Blacks</strong> set the very brightest and darkest
            points.
          </li>
          <li>
            <strong>Clarity</strong> adds or removes local contrast in the mid-tones, which makes
            texture stand out or softens it.
          </li>
          <li>
            <strong>Dehaze</strong> cuts through haze and fog, or adds it.
          </li>
          <li>
            <strong>Vibrance</strong> boosts the muted colours more than the strong ones;{" "}
            <strong>Saturation</strong> changes every colour by the same amount.
          </li>
        </ul>
        <p>Picstea applies them in that order, the same order as the list in the dialog.</p>
        <h2>A walkthrough on a real photo</h2>
        <p>
          This living room is lit by four table lamps. The camera kept their orange light, so the
          white walls look yellow and the blue sofa sinks into shadow.
        </p>
        <BlogFigure
          src="/blog/fix-exposure-and-colour-with-camera-raw/before.jpg"
          alt="Before: a living room lit by four brass table lamps, with orange walls and a dark blue sofa"
          caption="Before: orange walls and a sofa lost in shadow. Photo: WordPress Photo Directory, CC0."
          width={1400}
          height={1050}
        />
        <ol>
          <li>
            Open the photo and choose <strong>Filter → Camera Raw…</strong>.
          </li>
          <li>
            Move <strong>Temperature</strong> to the left until the walls look white rather than
            orange. Here that was −22, with <strong>Tint</strong> at +3. Going much further turns
            them blue.
          </li>
          <li>
            Raise <strong>Exposure</strong> until the sofa and cushions show detail (+0.35), then
            lower <strong>Highlights</strong> (−45) and <strong>Whites</strong> (−10) so the
            lampshades and the light on the wall don&apos;t burn out.
          </li>
          <li>
            Lift <strong>Shadows</strong> (+35) to open up the dark sofa, and add a little{" "}
            <strong>Clarity</strong> and <strong>Vibrance</strong> (+12 each).
          </li>
          <li>
            Turn <strong>Preview</strong> on and off to compare, then click <strong>OK</strong>.
          </li>
        </ol>
        <BlogFigure
          src="/blog/fix-exposure-and-colour-with-camera-raw/camera-raw-dialog.png"
          alt="Picstea's Camera Raw dialog with the settings used for this photo"
          caption="The settings used for this photo."
          width={420}
          height={560}
        />
        <BlogFigure
          src="/blog/fix-exposure-and-colour-with-camera-raw/after.jpg"
          alt="After: the same living room with white walls, a visible blue sofa and the lamps still glowing"
          caption="After: white walls, a sofa you can see, and the lamps still glow."
          width={1400}
          height={1050}
        />
        <h2>Can I change the settings later?</h2>
        <p>
          Yes, if you apply it as a smart filter. Choose{" "}
          <strong>Layer → Smart Object → Convert to Smart Object</strong> first, then{" "}
          <strong>Filter → Camera Raw…</strong>. The dialog tells you it is a smart filter, and it
          appears under the layer in the Properties panel, where you can edit its settings, hide it
          or delete it at any time. The original pixels stay untouched. The{" "}
          <Link href="/docs/smart-objects-and-smart-filters">smart objects guide</Link> explains how
          they work.
        </p>
        <h2>When should I use adjustment layers instead?</h2>
        <p>
          Camera Raw is quickest when one set of corrections fits the whole photo. When you want to
          change only part of the image, or stack corrections you can reorder, use adjustment layers
          such as Levels, Curves or Vibrance from <strong>Layer → New Adjustment Layer</strong>.
          They come with their own masks, so you can paint where they apply.
        </p>
        <h2>Questions people ask</h2>
        <h3>Is this the same as Adobe Camera Raw?</h3>
        <p>
          It covers the Basic panel: white balance, tone and presence. It works on the photo&apos;s
          pixels, so it is meant for JPEG, PNG, WebP and HEIC photos rather than camera raw files.
        </p>
        <h3>Does the preview match the result?</h3>
        <p>
          Yes. The preview may be computed on a smaller copy while you drag, but Clarity&apos;s
          radius scales with the image, so the full-size result matches.
        </p>
        <p>
          More filters are in the <Link href="/docs/filters">filters guide</Link> and on the{" "}
          <Link href="/photo-filters">photo filters page</Link>.{" "}
          <EditorLink>Open a photo in Picstea</EditorLink> to try it.
        </p>
      </>
    ),
  },
  {
    slug: "copy-and-paint-in-perspective-with-vanishing-point",
    title: "Copy and paint in perspective with Vanishing Point",
    description:
      "Clone along a wall or a floor so the copy shrinks into the distance, with Picstea's Vanishing Point filter. Step by step, with good uses and its limits.",
    published: "2026-11-10",
    draft: false,
    image: "/blog/copy-and-paint-in-perspective-with-vanishing-point/after.jpg",
    body: () => (
      <>
        <p>
          Vanishing Point lets you clone along a surface that runs away from the camera, such as a
          tiled floor or a brick wall, so that what you copy gets smaller as it goes into the
          distance. In Picstea you mark the four corners of the surface, then paint with a clone
          stamp that follows its perspective. It is under <strong>Filter → Vanishing Point…</strong>{" "}
          and runs in your browser.
        </p>
        <BlogFigure
          video="/blog/copy-and-paint-in-perspective-with-vanishing-point/vanishing-point.mp4"
          poster="/blog/copy-and-paint-in-perspective-with-vanishing-point/vanishing-point-poster.jpg"
          alt="Screen recording: marking the four corners of a tiled paving in Vanishing Point, then cloning plain tiles over a dark one"
          caption="Marking the paving as the plane, then cloning plain tiles over a dark accent tile. Photo: WordPress Photo Directory, CC0."
          width={960}
          height={614}
        />
        <h2>Step by step</h2>
        <ol>
          <li>
            Select a pixel layer (duplicate it first if you want to keep the original) and choose{" "}
            <strong>Filter → Vanishing Point…</strong>.
          </li>
          <li>
            In <strong>Edit Plane</strong> mode, click the four corners of a flat surface. Drag the
            corners until the outline sits on the edges of the floor or wall. If the corners cross,
            the dialog tells you, and you can drag them back into a four-sided shape.
          </li>
          <li>
            Switch to <strong>Stamp</strong>. Set the <strong>Brush diameter</strong> and{" "}
            <strong>Hardness</strong>.
          </li>
          <li>
            Alt-click inside the plane to pick where to copy from (or press{" "}
            <strong>Set Source</strong> and click), then paint where you want the copy.
          </li>
          <li>
            <strong>Undo Stroke</strong> takes back the last stroke. Click <strong>OK</strong> to
            apply; the whole edit is one undo step in the document.
          </li>
        </ol>
        <h2>What is it good for?</h2>
        <ul>
          <li>
            <strong>Extending a tiled floor</strong> over a rug, a cable or a gap, with tiles that
            line up with the rest. In the recording above, plain paving tiles from further right
            replace a dark one, and the copies shrink to match their place in the scene.
          </li>
          <li>
            <strong>Removing a sign or a socket from a wall</strong> by painting clean bricks or
            plaster over it from another part of the same wall.
          </li>
          <li>
            <strong>Repeating windows or panels</strong> along a building façade.
          </li>
        </ul>
        <p>
          With a selection active, only the selected area changes, which is an easy way to keep the
          stamp off nearby furniture.
        </p>
        <h2>What are the limits?</h2>
        <ul>
          <li>One plane at a time: a floor or a wall, not both joined at a corner.</li>
          <li>The stamp clones; there is no healing or pasting into the plane yet.</li>
          <li>
            It works on pixel layers and changes their pixels directly, so it can&apos;t be a smart
            filter. Duplicate the layer if you want a way back.
          </li>
          <li>Only the inside of the plane changes; everything outside it is left alone.</li>
        </ul>
        <h2>Questions people ask</h2>
        <h3>Why is the preview a bit soft?</h3>
        <p>
          On large images the dialog previews a smaller copy so it stays fast. The full-size result
          is made when you click OK.
        </p>
        <h3>Can I fix a mistake in the middle?</h3>
        <p>
          Yes. Undo Stroke removes the last stroke while the dialog is open, and Cancel discards
          everything.
        </p>
        <p>
          The <Link href="/docs/filters">filters guide</Link> lists Vanishing Point with the other
          filters. <EditorLink>Open a photo in Picstea</EditorLink> to try it.
        </p>
      </>
    ),
  },
  {
    slug: "paragraph-text-and-custom-fonts",
    title: "Paragraph text and custom fonts in Picstea",
    description:
      "Wrap text in a box, style single words and use your own fonts in Picstea: Google Fonts, fonts on your computer or uploaded font files, all kept on your device.",
    published: "2026-11-10",
    draft: false,
    body: () => (
      <>
        <p>
          In Picstea you can drag a box with the Type tool to get paragraph text that wraps inside
          it, style any selected word differently in the Character panel, and set indents and
          spacing in the Paragraph panel. For fonts, you can pick from 27 Google Fonts that come
          with Picstea, use the fonts installed on your computer (in Chrome and Edge) or upload a
          TTF, OTF, WOFF or WOFF2 file. The font file stays on your device and is saved with the
          project.
        </p>
        <p>
          Say you are making a flyer for a small event. The headline uses a brand font, the body
          text has to fit a column, and the date and venue should stand out from the rest.
        </p>
        <h2>Point text or paragraph text: which one do I need?</h2>
        <p>
          Picstea has both kinds of text layer, the same as Photoshop. Pick the Type tool (
          <strong>T</strong>) and:
        </p>
        <ul>
          <li>
            <strong>Click</strong> on the canvas for point text. A line only breaks where you press
            Enter, so it suits headlines, labels and captions.
          </li>
          <li>
            <strong>Drag</strong> a box for paragraph text. Lines wrap at the box&apos;s width, and
            dragging the box&apos;s handles makes the text reflow. Anything that doesn&apos;t fit in
            the box is clipped, so make the box tall enough for all of it.
          </li>
        </ul>
        <p>
          For the flyer, the headline is point text and the event description is paragraph text. If
          you started with the wrong one, <strong>Layer → Type → Convert to Paragraph Text</strong>{" "}
          or <strong>Convert to Point Text</strong> switches it. The same command is on the
          right-click menu in the Layers panel. Going from paragraph to point text keeps each line
          where it was wrapped.
        </p>
        <p>
          While you type, Enter starts a new paragraph, Esc cancels the edit, and Ctrl+Enter
          (Cmd+Enter on a Mac) finishes it. The whole typing session is one step in the history, so
          one undo takes it back.
        </p>
        <h2>How do I get my own font into Picstea?</h2>
        <p>
          Open the font list from the options bar or from the Character panel. It has a search field
          and groups the fonts as <strong>In this document</strong>, <strong>Google Fonts</strong>,{" "}
          <strong>On this computer</strong> and <strong>System fonts</strong>. You have four
          sources:
        </p>
        <ol>
          <li>
            <strong>System fonts</strong>, the few that every computer has.
          </li>
          <li>
            <strong>27 Google Fonts</strong> that Picstea serves from its own site, among them
            Roboto, Inter, Montserrat, Poppins, Playfair Display, EB Garamond, Bebas Neue, Lobster
            and Caveat. Each one is downloaded the first time you use it and cached after that.
          </li>
          <li>
            <strong>Fonts on your computer.</strong> At the bottom of the list, click{" "}
            <strong>Use Fonts on This Computer…</strong>. The browser asks for your permission, then
            lists your installed fonts. This works in Chrome and Edge; other browsers don&apos;t
            offer it, and you upload the file instead.
          </li>
          <li>
            <strong>Uploaded font files.</strong> Click <strong>Upload Font…</strong> and choose a
            TTF, OTF, WOFF or WOFF2 file of up to 10 MB. Picstea checks the file&apos;s first bytes
            to make sure it really is a font and reads the family name from it.
          </li>
        </ol>
        <p>
          For the flyer, the brand font comes as an OTF file from the designer, so it goes in with{" "}
          <strong>Upload Font…</strong> and shows up under <strong>In this document</strong>.
        </p>
        <h2>Where does an uploaded font go?</h2>
        <p>
          It stays in your browser. An uploaded font becomes part of the project: it is stored with
          it in your browser&apos;s storage and written into the <code>.picstea</code> file when you
          save one, so the project opens with the right font on another computer. Fonts from your
          computer work the other way: Picstea only records the font&apos;s name and never copies
          the file, because an installed font is licensed to that computer. On a computer without
          the font, the text shows in a fallback font.
        </p>
        <p>
          When a project or PSD uses a font that isn&apos;t available, Picstea tells you once which
          fonts are missing and draws the text with a fallback. Add the font with{" "}
          <strong>Upload Font…</strong> or <strong>Use Fonts on This Computer…</strong> and the text
          redraws in the right font without any retyping.
        </p>
        <h2>How do I style one word differently?</h2>
        <p>
          Open <strong>Window → Character</strong>. While you are typing, the panel changes only the
          characters you have selected; when you aren&apos;t typing, it changes the whole layer. It
          has:
        </p>
        <ul>
          <li>
            <strong>Font</strong>, <strong>Size</strong>, <strong>Color</strong>
          </li>
          <li>
            <strong>Leading</strong> (line height, as a multiple of the font size, from 0.5 to 5)
            and <strong>Tracking</strong> (letter spacing)
          </li>
          <li>
            <strong>Baseline shift</strong>, for raising or lowering characters, such as the
            &quot;th&quot; in a date
          </li>
          <li>
            <strong>Faux bold</strong>, <strong>Faux italic</strong>, <strong>All caps</strong>,{" "}
            <strong>Small caps</strong> and a <strong>Kerning</strong> checkbox
          </li>
        </ul>
        <p>
          On the flyer, the date and the venue sit inside the body text. Select them while typing
          and give them the brand colour and <strong>Faux bold</strong>; the rest of the paragraph
          keeps its style. Small caps are drawn as capitals at 75% of the size.
        </p>
        <h2>How do I set indents and spacing between paragraphs?</h2>
        <p>
          <strong>Window → Paragraph</strong> works on the paragraphs under the cursor or the
          selection, or on every paragraph of the layer when you aren&apos;t typing. It has
          alignment (<strong>Left</strong>, <strong>Center</strong>, <strong>Right</strong>,{" "}
          <strong>Justify</strong>), <strong>Indent left</strong>, <strong>Indent right</strong>,{" "}
          <strong>First line</strong>, <strong>Space before</strong> and{" "}
          <strong>Space after</strong>.
        </p>
        <p>
          Justify spreads every line to the full box width except a paragraph&apos;s last line,
          which keeps its normal spacing. For the flyer&apos;s body text, a little space after each
          paragraph reads better than empty lines between them, and it doesn&apos;t move when you
          edit the text.
        </p>
        <h2>How does this compare with Canva and Photopea?</h2>
        <p>
          Both can use your own fonts. Where they differ is the plan you need, the file types and
          where the font ends up:
        </p>
        <ul>
          <li>
            <strong>Canva</strong> lets you upload OTF, TTF and WOFF fonts to a Brand Kit. Its help
            centre lists that for Canva Pro, Teams, Business, Education and Nonprofits, so not the
            free plan, and the font is uploaded to your Canva account. See{" "}
            <Link href="/canva-alternative">Picstea as a Canva alternative</Link>.
          </li>
          <li>
            <strong>Photopea</strong> opens TTF and OTF files with File → Open or drag and drop,
            adds them to the end of its font list, and has its own library of free fonts. See{" "}
            <Link href="/photopea-alternative">Picstea as a Photopea alternative</Link>.
          </li>
          <li>
            <strong>Picstea</strong> is free, takes TTF, OTF, WOFF and WOFF2, can list installed
            fonts in Chrome and Edge, and saves uploaded fonts inside the project rather than on a
            server. Its bundled list is much shorter: 27 Google Fonts.
          </li>
        </ul>
        <h2>What happens to the text when I export?</h2>
        <p>
          PNG, JPEG and WebP exports draw the text into the image with the fonts you chose.{" "}
          <strong>SVG</strong> keeps text as text. A <strong>PSD</strong> export writes the text as
          editable Photoshop text with its style runs, paragraph styles and box, but a text layer
          with layer effects (a drop shadow, say) is turned into pixels. The{" "}
          <Link href="/docs/file-formats">file formats guide</Link> has the details.
        </p>
        <h2>What can&apos;t Picstea do with text yet?</h2>
        <ul>
          <li>Text on a path and vertical text.</li>
          <li>Warped text (warps in a PSD are dropped, with a notice).</li>
          <li>Hyphenation, and OpenType features beyond kerning.</li>
          <li>Recording text in an action.</li>
        </ul>
        <h2>Questions people ask</h2>
        <h3>Does Picstea upload my fonts?</h3>
        <p>
          No. Uploaded fonts are read by your browser and saved with the project on your device. The
          Google Fonts come from Picstea&apos;s own site, and no request goes to another site.
        </p>
        <h3>Why can&apos;t I see Use Fonts on This Computer…?</h3>
        <p>
          The button only appears in browsers that support it, which means Chrome and Edge. In
          Firefox or Safari, use <strong>Upload Font…</strong> with the font file.
        </p>
        <h3>Will text from a PSD keep its fonts?</h3>
        <p>
          Picstea matches the PSD&apos;s font names with system fonts, the bundled Google Fonts,
          fonts on your computer and fonts you uploaded. Anything it can&apos;t match is listed as
          missing and drawn with a fallback until you add it.
        </p>
        <h3>Can I make the text wrap around an image?</h3>
        <p>
          No. Paragraph text wraps inside its rectangular box only. Use two boxes side by side if
          you need text next to an image.
        </p>
        <p>
          The <Link href="/docs/layers-groups-and-masks">layers guide</Link> covers text layers with
          the other layer types, and the <Link href="/add-text-to-photo">add text to a photo</Link>{" "}
          guide has the quick version. <EditorLink>Open Picstea</EditorLink> and drag a text box to
          try it.
        </p>
      </>
    ),
  },
  {
    slug: "make-a-gradient-background-for-a-banner",
    title: "How to make a gradient background for a banner",
    description:
      "Make a smooth gradient background in your browser with Picstea's Gradient tool, add a soft glow, drop a logo's white box and stop banding with a little noise.",
    published: "2026-11-10",
    draft: false,
    body: () => (
      <>
        <p>
          To make a gradient background in Picstea, add a new pixel layer, pick two colours, choose
          the Gradient tool (<strong>G</strong>) and drag across the canvas. A second gradient set
          to <strong>Radial</strong> and <strong>To transparent</strong> adds a soft glow, the Magic
          Eraser removes the white box around a logo, the Paint Bucket recolours flat shapes, and
          about 2% of <strong>Add Noise</strong> keeps the gradient from breaking into visible bands
          when you export it. Everything happens in your browser, and the image stays on your
          device.
        </p>
        <p>
          The example in this post is a LinkedIn banner: a dark blue to purple gradient, a lighter
          glow behind the company name, and a logo that arrived as a JPG on a white background.
        </p>
        <h2>Which canvas size should I start with?</h2>
        <p>
          Open <EditorLink>the editor</EditorLink> and choose <strong>File → New…</strong>{" "}
          (Ctrl+Alt+N, or Cmd+Alt+N on a Mac). The dialog has size presets grouped by category and a
          search field, so typing &quot;linkedin&quot; finds <strong>LinkedIn banner</strong> at
          1584 × 396 px. The same list has <strong>YouTube thumbnail</strong> (1280 × 720),{" "}
          <strong>Instagram story</strong> (1080 × 1920) and many more. Leave the background white
          and click <strong>Create</strong>.
        </p>
        <h2>Why won&apos;t the gradient draw on the Background layer?</h2>
        <p>
          A new document&apos;s Background is a locked fill layer, a single solid colour. The
          Gradient tool, the Paint Bucket and the Magic Eraser only work on unlocked pixel layers,
          so on the Background you get a message instead of a gradient. Choose{" "}
          <strong>Layer → New → New Layer</strong> (Ctrl+Shift+N) and name it &quot;Gradient&quot;.
          With the gradient on its own layer you can hide it or draw it again later without touching
          anything else.
        </p>
        <h2>How do I draw the main gradient?</h2>
        <ol>
          <li>
            Click the foreground colour swatch at the bottom of the toolbar and pick the dark blue.
            Click the background swatch and pick the purple. Press <strong>X</strong> to swap them
            if you got them the wrong way round, or <strong>D</strong> to go back to black and
            white.
          </li>
          <li>
            Choose the Gradient tool with <strong>G</strong>. In the options bar, set{" "}
            <strong>Gradient type</strong> to <strong>Linear</strong> and{" "}
            <strong>Gradient colours</strong> to <strong>To background</strong>, with{" "}
            <strong>Opacity</strong> at 100%.
          </li>
          <li>
            Drag from the left edge to the right edge. Hold Shift while you drag and the direction
            snaps to steps of 45°, which keeps it perfectly horizontal. You see a preview while you
            drag, and releasing the mouse makes it one step in the history.
          </li>
        </ol>
        <p>
          Everything before the start point is the first colour and everything after the end point
          is the second, so a short drag in the middle gives a hard edge and a drag past both edges
          gives a gentle blend. If there is a selection, the gradient only fills the selected area.
        </p>
        <h2>How do I add a soft glow behind the text?</h2>
        <p>
          Add another new layer above the gradient. Set the foreground colour to a light pink or
          pale blue, then switch the options bar to <strong>Radial</strong> and{" "}
          <strong>To transparent</strong>. Drag outward from where the company name will go: the
          start point is the centre of the glow and the length of the drag is its radius. With{" "}
          <strong>To transparent</strong>, the gradient fades from the foreground colour to nothing,
          so the layer underneath shows through.
        </p>
        <p>
          At full strength the glow is usually too much. Lower the layer&apos;s opacity in the
          Layers panel to 40 to 60%, or try a blend mode such as Screen or Soft Light. The{" "}
          <Link href="/docs/layers-groups-and-masks">layers guide</Link> explains how opacity and
          blend modes work together.
        </p>
        <h2>How do I remove a logo&apos;s white background?</h2>
        <p>
          Bring in the logo with <strong>File → Place → Place Image as Layer…</strong>. A JPG logo
          comes with a white rectangle around it, which looks wrong on a gradient. Pick the Magic
          Eraser from the Eraser group of the toolbar (right-click or hold the Eraser button, or
          press Shift+E to cycle through the group) and click the white area.
        </p>
        <p>
          The Magic Eraser works like the Paint Bucket in reverse: it finds the area of similar
          colour under the click and makes it transparent. It has the same three options:
        </p>
        <ul>
          <li>
            <strong>Tolerance</strong> (0 to 255, default 32): how different a colour may be and
            still count as a match. Raise it if a light grey rim stays around the logo.
          </li>
          <li>
            <strong>Contiguous</strong>: on, only the connected area you clicked is erased. Turn it
            off to also clear the white inside letters like &quot;o&quot; and &quot;a&quot;.
          </li>
          <li>
            <strong>Sample all layers</strong>: matches colours as you see them in the whole image,
            but still erases on the active layer only.
          </li>
        </ul>
        <p>
          A logo with a busier background needs more control. The{" "}
          <Link href="/make-background-transparent">make a background transparent</Link> guide
          covers the Background Eraser and selections for that.
        </p>
        <h2>Can I recolour the logo with the Paint Bucket?</h2>
        <p>
          Yes, if it is a flat colour. A dark logo disappears on a dark gradient, so set the
          foreground colour to white, choose the Paint Bucket with Shift+G (it shares the Gradient
          tool&apos;s slot) and click the logo with <strong>Contiguous</strong> off. Every pixel
          within the tolerance of the colour you clicked turns white. The bucket compares
          transparency as well as colour, so the half-transparent pixels along the edges may keep a
          dark rim; raise <strong>Tolerance</strong> and click again. For a logo with gradients or
          shading, a Color Overlay layer style is the cleaner choice, and it stays editable.
        </p>
        <h2>Why does my gradient show stripes, and how do I fix them?</h2>
        <p>
          A gradient between two close, dark colours across 1584 pixels has more pixels than shades
          to fill them with. Each channel only has 256 levels, so the blend steps from one shade to
          the next in visible bands. JPEG and WebP compression often make it worse.
        </p>
        <p>
          A small amount of noise hides the steps. Select the gradient layer and choose{" "}
          <strong>Filter → Noise → Add Noise…</strong>. Set <strong>Amount</strong> to 1 to 3% (it
          moves in steps of 0.5), turn on <strong>Monochromatic</strong> so the grain adds no
          coloured specks, and optionally <strong>Gaussian distribution</strong> for a softer grain.
          The dialog shows a live preview. Filters change the pixels of a pixel layer for good; if
          you want to adjust the amount later, choose{" "}
          <strong>Layer → Smart Object → Convert to Smart Object</strong> first, and the noise is
          added as a smart filter you can edit or hide.
        </p>
        <h2>How does this compare with Photoshop and Canva?</h2>
        <ul>
          <li>
            <strong>Photoshop</strong>&apos;s Gradient tool has five types (Linear, Radial, Angle,
            Reflected and Diamond), a Gradient Editor with several colour and opacity stops, saved
            presets, and a Dither option that adds noise to reduce banding. Newer versions let you
            edit a gradient after drawing it. See{" "}
            <Link href="/photoshop-alternative">Picstea as a Photoshop alternative</Link>.
          </li>
          <li>
            <strong>Canva</strong> has gradient tiles you can pick as a page background from the
            Background colour option, which is quick for a design made in Canva. See{" "}
            <Link href="/canva-alternative">Picstea as a Canva alternative</Link>.
          </li>
          <li>
            <strong>Picstea</strong> is free and works in the browser without an account. Its
            Gradient tool is simpler: linear or radial, two colours (or one colour fading to
            transparent), and no presets, gradient editor or dither yet. For more than two colours,
            stack gradient layers, or use a Gradient Overlay layer style.
          </li>
        </ul>
        <h2>Which format should I export?</h2>
        <p>
          Choose <strong>File → Export As…</strong> (Ctrl+Shift+E). PNG is lossless and keeps the
          noise exactly as you see it. JPEG and WebP make smaller files; keep the quality high (90%
          or more) for a smooth gradient, since strong compression brings the banding back. The{" "}
          <Link href="/blog/png-vs-jpeg-vs-webp">PNG vs JPEG vs WebP</Link> post goes into the
          trade-offs.
        </p>
        <h2>Questions people ask</h2>
        <h3>Can I make a gradient with three or more colours?</h3>
        <p>
          Not in one drag. The Gradient tool blends two colours, or one colour into transparency.
          Draw a second gradient on a layer above with <strong>To transparent</strong>, or use a
          Gradient Overlay layer style.
        </p>
        <h3>Can I edit the gradient after I draw it?</h3>
        <p>
          No, it becomes pixels on the layer. Undo it, or drag again: a new gradient covers the
          whole layer (or the selection).
        </p>
        <h3>Does the gradient fill the whole canvas?</h3>
        <p>
          Yes, unless there is a selection. With a selection, only the selected area is filled,
          which is a quick way to put a gradient inside a shape or a band.
        </p>
        <h3>Is my image uploaded anywhere?</h3>
        <p>
          No. Picstea runs in your browser, and the logo, the banner and the export all stay on your
          device.
        </p>
        <p>
          The <Link href="/docs/painting-and-fills">painting and fills guide</Link> lists every
          painting tool and its options. <EditorLink>Open Picstea</EditorLink> and drag your first
          gradient.
        </p>
      </>
    ),
  },
  {
    slug: "blur-gallery-tilt-shift-iris-path-spin-blur",
    title: "Blur Gallery: tilt-shift, iris, path and spin blur",
    description:
      "Picstea's Blur Gallery has Field, Iris, Tilt-Shift, Path and Spin blur. What each slider does, which one to pick, and how it differs from Photoshop's pins.",
    published: "2026-11-11",
    draft: false,
    body: () => (
      <>
        <p>
          The Blur Gallery in Picstea is a set of five filters under{" "}
          <strong>Filter → Blur Gallery</strong>: <strong>Field Blur</strong>,{" "}
          <strong>Iris Blur</strong>, <strong>Tilt-Shift</strong>, <strong>Path Blur</strong> and{" "}
          <strong>Spin Blur</strong>. The first three keep part of the photo sharp and blur the rest
          by an amount that changes across the image, so you get a depth-of-field look without
          making a selection. Path Blur and Spin Blur add movement, as streaks along a curve or a
          rotation around a point. Each opens a dialog with sliders and a live preview. The blur is
          calculated in your browser, and the photo stays on your device.
        </p>
        <p>
          The example here is a photo taken from a footbridge: a city street below, cars parked
          along both sides, and a cyclist crossing the middle of the frame.
        </p>
        <h2>How is this different from Gaussian Blur?</h2>
        <p>
          The filters under <strong>Filter → Blur</strong> (Gaussian, Box, Lens, Motion, Radial and
          the rest) blur every pixel of the layer by the same amount. To blur only the background
          with them, you select the subject, invert the selection and then blur, as the{" "}
          <Link href="/blur-background">blur background guide</Link> does with Lens Blur. The Blur
          Gallery filters vary the amount of blur across the image, so the fade from sharp to
          blurred is built in. A selection still limits them if you make one.
        </p>
        <h2>Before you start: should I use a smart object?</h2>
        <p>
          Filters change the pixels of the layer they run on. If you want to come back later and
          change the blur, choose <strong>Layer → Smart Object → Convert to Smart Object</strong>{" "}
          first. Any filter you then pick from the Filter menu is added as a smart filter instead.
          It shows up in the <strong>Smart filters</strong> list in the Properties panel, where you
          can hide it, open it again with new settings, move it up or down, or delete it. The{" "}
          <Link href="/blog/smart-objects-explained">smart objects post</Link> covers the rest.
        </p>
        <p>
          On a plain pixel layer the dialog has a <strong>Preview</strong> checkbox instead, and{" "}
          <strong>OK</strong> applies the filter as one undo step. Text and shape layers can&apos;t
          be filtered yet.
        </p>
        <h2>How do I make the miniature look with Tilt-Shift?</h2>
        <p>
          Tilt-Shift keeps a straight band sharp and blurs more and more above and below it. A
          street seen from above starts to look like a model railway, since a focus band that thin
          is what you&apos;d get photographing something small up close.
        </p>
        <ol>
          <li>
            Choose <strong>Filter → Blur Gallery → Tilt-Shift…</strong>.
          </li>
          <li>
            Move <strong>Center Y</strong> until the sharp band sits on the cyclist. It is a
            percentage of the image height, with 50% in the middle.
          </li>
          <li>
            Set <strong>Focus band</strong> to decide how tall the sharp strip is, and{" "}
            <strong>Transition</strong> to decide how gradually the blur grows on either side. Both
            are percentages of the image height. A narrow band with a short transition makes the
            miniature effect stronger.
          </li>
          <li>
            Turn <strong>Angle</strong> (−90° to 90°) if the street runs diagonally, then raise{" "}
            <strong>Blur</strong>. It goes up to 500 px; on a photo from a phone, 15 to 40 px is
            usually enough.
          </li>
        </ol>
        <p>
          A Vibrance or Hue/Saturation adjustment layer on top adds a bit of colour for the toy look
          without touching the blurred pixels.
        </p>
        <h2>How do I keep one subject sharp with Iris Blur?</h2>
        <p>
          Iris Blur keeps an oval sharp and blurs everything outside it. Choose{" "}
          <strong>Filter → Blur Gallery → Iris Blur…</strong>, put <strong>Center X</strong> and{" "}
          <strong>Center Y</strong> on the cyclist, then size the oval with <strong>Width</strong>{" "}
          and <strong>Height</strong> (percentages of the image width and height).{" "}
          <strong>Angle</strong> tilts the oval for a subject that leans.
        </p>
        <p>
          <strong>Feather</strong> sets how the edge behaves. At 0% sharp meets blurred all at once
          at the outline. At 50%, the default, the inner half of the oval is fully sharp and the
          blur fades in toward the outline, and higher values start the fade closer to the centre.
          For portraits and product shots, something between 40 and 70% looks natural.
        </p>
        <h2>What is Field Blur for?</h2>
        <p>
          Field Blur blends between two pins, each with its own amount of blur. The defaults put{" "}
          <strong>Pin 1</strong> at the left with 15 px of blur and <strong>Pin 2</strong> at the
          right with none, so the photo goes from blurred to sharp across the frame. Everything
          before the first pin gets the first pin&apos;s blur, everything past the second gets the
          second&apos;s, and the amount changes smoothly in between.
        </p>
        <p>
          In the street photo, put <strong>Pin 1 X</strong> and <strong>Pin 1 Y</strong> near the
          top, where the far end of the street is, with some blur, and Pin 2 at the bottom with 0
          px. The distance goes soft and the foreground stays crisp, much as a wide-open lens would
          have shot it.
        </p>
        <h2>How do I add motion with Path Blur?</h2>
        <p>
          Path Blur smears the image along a short curve, like a camera panning past something fast.
          Picstea uses one curve for the whole layer, set with these sliders:
        </p>
        <ul>
          <li>
            <strong>Angle</strong> is the direction of the streak, from −180° to 180°.
          </li>
          <li>
            <strong>Speed</strong> is the length of the streak in pixels, from 1 to 300.
          </li>
          <li>
            <strong>Curve</strong> bends the streak to one side or the other, as a percentage of its
            length.
          </li>
          <li>
            <strong>Centered blur</strong> (on by default) spreads the streak both ways from each
            pixel. Turn it off and the streak trails to one side only.
          </li>
        </ul>
        <p>
          Because the streak covers the whole layer, use a selection to decide where it goes. To
          make the street behind the cyclist rush past, select the cyclist with the{" "}
          <Link href="/docs/selections">selection tools</Link>, choose{" "}
          <strong>Select → Inverse</strong>, add a few pixels with{" "}
          <strong>Select → Feather…</strong> so the edge isn&apos;t harsh, and then run Path Blur
          with the angle matching the direction of travel.
        </p>
        <h2>How do I make wheels spin with Spin Blur?</h2>
        <p>
          Spin Blur rotates the pixels inside a circle around its centre. Choose{" "}
          <strong>Filter → Blur Gallery → Spin Blur…</strong>, put <strong>Center X</strong> and{" "}
          <strong>Center Y</strong> on the hub of the front wheel and set <strong>Radius</strong> (a
          percentage of the shorter side of the image) until the circle covers the wheel.{" "}
          <strong>Blur angle</strong>, from 0° to 360°, is how far each pixel is smeared around the
          circle. <strong>Feather</strong> fades the effect out toward the edge of the circle.
        </p>
        <p>
          Each Spin Blur covers one circle, so the rear wheel needs a second pass. Open the dialog
          again and move the centre; it starts from the settings you used last. On a pixel layer,{" "}
          <strong>Filter → Last Filter</strong> (Ctrl+Alt+F, or Cmd+Option+F on a Mac) repeats it
          with exactly the same settings. On a smart object you can add the same filter twice and
          keep both editable.
        </p>
        <h2>How does this compare with Photoshop and Photopea?</h2>
        <p>
          Photoshop and Photopea have the same five blur types, but you place them on the image
          itself. In Photoshop you drag pins, rings and handles on the canvas, and Field Blur can
          take several pins with a different blur on each. Adobe recommends converting the layer to
          a smart object first so the Blur Gallery is applied as a smart filter, which works the
          same way in Picstea. Photopea&apos;s Blur Gallery also uses control points on the image,
          and its guide says you can add as many blurs of each type as you need.
        </p>
        <p>
          Picstea sets the geometry with sliders, and each run of a filter has one of each: two pins
          for Field Blur, one oval, one band, one curve or one circle. For several spin centres or a
          path that changes direction, run the filter more than once, each time with a selection.
          The <Link href="/photoshop-alternative">Photoshop alternative</Link> and{" "}
          <Link href="/photopea-alternative">Photopea alternative</Link> pages compare more.
        </p>
        <h2>Questions people ask</h2>
        <h3>Can I blur only the background without selecting the subject?</h3>
        <p>
          Yes, if the subject is roughly oval or sits in a band: Iris Blur and Tilt-Shift keep that
          area sharp. For a complicated outline, select the subject and use Lens Blur on the
          inverted selection.
        </p>
        <h3>Is the preview the same as the final result?</h3>
        <p>
          On most photos, yes. On very large layers the preview is calculated at a reduced size so
          the dialog stays responsive. The result you apply is always full resolution.
        </p>
        <h3>Can I change the blur after clicking OK?</h3>
        <p>
          Only on a smart object, where the filter stays in the Smart filters list. On a pixel layer
          the blur becomes part of the pixels, and undo is the way back.
        </p>
        <h3>Is my photo uploaded to apply the blur?</h3>
        <p>No. Every Blur Gallery filter runs in your browser; Picstea has no server for images.</p>
        <p>
          The <Link href="/docs/filters">filters guide</Link> lists every filter in the menu.{" "}
          <EditorLink>Open Picstea</EditorLink> and try Tilt-Shift on a photo taken from up high.
        </p>
      </>
    ),
  },
  {
    slug: "pixelate-or-black-out-private-info-in-screenshots",
    title: "Pixelate or black out private info in screenshots",
    description:
      "Hide names, emails, account numbers and faces in a screenshot with Picstea's Mosaic filter, selections and solid fills, then export a flat PNG. Nothing uploads.",
    published: "2026-11-12",
    draft: false,
    body: () => (
      <>
        <p>
          To hide private details in a screenshot with Picstea, select each area with the{" "}
          <strong>Rectangular Marquee</strong>, <strong>Elliptical Marquee</strong> or{" "}
          <strong>Polygonal Lasso</strong>, then either fill it with black using{" "}
          <strong>Edit → Fill with Foreground</strong> (Shift+F5) or pixelate it with{" "}
          <strong>Filter → Pixelate → Mosaic…</strong>. Export the result with{" "}
          <strong>File → Export As…</strong> as a PNG, which saves only the flattened pixels. Use
          the solid fill for text. Mosaic and blur suit faces and photos, where you want the image
          to stay readable as a picture. The screenshot is opened and edited in your browser and
          stays on your device; nothing is uploaded, which matters when the thing you&apos;re hiding
          is the reason you didn&apos;t want to send the file anywhere.
        </p>
        <p>
          The example is a screenshot of a banking app you want to share with a support team: your
          name and email at the top, a round profile photo, an IBAN in the middle and a photo of a
          card that someone took at an angle.
        </p>
        <h2>How do I open the screenshot?</h2>
        <p>
          Drop the file onto the editor or choose <strong>File → Open Image…</strong> (Cmd/Ctrl+O).
          A PNG or JPEG screenshot opens as a single pixel layer, which is the kind of layer filters
          and fills work on. If you&apos;d like to compare before and after, press Cmd/Ctrl+J with
          nothing selected to duplicate the layer, and hide the copy with its eye icon. Delete that
          copy before you save anything with layers (more on that below).
        </p>
        <h2>How do I black out text completely?</h2>
        <p>
          A solid box is the safest way to hide text such as a name, email address or account
          number. It replaces the pixels, so there&apos;s nothing left to reconstruct.
        </p>
        <ol>
          <li>
            Pick the <strong>Rectangular Marquee</strong> (M) and drag over the name. Hold Shift and
            drag again over the email and the IBAN to add those areas to the same selection.
          </li>
          <li>Press D to reset the colours, so the foreground is black.</li>
          <li>
            Choose <strong>Edit → Fill with Foreground</strong> or press Shift+F5. Every selected
            area turns solid black in one undo step.
          </li>
          <li>Press Cmd/Ctrl+D to deselect.</li>
        </ol>
        <p>
          Make the boxes a little larger than the text. Descenders and the edges of letters that
          stick out of a box can give away more than you&apos;d expect. If the outline is slightly
          off, drag inside the selection to move it, or use the arrow keys, before you fill.
        </p>
        <h2>How do I pixelate a face or profile photo?</h2>
        <p>
          For the round profile photo, a mosaic hides the person and still looks tidy. Hold the
          Marquee tool&apos;s button (or right-click it) and choose{" "}
          <strong>Elliptical Marquee</strong>, or press Shift+M to switch to it. Hold Shift while
          dragging to get a circle, and Alt to draw from the centre.
        </p>
        <p>
          Then choose <strong>Filter → Pixelate → Mosaic…</strong>. The only setting is{" "}
          <strong>Cell size</strong>, from 2 to 200 px with 10 px as the default. Each square cell
          becomes the average colour of the pixels in it, and only the selected area changes. For a
          small avatar a few cells across are enough; on a face that fills more of the frame, raise
          the cell size until features such as eyes and mouth are gone. Watch the canvas while you
          move the slider, then press <strong>OK</strong>.
        </p>
        <p>
          To pixelate another area with the same cell size, select it and choose{" "}
          <strong>Filter → Last Filter</strong> (Cmd/Ctrl+Alt+F). It repeats Mosaic without opening
          the dialog.
        </p>
        <p>
          If you&apos;d rather blur, <strong>Filter → Blur → Gaussian Blur…</strong> has a{" "}
          <strong>Radius</strong> from 0.1 to 250 px. A light blur or a small mosaic on text can
          leave the shapes of the words visible enough to guess, so keep those for photos and use
          the black fill for anything written.
        </p>
        <h2>What about an area that isn&apos;t a rectangle?</h2>
        <p>
          The card in the screenshot was photographed at an angle, so its number runs diagonally. A
          rectangle around it would cover half the screen. Use the <strong>Polygonal Lasso</strong>{" "}
          instead: hold the Lasso tool&apos;s button and pick it, or press Shift+L. Click once at
          each corner of the number, then double-click or press Enter to close the shape. Backspace
          removes the last point if you misclick, and Escape throws the whole outline away. Fill it
          or pixelate it the same way as above.
        </p>
        <p>
          The <Link href="/docs/selections">selections guide</Link> has the rest of the selection
          shortcuts, including Alt to subtract from a selection.
        </p>
        <h2>Can I use neat rounded bars instead?</h2>
        <p>
          Yes. If the screenshot is going into a slide or a bug report, rounded bars look cleaner
          than hard black boxes. Choose the <strong>Rounded Rectangle</strong> from the shape
          tool&apos;s flyout (U, then Shift+U to cycle). It starts with a 16 px corner radius, which
          you can change in the <strong>Radius</strong> field of the options bar. New shapes are
          filled in blue by default, so set the <strong>Fill</strong> colour in the options bar to
          black or grey first, then drag a bar over each line of text.
        </p>
        <p>
          Each bar is its own shape layer sitting above the screenshot, and the text is still there
          underneath. That&apos;s fine for a PNG, JPEG or WebP export, which flattens everything
          into one image. It is a problem in any format that keeps layers, which the next section
          covers. If you want the bars burned in for good, choose{" "}
          <strong>Layer → Flatten Image</strong> before saving anything else.
        </p>
        <h2>Which format should I export?</h2>
        <p>
          Choose <strong>File → Export As…</strong> and pick <strong>PNG</strong>. PNG is lossless,
          so the black boxes keep sharp edges and screenshot text stays crisp. JPEG and WebP work
          too if the file needs to be smaller; the{" "}
          <Link href="/blog/png-vs-jpeg-vs-webp">PNG vs JPEG vs WebP post</Link> explains the
          trade-off. These three formats and PDF are written from the flattened image, so only the
          visible pixels end up in the file.
        </p>
        <p>
          Be careful with the formats that keep layers. A <strong>PSD</strong> export keeps every
          layer, so a shape bar and the text under it both go into the file, and anyone can hide the
          bar in another editor. <strong>SVG</strong> keeps shapes as vectors and embeds the other
          layers as images, with the same result. A <strong>.picstea</strong> project from{" "}
          <strong>File → Save Project As…</strong> keeps everything, including the hidden backup
          copy from earlier. Send the PNG, and keep the project for yourself if you want it. The{" "}
          <Link href="/docs/file-formats">file formats page</Link> lists what each format keeps.
        </p>
        <h2>How do other editors do this?</h2>
        <p>
          The steps carry over between editors. Photoshop Elements has the same filter under{" "}
          <strong>Filter → Pixelate → Mosaic</strong>, described in Adobe&apos;s help as redrawing
          the layer as square blocks of colour with an adjustable cell size. In GIMP the equivalent
          is <strong>Filters → Blur → Pixelize…</strong>. Picstea keeps Mosaic where Photoshop
          Elements users look for it, and it runs in a browser tab without an install or an account.
          If you&apos;re weighing up editors more generally, the{" "}
          <Link href="/gimp-alternative">GIMP comparison</Link> and the{" "}
          <Link href="/photoshop-alternative">Photoshop comparison</Link> go through what each one
          does and doesn&apos;t have.
        </p>
        <h2>Questions people ask</h2>
        <h3>Can someone undo a mosaic?</h3>
        <p>
          Not from the exported PNG, which holds only the pixelated pixels. With small cells over
          text the blocks can still hint at the letters, so use a solid fill for names and numbers.
        </p>
        <h3>Why is the Mosaic filter greyed out?</h3>
        <p>
          Filters work on pixel layers and smart objects that aren&apos;t locked. If a shape or text
          layer is active, click the screenshot layer in the Layers panel first. On a smart object
          the filter is added as a smart filter, which can be switched off again, so for redaction
          use a plain pixel layer.
        </p>
        <h3>Can I hide the same areas on a lot of screenshots at once?</h3>
        <p>
          Not really. Picstea can record filters and fills as an action and run it over a batch of
          files, but selections drawn with the marquee or lasso aren&apos;t recorded, so an action
          can&apos;t place the boxes for you. Redaction is done one screenshot at a time. The{" "}
          <Link href="/blog/record-actions-and-batch-process-images">actions and batch post</Link>{" "}
          shows what can be recorded.
        </p>
        <h3>Is the screenshot uploaded anywhere?</h3>
        <p>
          No. Picstea opens, edits and exports the image in your browser and has no server for
          images, so the unredacted version never leaves your device.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink>, drop in a screenshot and black out the first line
          you don&apos;t want anyone else to read.
        </p>
      </>
    ),
  },
  {
    slug: "straighten-document-photo-picstea-vs-photoshop-gimp",
    title: "Straighten a document photo: Picstea vs Photoshop",
    description:
      "Turn a phone photo of a page taken at an angle into a flat, square-on document with Perspective Crop and Straighten, in Picstea, Photoshop and GIMP.",
    published: "2026-11-13",
    draft: false,
    body: () => (
      <>
        <p>
          To flatten a photo of a document that was taken at an angle, use a perspective crop: you
          put four corners on the four corners of the page, and the editor stretches that area into
          a rectangle. In Picstea that is the <strong>Perspective Crop</strong> tool (press C, then
          Shift+C), and you finish with Enter. Photoshop has a tool with the same name that works
          the same way. GIMP gets there with its Perspective transform tool. If the page is only
          rotated, as a crooked scan is, the <strong>Straighten</strong> button in the Crop tool is
          enough. Picstea runs in your browser, so the photo stays on your device and nothing is
          uploaded.
        </p>
        <p>
          The example is a signed two-page rental agreement. You photographed page one on a desk
          with your phone, standing slightly to the left, so the page is a lopsided trapezoid with
          the desk showing around it. Page two came out of a flatbed scanner a few degrees crooked.
          The landlord wants both as tidy PDFs.
        </p>
        <h2>How do I flatten the angled photo in Picstea?</h2>
        <ol>
          <li>
            Open <EditorLink>the Picstea editor</EditorLink> and drop the photo in, or choose{" "}
            <strong>File → Open Image…</strong> (Cmd/Ctrl+O). iPhone HEIC photos open too.
          </li>
          <li>
            Press C for the Crop tool, then Shift+C to switch to <strong>Perspective Crop</strong>.
            Shift+C switches back again.
          </li>
          <li>Drag a rough box over the page.</li>
          <li>
            Drag each of the four corners onto a corner of the paper. Zoom in if the corners are
            hard to see. Dragging inside the box moves all four at once.
          </li>
          <li>
            Press Enter or click <strong>Apply crop</strong>. The area inside the four corners
            becomes the new canvas, as a rectangle. Esc or <strong>Reset</strong> clears the box so
            you can start again.
          </li>
        </ol>
        <p>
          The whole thing is one undo step, so Cmd/Ctrl+Z brings the original photo back. A corner
          stops moving if dragging it further would fold the box over itself, because the four
          corners have to stay a four-sided shape.
        </p>
        <p>
          Perspective Crop changes the whole document, with every layer in it. Pixel layers are
          redrawn, masks follow, and text and shape layers are turned into smart objects first so
          the text can still be edited inside them. Guides are removed. For a single phone photo
          none of that matters, but it does if you run the tool on a layered file.
        </p>
        <h2>Why does the page come out a little too wide or too tall?</h2>
        <p>
          Picstea works out the size of the result from the box you drew. The new width is the
          average of the top and bottom edges, and the new height is the average of the left and
          right edges. A photo taken from a steep angle shortens the page in one direction, so the
          result can look slightly squashed next to the real sheet. The tool has no width and height
          fields to force a paper size.
        </p>
        <p>
          To correct it, open <strong>Image → Image Size…</strong>, untick{" "}
          <strong>Constrain proportions</strong> and type a width and height in the ratio of the
          paper. A4 is 210 × 297 mm, so 2100 × 2970 pixels has the right shape. You&apos;ll get a
          closer result with less fixing if you take the photo from directly above the page.
        </p>
        <h2>What if the page is only crooked, like a scan?</h2>
        <p>
          Page two has no perspective problem. Its edges are parallel and it is just rotated, so it
          needs the ordinary Crop tool:
        </p>
        <ol>
          <li>Press C.</li>
          <li>
            Click <strong>Straighten</strong> in the options bar.
          </li>
          <li>
            Drag along something that should be level or upright: a line of text, a table rule, or
            the edge of the sheet.
          </li>
          <li>
            Picstea rotates the canvas by that angle and fits the crop box inside the rotated
            picture, so the empty corners are left out. Adjust the box if you like, then press
            Enter.
          </li>
        </ol>
        <p>
          The line is matched to whichever axis is nearer, so a line drawn along the side of the
          page straightens to vertical and one drawn along a row of text straightens to horizontal.
          If you already know the angle, <strong>Image → Image Rotation → Arbitrary…</strong> takes
          a number in steps of 0.1° with a choice of Clockwise or Counter-clockwise, and the canvas
          grows to fit.
        </p>
        <p>
          While you are in the Crop tool, the <strong>Ratio</strong> menu has Free, Original ratio,
          1:1, 4:5, 5:4, 3:2, 2:3, 16:9, 9:16 and Custom ratio. Crop normally keeps the pixels
          outside the new canvas, so a layer can be moved back into view later. Tick{" "}
          <strong>Delete cropped pixels</strong> to remove them instead. The{" "}
          <Link href="/docs/transform-warp-and-crop">transform, warp and crop documentation</Link>{" "}
          covers each option.
        </p>
        <h2>How does Photoshop do it?</h2>
        <p>
          Almost identically. Adobe&apos;s help pages describe holding the Crop tool to pick the
          Perspective Crop tool, drawing a marquee around the object, moving its corners to the
          object&apos;s edges and pressing Enter or Return. For rotation, Photoshop&apos;s Crop tool
          has a Straighten control in the options bar that you use by drawing a line along something
          that should be level, and a Delete Cropped Pixels checkbox that works the way
          Picstea&apos;s does.
        </p>
        <p>
          The difference is in how you get the editor. Adobe sells Photoshop only as a Creative
          Cloud subscription, while Picstea is free, runs in a browser tab and needs no account. If
          you already pay for Photoshop, use it for this; one crooked contract isn&apos;t much of a
          reason to subscribe if you don&apos;t. There is a longer comparison on the{" "}
          <Link href="/photoshop-alternative">Photoshop alternative page</Link>.
        </p>
        <h2>How does GIMP do it?</h2>
        <p>
          GIMP is free and open source, and you install it on your computer. It splits the job
          across two tools in a different way.
        </p>
        <ul>
          <li>
            For rotation, the Measure tool (<strong>Tools → Measure</strong>) has a{" "}
            <strong>Straighten</strong> button. You drag a measuring line along the crooked edge and
            click the button. In its default Auto mode it snaps to the smaller angle to vertical or
            horizontal, which is the same nearest-axis behaviour as Picstea&apos;s.
          </li>
          <li>
            For perspective, the Perspective tool (
            <strong>Tools → Transform Tools → Perspective</strong>, Shift+P) is a transform tool.
            Its options include a <strong>Direction</strong> setting,{" "}
            <strong>Corrective (Backward)</strong>, which the GIMP manual says is for repairing
            images with geometric errors, and a <strong>Clipping</strong> setting,{" "}
            <strong>Crop to result</strong>, which leaves out the transparent corners the transform
            creates.
          </li>
        </ul>
        <p>
          Both routes work. GIMP gives you more settings to choose, and Picstea asks for four corner
          drags and Enter. The <Link href="/gimp-alternative">GIMP alternative page</Link> compares
          the two editors more widely.
        </p>
        <h2>How do I clean up the page and save it as a PDF?</h2>
        <p>
          A photographed page is usually grey where it should be white. Choose{" "}
          <strong>Layer → New Adjustment Layer → Levels</strong> and drag the white input left until
          the paper turns white, then bring the black input right until the text is solid. The{" "}
          <Link href="/blog/levels-and-curves-explained">Levels and Curves post</Link> explains what
          each slider does. <strong>Image → Auto Contrast</strong> is the one-click version.
        </p>
        <p>
          Then choose <strong>File → Export As…</strong> and pick <strong>PDF</strong>. It saves one
          page at the document&apos;s resolution, without lossy compression. Each document exports
          as its own PDF, so the two pages of the agreement become two files. Pick{" "}
          <strong>JPEG</strong> if the landlord would rather have a small image. The{" "}
          <Link href="/docs/file-formats">file formats documentation</Link> lists what every export
          format keeps.
        </p>
        <h2>Questions people ask</h2>
        <h3>Can I use Edit → Transform → Perspective for this?</h3>
        <p>
          You can, but it is the wrong tool for a whole photo. The commands in{" "}
          <strong>Edit → Transform</strong> (Skew, Distort, Perspective and Warp) reshape one layer
          and leave the canvas alone, so you would still have to crop afterwards. They are meant for
          fitting a layer onto something in the picture, such as a screenshot onto a laptop screen.
        </p>
        <h3>Does straightening make the picture smaller?</h3>
        <p>
          A little. After rotating, the crop box is fitted inside the rotated picture so that no
          empty corners show, and the wider the angle, the more of the edges it trims. You can drag
          the box out again before pressing Enter if you would rather keep the edges and the empty
          corners with them.
        </p>
        <h3>Can I fix several photographed pages in one go?</h3>
        <p>
          No. The four corners sit in a different place on every photo, so each page is opened and
          corrected by hand.
        </p>
        <h3>Is the document uploaded anywhere?</h3>
        <p>
          No. Picstea opens, corrects and exports the file in your browser and has no server for
          images, so a contract or an ID stays on your device.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink>, drop in a photo of a page, press C and then
          Shift+C, and put the four corners on the paper.
        </p>
      </>
    ),
  },
  {
    slug: "put-a-logo-on-a-mug-with-warp",
    title: "Put a logo on a mug photo with Warp",
    description:
      "Make a mug mockup in your browser: place a logo as a smart object, bend it with Edit → Transform → Warp, blend it into the glaze and swap the design later.",
    published: "2026-11-14",
    draft: false,
    body: () => (
      <>
        <p>
          To put a flat logo onto a curved mug in a photo, place the logo as a smart object, then
          bend it with <strong>Edit → Transform → Warp</strong> so its top and bottom edges follow
          the rim and the base. Set the layer&apos;s blend mode to <strong>Multiply</strong> so the
          mug&apos;s shading shows through, and paint a mask where the handle or a hand covers the
          print. Because the logo is a smart object, the warp stays editable and you can replace the
          design later without bending it again. Picstea does all of this in your browser; the photo
          and the logo stay on your device and nothing is uploaded.
        </p>
        <p>
          The example: you sell printed mugs and have one good photo of a plain white mug, shot from
          a little above, with the handle on the right. You want to show three customer logos on it
          without a reshoot.
        </p>
        <h2>How do I add the logo so it can be bent without losing quality?</h2>
        <ol>
          <li>
            Open the mug photo in the <EditorLink>editor</EditorLink> with{" "}
            <strong>File → Open Image…</strong>, or drop it onto the page.
          </li>
          <li>
            Choose <strong>File → Place → Place Embedded…</strong> and pick the logo. PNG, JPEG,
            WebP, SVG, PSD (with its layers), TIFF, PDF (the first page) and <code>.picstea</code>{" "}
            projects all work. The logo arrives as a smart object, at its own size, in the middle of
            the canvas.
          </li>
          <li>
            Press <strong>Cmd/Ctrl+T</strong> (Free Transform) and scale it down to the width of the
            print area. Press Enter.
          </li>
        </ol>
        <p>
          A smart object keeps the original logo inside it and is redrawn from that original at
          whatever size and shape it ends up, so scaling and warping several times doesn&apos;t blur
          it. <strong>File → Place → Place Image as Layer…</strong> would give you a plain pixel
          layer instead, and on a pixel layer a warp is baked into the pixels as soon as you press
          Enter. The <Link href="/blog/smart-objects-explained">smart objects post</Link> covers the
          idea in more depth.
        </p>
        <h2>How do I bend the logo around the mug?</h2>
        <p>
          With the logo layer selected, choose <strong>Edit → Transform → Warp</strong>. A 4 × 4
          grid appears over the layer, and the options bar shows a <strong>Warp</strong> menu, three
          number fields (<strong>Bend</strong>, <strong>H</strong> and <strong>V</strong>, each from
          −100 to 100 %) and <strong>Apply</strong> and <strong>Cancel</strong> buttons.
        </p>
        <p>
          The menu lists Custom and 13 styles: Arc, Arc Lower, Arc Upper, Arch, Bulge, Flag, Wave,
          Fish, Rise, Fisheye, Inflate, Squeeze and Twist. On a mug seen from slightly above, the
          rim and the base both look like shallow smiles, so the print has to curve down in the
          middle. Two good starting points:
        </p>
        <ul>
          <li>
            <strong>Arch</strong> moves the whole logo up or down in the middle by the same amount,
            top and bottom together. Choose it and type a negative <strong>Bend</strong>, such as
            −15 %, to make the middle dip.
          </li>
          <li>
            <strong>Arc Lower</strong> bends only the bottom edge, which helps when the photo was
            taken closer to eye level and the top of the print is nearly straight.
          </li>
        </ul>
        <p>
          <strong>H</strong> and <strong>V</strong> add horizontal and vertical distortion on top of
          the style. Small values are usually enough. Then compare the curve of the logo with the
          curve of the rim. If they don&apos;t quite match, drag any of the grid&apos;s 16 points.
          As soon as you move one by hand the menu switches to <strong>Custom</strong>, and the
          number fields are disabled because the grid no longer comes from a preset. Pulling the two
          outer columns of points slightly inwards makes the logo look as if it turns away from you
          at the sides of the mug.
        </p>
        <p>
          Press Enter or click <strong>Apply</strong>. Esc cancels. The whole warp is one undo step.
        </p>
        <h2>What if the mug is photographed at an angle?</h2>
        <p>
          If the mug leans or the camera was off to one side, fix the perspective first and warp
          second. Choose <strong>Edit → Transform → Perspective</strong> and drag a corner: its
          partner on the same edge moves the opposite way, so the logo leans away from you. Press
          Enter. When you then choose <strong>Edit → Transform → Warp</strong> on the same smart
          object, the grid starts from that perspective shape and you bend from there.
        </p>
        <p>
          <strong>Edit → Transform → Distort</strong> lets you move each corner freely. It is the
          right tool for flat surfaces in the same shoot, such as a card leaning against the mug or
          a price sign. <strong>Skew</strong> slants the layer along one edge. The{" "}
          <Link href="/docs/transform-warp-and-crop">transform, warp and crop docs</Link> list what
          each command does.
        </p>
        <h2>How do I make the print look like part of the mug?</h2>
        <p>A freshly warped logo still sits on top of the photo like a sticker. To fix that:</p>
        <ol>
          <li>
            In the Layers panel, set the logo layer to <strong>Multiply</strong>. White parts of the
            logo disappear and the mug&apos;s shading darkens the print where the mug curves away
            from the light. For a logo on a dark mug, try <strong>Screen</strong> instead.
          </li>
          <li>
            A glazed mug usually has a bright streak that should sit on top of the print. Choose{" "}
            <strong>Layer → Layer Style → Blending Options…</strong> and use{" "}
            <strong>Blend If</strong>: Alt-drag the white thumb of the{" "}
            <strong>Underlying Layer</strong> slider to split it, so the brightest parts of the
            photo show through the logo with a soft edge. The{" "}
            <Link href="/blog/layer-styles-blend-if-and-the-image-menu">Blend If post</Link>{" "}
            explains the sliders.
          </li>
          <li>
            If the handle or a hand overlaps the print, choose{" "}
            <strong>Layer → Raster Mask → Add Layer Mask</strong> and paint black on the mask with
            the Brush where the logo should be hidden. The mask is linked to the layer, so it moves
            with it.
          </li>
        </ol>
        <p>
          If the print still looks too crisp next to a slightly soft photo, lower the layer&apos;s
          opacity a little, to around 90 %.
        </p>
        <h2>How do I swap in the next customer&apos;s logo?</h2>
        <p>
          Double-click the smart object&apos;s thumbnail in the Layers panel, or choose{" "}
          <strong>Layer → Smart Object → Edit Contents</strong>. The logo opens in its own tab.
          Delete the old logo there, place the new one, and save with Cmd/Ctrl+S or close the tab.
          Back in the mug photo, the new logo comes out with the same warp, blend mode, Blend If
          settings and mask. Then choose <strong>File → Export As…</strong> and pick{" "}
          <strong>JPEG</strong> or <strong>WebP</strong> for the shop listing, and repeat for the
          third logo.
        </p>
        <p>
          Size the new logo to fill about the same area of the contents tab as the old one did. The
          warp bends the whole contents box, so a small logo in a corner of it ends up in the wrong
          place on the mug.
        </p>
        <h2>How does this compare with Photoshop?</h2>
        <p>
          Photoshop has the same command at <strong>Edit → Transform → Warp</strong>, with preset
          styles and a custom grid, and a warp on a smart object stays editable there too. It also
          has a <strong>Cylinder</strong> warp preset, added in Photoshop 23.4, which is made for
          labels on bottles, cans and mugs. Picstea has no Cylinder preset, so you build the curve
          from Arch or Arc Lower and finish it by dragging points. Picstea&apos;s warp styles are
          close to Photoshop&apos;s but not identical. Photoshop is a paid subscription that you
          install; the <Link href="/photoshop-alternative">Photoshop alternative page</Link>{" "}
          compares the two in more detail.
        </p>
        <h2>Questions people ask</h2>
        <h3>Can I warp text without turning it into pixels?</h3>
        <p>
          Yes. When you choose Warp on a text layer, Picstea turns it into a smart object first. The
          text is still inside and you can edit it with Layer → Smart Object → Edit Contents.
        </p>
        <h3>Can I go back and change the warp later?</h3>
        <p>
          On a smart object, yes: choose Edit → Transform → Warp again and the grid comes back as
          you left it, with the points ready to drag. The style and the Bend, H and V values
          aren&apos;t stored, so a saved warp always reopens as Custom. On a pixel layer the warp is
          final once you press Enter, apart from undo.
        </p>
        <h3>Will the warp survive if I save as PSD?</h3>
        <p>
          Picstea writes smart objects with their warp or perspective into PSD files, and PSDs from
          Photoshop with warped or perspective smart objects open with the effect kept and editable.
          The <Link href="/docs/file-formats">file formats docs</Link> list what else a PSD keeps.
        </p>
        <h3>Why is the Move tool frame a rectangle after warping?</h3>
        <p>
          A distorted smart object&apos;s Move-tool frame is still its undistorted box. It&apos;s a
          known limitation, and the warped logo itself is drawn correctly.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink>, drop in a product photo and choose File → Place →
          Place Embedded… to start your first mockup.
        </p>
      </>
    ),
  },
  {
    slug: "open-tiff-pdf-and-psb-files-in-your-browser",
    title: "Open TIFF, PDF and PSB files in your browser",
    description:
      "How Picstea opens TIFF files with their Photoshop layers, turns a PDF page into an image at the resolution you pick, and reads PSB files, all on your device.",
    published: "2026-11-16",
    draft: false,
    body: () => (
      <>
        <p>
          You can open a TIFF, a PDF or a PSB file in Picstea the same way you open a JPEG: choose{" "}
          <strong>File → Open Image…</strong> (Cmd/Ctrl+O) or drop the file on the editor. A TIFF
          opens as an image, and a layered TIFF saved by Photoshop opens with its layers. A PDF page
          opens as a picture, and if the PDF has several pages Picstea asks which page and at what
          resolution. A PSB opens like a PSD, as long as it fits Picstea&apos;s size limit.
          Everything is read in your browser, so the files stay on your device and nothing is
          uploaded.
        </p>
        <p>
          Say a printer has sent back the files for a café&apos;s new menu: a product photo saved as
          a layered TIFF from Photoshop, a four-page PDF proof of the printed menu, and a PSB of the
          poster artwork. You want to fix the photo, pull page three of the proof out as an image
          for Instagram, and check the poster&apos;s layers.
        </p>
        <h2>How do I open a layered TIFF from Photoshop?</h2>
        <ol>
          <li>
            Open <EditorLink>the Picstea editor</EditorLink> and choose{" "}
            <strong>File → Open Image…</strong>, or drag the <code>.tif</code> file onto the window.
          </li>
          <li>
            If Photoshop saved the layers inside the TIFF, Picstea hands that layer data to its PSD
            reader, so its layers, groups, masks and blend modes are read the same way as in a PSD.
            Anything that can&apos;t be kept is listed when the file opens.
          </li>
          <li>
            If the TIFF has no layers, or its layer data is damaged, the flattened image opens as a
            single layer on a transparent canvas. The resolution stored in the file (its ppi) is
            kept.
          </li>
        </ol>
        <p>
          Picstea decodes TIFF itself in a background worker. It reads 1, 8 and 16-bit grey, RGB and
          palette images, with or without transparency, in strips or tiles, uncompressed or
          compressed with LZW, ZIP (Deflate), PackBits or JPEG. A 16-bit TIFF opens as 8 bits per
          channel, because Picstea documents are 8-bit RGB. A TIFF with several images opens the
          first one.
        </p>
        <p>
          Some TIFFs are refused with a message that says why: CMYK TIFFs (save them as RGB first),
          floating-point TIFFs, TIFFs with separate colour planes, and BigTIFF files. Camera RAW
          files such as DNG, CR2, NEF and ARW are built on the TIFF format, and Picstea recognises
          them and says they can&apos;t be opened yet, so export the photo as JPEG or TIFF from your
          camera software first.
        </p>
        <h2>How do I turn one page of a PDF into an image?</h2>
        <ol>
          <li>
            Choose <strong>File → Open Image…</strong> and pick the PDF, or drop it on the editor.
          </li>
          <li>
            For a PDF with more than one page, the <strong>Open PDF</strong> dialog appears. Type
            the page number in <strong>Page (of 4)</strong>; the number in brackets is the
            file&apos;s page count.
          </li>
          <li>
            Pick a <strong>Resolution</strong>: 72, 96, 150, 200 or 300 ppi. 150 is the default.
            Under the fields the dialog shows how large page 1 will be in pixels at that resolution,
            for example &quot;Page 1 opens at 1240 × 1754 px&quot; for an A4 page at 150 ppi.
          </li>
          <li>
            Click <strong>OK</strong>. The page opens as a new document with one pixel layer.
          </li>
        </ol>
        <p>
          A one-page PDF skips the dialog and opens at 150 ppi. For the Instagram post, 150 ppi is
          plenty, and you can crop the page to 4:5 with the Crop tool&apos;s <strong>Ratio</strong>{" "}
          menu, then save it with <strong>File → Export As…</strong> (Cmd/Ctrl+Shift+E) as JPEG.
          Choose 300 ppi to zoom into small text or print the page.
        </p>
        <p>
          Text and vector drawings in the PDF become pixels at the resolution you chose, which is
          why that choice matters. If a page would be larger than 12,000 pixels on a side or 36
          megapixels at the chosen resolution, Picstea tells you and asks for a lower one. A PDF
          that is protected with a password has to have the password removed before Picstea can open
          it.
        </p>
        <h2>Where does the PDF reader come from?</h2>
        <p>
          Picstea uses PDF.js, the open-source PDF reader from Mozilla, served from Picstea&apos;s
          own site. It is downloaded only the first time you open a PDF, runs on your device, and is
          kept for offline use after that. It is set up so that it never fetches anything a PDF file
          points to on the internet. The{" "}
          <Link href="/docs/privacy-and-storage">privacy and storage page</Link> explains what the
          browser keeps.
        </p>
        <h2>Can I open a PSB file?</h2>
        <p>
          Yes. PSB is Photoshop&apos;s Large Document Format, the variant of PSD made for very big
          files, and Picstea reads it with the same reader it uses for PSD. Layers, groups, masks,
          editable text, adjustment layers, layer styles and smart objects come through the same
          way. The{" "}
          <Link href="/blog/open-psd-files-with-editable-text-and-adjustments">
            post on opening PSDs with editable text and adjustments
          </Link>{" "}
          goes through what is kept.
        </p>
        <p>
          Picstea documents can be at most 12,000 pixels on a side and 36 megapixels in total, and
          many PSB files are larger than that, because size is the reason people save as PSB. A PSB
          above the limit is refused with a message that names the limit. A PSB that fits opens
          normally. When you export it again, choose <strong>PSD</strong> in{" "}
          <strong>File → Export As…</strong>; Picstea writes PSD and does not write PSB.
        </p>
        <h2>Can I place a TIFF or PDF into another design?</h2>
        <p>
          Yes. <strong>File → Place Image as Layer…</strong> adds a TIFF or a PDF to the open
          document as a pixel layer, and <strong>File → Place Embedded…</strong> adds it as a smart
          object. Pasting a copied file while a document is open places it as a layer too (dropping
          a file always opens it as a new document). Placing and pasting use page 1 of a PDF at 150
          ppi, so to place another page, open that page as its own document first and copy it
          across.
        </p>
        <p>
          So you can open the poster PSB, place the product photo from the TIFF as a smart object,
          and scale it without losing quality, because smart objects are redrawn from their source.
          The <Link href="/blog/smart-objects-explained">smart objects post</Link> covers how that
          works.
        </p>
        <h2>How do I convert TIFF or PDF files to JPEG or PNG in bulk?</h2>
        <p>
          <strong>File → Convert…</strong> turns files into PNG, JPEG or WebP without opening them
          as documents. Pick up to 200 files, choose a format under <strong>Convert to</strong> (and
          a <strong>Quality</strong> for JPEG and WebP), and click <strong>Convert</strong>. One
          file is saved directly; several are saved together as a ZIP. TIFFs are converted from
          their flattened image and PDFs from page 1 at 150 ppi. Nothing is uploaded or kept in the
          browser. The <Link href="/docs/file-formats">file formats documentation</Link> lists every
          format Picstea opens and exports.
        </p>
        <h2>How do GIMP and Photopea handle these formats?</h2>
        <p>
          GIMP has an <strong>Import from PDF</strong> dialog that can bring in several pages at
          once, either as separate images or as layers of one image, with width, height and
          resolution fields that stay linked. If you need every page of a PDF at once, that is
          quicker than opening pages one at a time in Picstea. GIMP is a desktop install; the{" "}
          <Link href="/gimp-alternative">GIMP alternative page</Link> compares the two in more
          detail.
        </p>
        <p>
          Photopea is another browser editor. Its home page lists TIFF and PDF among the formats it
          opens, and its documentation says it does not upload your files. The{" "}
          <Link href="/photopea-alternative">Photopea alternative page</Link> compares it with
          Picstea feature by feature.
        </p>
        <h2>Questions people ask</h2>
        <h3>Why does my TIFF open without its layers?</h3>
        <p>
          Only TIFFs that Photoshop saved with layers carry layer data. Other TIFFs hold one
          flattened image. If a Photoshop TIFF&apos;s layer data is damaged, Picstea opens the
          flattened image instead of failing.
        </p>
        <h3>Can I edit the text in a PDF?</h3>
        <p>
          No. A PDF page opens as a picture, so its text becomes pixels. You can paint over it,
          clone over it or add new text layers on top, but the original words can&apos;t be retyped.
        </p>
        <h3>Can Picstea save a TIFF or a PSB?</h3>
        <p>
          No. Export As saves PNG, JPEG, WebP, SVG, PDF and PSD. A TIFF or PSB you open can be saved
          as a PSD with its layers, or as a flat image.
        </p>
        <h3>Do these files leave my computer?</h3>
        <p>
          No. The TIFF decoder, the PSD reader and PDF.js all run in your browser, and Picstea has
          no server that receives images.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and drop in a TIFF, a PDF or a PSB to see what it
          keeps.
        </p>
      </>
    ),
  },
  {
    slug: "fix-red-eye-and-flash-photos-online",
    title: "Fix red eye and flash problems in a photo",
    description:
      "Remove red eye, flash dust spots, a colour cast and dark corners from a flash photo in Picstea, with the tools and menu paths to use and what each one can't do.",
    published: "2026-11-16",
    draft: false,
    body: () => (
      <>
        <p>
          To fix red eye in Picstea, pick the <strong>Red Eye</strong> tool (it shares a toolbar
          slot with the healing brushes, shortcut J), set <strong>Pupil size</strong> a little
          larger than the pupil and click or paint over each red pupil. Only strongly red pixels
          change, so the iris and eyelid stay as they were. A flash photo usually has other problems
          too: bright dust specks lit by the flash, an orange or blue cast where flash meets room
          light, and dark corners. Picstea has a tool for each of these, and the photo stays on your
          device the whole time; nothing is uploaded.
        </p>
        <p>
          The example here is a phone photo from a birthday dinner, taken with the flash on: two
          people with red pupils, a few white specks floating in front of the dark wall behind them,
          warm orange light from the ceiling lamps, and a frame that gets darker towards the
          corners.
        </p>
        <h2>Before you start: keep a clean copy</h2>
        <ol>
          <li>
            Open <EditorLink>the Picstea editor</EditorLink> and drop the photo onto it, or choose{" "}
            <strong>File → Open Image…</strong>.
          </li>
          <li>
            Choose <strong>Layer → Duplicate Layer</strong> (Cmd/Ctrl+J). You&apos;ll retouch the
            copy, and you can hide it at any time to compare with the original underneath.
          </li>
        </ol>
        <p>
          The Red Eye tool and the Spot Healing Brush paint on pixel layers. If you click with them
          on a text layer, a shape or a smart object, Picstea says the tool works on pixel layers
          and nothing changes. Do the retouching before you turn anything into a smart object.
        </p>
        <h2>How do I remove red eye?</h2>
        <ol>
          <li>
            Press J to get the healing tool group, then Shift+J until the <strong>Red Eye</strong>{" "}
            icon shows. You can also right-click or hold the healing icon in the toolbar and pick it
            from the flyout.
          </li>
          <li>
            In the options bar, set <strong>Pupil size</strong>. It is the brush diameter in
            document pixels (2 to 500 px, default 30). Zoom in and make it a bit bigger than the red
            area.
          </li>
          <li>
            Set <strong>Darken</strong> (0 to 100%, default 50%). Higher values give a darker pupil.
            Around 50% looks natural on most faces; push it up if the pupils still look grey.
          </li>
          <li>Click on each red pupil, or paint over it if one click doesn&apos;t cover it.</li>
        </ol>
        <p>
          Under the brush, a pixel only changes when its red value is at least 60 and at least 1.5
          times the average of its green and blue. Those pixels lose their red and get darker. Skin
          and lips are usually not red enough to pass that test, so a slightly sloppy stroke
          doesn&apos;t paint the face grey. Each click or stroke is one step in{" "}
          <strong>History</strong>, so Cmd/Ctrl+Z takes back just that eye.
        </p>
        <p>
          The tool only removes red, though. Pets often reflect a flash as green, yellow or white
          eye shine, and the Red Eye tool leaves those colours alone. For a pet, paint the pupil
          with the <strong>Brush</strong> on a new layer in a dark colour, or darken it with{" "}
          <strong>Burn</strong>. Photoshop Elements has a separate <strong>Pet Eye</strong> option
          for this; Picstea does not.
        </p>
        <h2>How do I clean up flash dust specks?</h2>
        <p>
          The flash lights up dust and tiny drops close to the lens, and they show as soft white
          dots on a dark background. Each one is small and sits on plain wall or fabric, the case
          the <strong>Spot Healing Brush</strong> handles best.
        </p>
        <ol>
          <li>
            Press Shift+J until the <strong>Spot Healing Brush</strong> is active (or pick it from
            the healing flyout).
          </li>
          <li>
            Set <strong>Size</strong> slightly larger than a speck and leave{" "}
            <strong>Hardness</strong> around the default 50% so the edge blends.
          </li>
          <li>Click each speck, or drag over a short run of them.</li>
        </ol>
        <p>
          You don&apos;t Alt-click a source first. When you press the mouse button, Picstea looks at
          eight patches around the spot, one and a half brush widths away in each direction, and
          compares each with the ring of pixels right around the speck. The patch whose average
          colour matches that ring best becomes the source, and the healing pass then matches its
          tone to the surroundings. That works well for a speck on a plain wall. Near an edge, such
          as a speck on someone&apos;s shoulder against the wall, a patch from the wrong side can
          win; switch to the <strong>Healing Brush</strong> and Alt-click a clean spot yourself.
          There is no content-aware fill for larger objects yet.
        </p>
        <h2>How do I fix the orange colour cast?</h2>
        <p>
          Choose <strong>Image → Auto Color</strong>. Picstea reads the histogram of the whole
          image, stretches each colour channel, then sets each channel&apos;s midtone so the average
          colour comes out neutral grey. It ignores the darkest and lightest 0.1% of pixels so a few
          specular highlights from the flash don&apos;t throw it off.
        </p>
        <p>
          The result is added as a <strong>Levels</strong> adjustment layer named &quot;Auto
          Color&quot;, so nothing is baked in. If it overcorrects and the faces look cold, lower the
          layer&apos;s opacity in the Layers panel, or select the layer and fine-tune the red, green
          and blue channels in the Properties panel. If the image already uses the full range,
          Picstea tells you so and adds nothing. For a deliberate warm-to-cool shift instead of a
          neutral one, a <strong>Temperature/Tint</strong> adjustment layer from{" "}
          <strong>Layer → New Adjustment Layer</strong> gives you a slider.
        </p>
        <h2>How do I brighten dark corners?</h2>
        <p>
          Phone lenses and small flashes both darken the edges of the frame. The fix is in{" "}
          <strong>Filter → Lens Correction…</strong>, and it is worth applying it as a smart filter
          so you can come back to it.
        </p>
        <ol>
          <li>
            Select the retouched layer and choose{" "}
            <strong>Layer → Smart Object → Convert to Smart Object</strong>.
          </li>
          <li>
            Choose <strong>Filter → Lens Correction…</strong>. Move <strong>Vignette amount</strong>{" "}
            to the right (up to 100) to lighten the corners; values to the left darken them instead.
          </li>
          <li>
            Use <strong>Vignette midpoint</strong> (0 to 100, default 50) to set how far in from the
            edge the correction reaches. Lower values start it closer to the centre.
          </li>
        </ol>
        <p>
          The same dialog has <strong>Remove distortion</strong> for the bulge a wide phone lens
          gives to faces near the edge of the frame, and <strong>Fix red/cyan fringe</strong> and{" "}
          <strong>Fix blue/yellow fringe</strong> for coloured edges along high-contrast lines.
          Because the layer is a smart object, the filter is listed in the Properties panel, where
          you can click its name to change the settings later, hide it or delete it.
        </p>
        <h2>How does this compare with Photoshop Elements?</h2>
        <p>
          Photoshop Elements uses an Eye tool with <strong>Pupil Radius</strong> and{" "}
          <strong>Darken Amount</strong> settings, an Auto Correct button, a Pet Eye check box, and
          an option to fix red eye automatically when photos are imported. Its Spot Healing Brush
          has Proximity Match, Create Texture and Content-Aware types. Picstea&apos;s Red Eye tool
          has the two manual settings only, with no automatic eye detection and no pet mode, and its
          Spot Healing Brush has one mode that picks a nearby patch. Picstea runs in a browser tab
          and needs no install. If you are weighing it against Adobe&apos;s full editor, the{" "}
          <Link href="/photoshop-alternative">Photoshop alternative</Link> page lists what is and
          isn&apos;t there.
        </p>
        <h2>Saving the result</h2>
        <p>
          Choose <strong>File → Export As…</strong> and pick JPEG for sharing the photo. If you want
          to come back to the layers, the Levels adjustment and the smart filter later, also save
          the file with <strong>File → Save Project As…</strong>. The{" "}
          <Link href="/docs/retouching">Retouching</Link> docs cover the other brushes, and{" "}
          <Link href="/docs/smart-objects-and-smart-filters">Smart objects and smart filters</Link>{" "}
          explains how smart filters behave.
        </p>
        <h2>Questions people ask</h2>
        <h3>Does the Red Eye tool find eyes automatically?</h3>
        <p>
          No. You click or paint over each pupil yourself. The tool decides which pixels under the
          brush are red enough to change, but it doesn&apos;t look for faces or eyes.
        </p>
        <h3>Why didn&apos;t the Red Eye tool change my dog&apos;s eyes?</h3>
        <p>
          Animal eye shine is often green, yellow or white, and the tool only changes strongly red
          pixels. Darken the pupil with Burn, or paint it on a new layer with the Brush.
        </p>
        <h3>Can I use these tools on a smart object or a text layer?</h3>
        <p>
          The Red Eye tool and the Spot Healing Brush work on pixel layers only. Rasterize the layer
          first with <strong>Layer → Rasterize Layer</strong>, or do the retouching before you
          convert the photo to a smart object.
        </p>
        <h3>Is the photo uploaded anywhere?</h3>
        <p>
          No. The tools, Auto Color and the filters all run in your browser, and Picstea has no
          server that receives images.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and drop in a flash photo to try it.
        </p>
      </>
    ),
  },
  {
    slug: "filter-gallery-and-oil-paint-explained",
    title: "Filter Gallery and Oil Paint explained",
    description:
      "What Picstea's Filter Gallery, Oil Paint, Find Edges and Color Halftone filters do, what each setting changes, and how to keep the effect editable.",
    published: "2026-11-17",
    draft: false,
    body: () => (
      <>
        <p>
          To make a photo look painted or drawn in Picstea, open the <strong>Filter</strong> menu.{" "}
          <strong>Filter Gallery…</strong> at the top has eight artistic effects (Cutout, Dry Brush,
          Poster Edges, Watercolor, Ink Outlines, Glowing Edges, Film Grain and Sponge), and{" "}
          <strong>Filter → Stylize → Oil Paint…</strong> turns the picture into brush strokes with a
          little relief lighting. Two more filters help with drawn and printed looks:{" "}
          <strong>Find Edges</strong> for line work and <strong>Color Halftone</strong> for a
          comic-print dot pattern. Every filter runs in your browser, so the photo stays on your
          device and nothing is uploaded.
        </p>
        <p>
          The example below is a holiday photo of a small harbour: boats, coloured house fronts and
          a lot of sky. The goal is a painted version to print as a postcard, plus a pencil-style
          line drawing of the same scene.
        </p>
        <h2>Which layers can you filter?</h2>
        <p>
          Filters work on pixel layers and smart objects. On a text layer, a shape or an adjustment
          layer the filter items are greyed out, so select the photo layer in the Layers panel
          first. If something is selected, only the selection changes, and a feathered edge blends
          the filtered and unfiltered parts.
        </p>
        <p>
          On a pixel layer a filter changes the pixels for good (one undo step). If you want to
          change the effect later, read the section on smart filters before you start.
        </p>
        <h2>What do the Filter Gallery settings do?</h2>
        <p>
          Choose <strong>Filter → Filter Gallery…</strong>. The dialog has an{" "}
          <strong>Effect</strong> menu and three sliders that every effect shares:
        </p>
        <ul>
          <li>
            <strong>Brush size</strong>, 1 to 20 px (default 4): how large the strokes, blur or
            texture are.
          </li>
          <li>
            <strong>Detail</strong>, 0 to 10 (default 5): how much fine structure survives. In
            Cutout and Poster Edges it also sets how many flat colour steps you get.
          </li>
          <li>
            <strong>Intensity</strong>, 0 to 100% (default 50%): how strong the outlines, grain or
            texture are.
          </li>
        </ul>
        <p>
          The sliders don&apos;t all matter for every effect. Cutout and Dry Brush ignore Intensity
          and change with Brush size and Detail only. What each effect does:
        </p>
        <ul>
          <li>
            <strong>Cutout</strong> smooths the photo and cuts it into a few flat colours, like
            shapes cut from coloured paper.
          </li>
          <li>
            <strong>Dry Brush</strong> runs the oil paint routine and then reduces the colours, so
            areas become short, flat dabs.
          </li>
          <li>
            <strong>Poster Edges</strong> reduces the colours and draws dark lines along the edges,
            a poster or comic look.
          </li>
          <li>
            <strong>Watercolor</strong> softens the image into patches and darkens the edges between
            them.
          </li>
          <li>
            <strong>Ink Outlines</strong> keeps the photo&apos;s colours and traces its edges in
            dark ink.
          </li>
          <li>
            <strong>Glowing Edges</strong> turns edges into bright lines and adds a glow when Brush
            size is above 1.
          </li>
          <li>
            <strong>Film Grain</strong> adds grain. Detail lifts the brightest parts of the image.
          </li>
          <li>
            <strong>Sponge</strong> blurs a little and lays a mottled sponge texture over the
            picture.
          </li>
        </ul>
        <p>
          With <strong>Preview</strong> ticked, the canvas shows the result as you move a slider.
          Press <strong>OK</strong> to apply it or <strong>Cancel</strong> to put the layer back.
          For the harbour, Watercolor with Brush size 6 and Detail 4 turns the sky and water into
          soft washes, and the house fronts keep a dark outline.
        </p>
        <h2>How do Oil Paint&apos;s settings work?</h2>
        <p>
          <strong>Filter → Stylize → Oil Paint…</strong> looks at the pixels around each point,
          finds the most common brightness and paints the average colour of those pixels. Areas
          flatten into strokes. Its settings are:
        </p>
        <ul>
          <li>
            <strong>Stylization</strong>, 1 to 20 px (default 4): the radius it looks at. Bigger
            values give broader strokes and less detail.
          </li>
          <li>
            <strong>Cleanliness</strong>, 4 to 64 (default 20): how many brightness levels the
            filter sorts pixels into before it picks the most common one.
          </li>
          <li>
            <strong>Lighting</strong> (on by default): adds relief to the strokes, as if light fell
            across thick paint.
          </li>
          <li>
            <strong>Light angle</strong>, −180° to 180° (default −60°), and <strong>Shine</strong>,
            0 to 10 (default 1.3): where the light comes from and how strong the relief is.
          </li>
        </ul>
        <p>
          On a large photo, a Stylization of 4 can be hard to see at 100% zoom. For a postcard-size
          print of the harbour, 8 to 10 px gives visible strokes. Turn Shine down or untick Lighting
          if the relief looks like embossed plastic.
        </p>
        <h2>How do you turn a photo into a line drawing?</h2>
        <p>
          <strong>Filter → Stylize → Find Edges</strong> has no settings and runs as soon as you
          pick it. It draws the edges of the image as dark lines on white, in the colours of the
          edges. Two ways to use it:
        </p>
        <ol>
          <li>
            For outlines over the photo: duplicate the photo layer (Cmd/Ctrl+J), run Find Edges on
            the copy, then set the copy&apos;s <strong>Blend</strong> to <strong>Multiply</strong>{" "}
            in the Properties panel. White disappears and only the lines darken the photo
            underneath.
          </li>
          <li>
            For a pencil-style sketch: hide the original photo layer, then add{" "}
            <strong>Layer → New Adjustment Layer → Black &amp; White</strong> above the edges layer.
            The coloured lines turn grey, like graphite on paper.
          </li>
        </ol>
        <p>
          A busy photo gives busy lines. If the water&apos;s ripples turn into scribbles, run{" "}
          <strong>Filter → Blur → Gaussian Blur…</strong> with a small radius on the copy first,
          then Find Edges. Fine texture drops out and the boat outlines stay.
        </p>
        <h2>What does Color Halftone do?</h2>
        <p>
          <strong>Filter → Pixelate → Color Halftone…</strong> splits the image into cyan, magenta,
          yellow and black dots on rotated grids, the way printed comics and newspapers look up
          close. <strong>Max. radius</strong> (2 to 127 px, default 8) sets the largest dot. The
          four angle fields (defaults: cyan 108°, magenta 162°, yellow 90°, black 45°) turn each dot
          grid. For a pop-art version of the harbour, try a radius of 12 on a copy and lower that
          layer&apos;s opacity so some of the photo shows through.
        </p>
        <h2>How do you keep a filter editable?</h2>
        <p>
          Choose <strong>Layer → Smart Object → Convert to Smart Object</strong> before you filter.
          Every filter you then pick from the Filter menu becomes a smart filter. It shows up in the
          Properties panel under <strong>Smart filters</strong>, where you can hide it with its
          checkbox, click its name to change the settings, move it up or down, or delete it. Filters
          apply bottom to top in the order listed, so a Watercolor followed by Film Grain looks
          different from the reverse.
        </p>
        <p>
          This is also how you combine Filter Gallery effects. Each run of the gallery applies one
          effect, so add it twice as two smart filters, for example Watercolor and then Ink
          Outlines, and reorder them until you like the result.
        </p>
        <p>
          <strong>Filter → Last Filter</strong> (Cmd/Ctrl+Alt+F) repeats the last filter with the
          same settings. It works on pixel layers. The{" "}
          <Link href="/docs/smart-objects-and-smart-filters">Smart objects and smart filters</Link>{" "}
          docs explain the rest of the smart object workflow.
        </p>
        <h2>How does this compare with Photoshop?</h2>
        <p>
          Photoshop&apos;s Filter Gallery has six categories (Artistic, Brush Strokes, Distort,
          Sketch, Stylize and Texture) with many more effects and an applied filters list in the
          dialog for stacking them. Picstea&apos;s gallery has eight effects with the same three
          sliders, one effect per run; you stack them with smart filters as described above.
          Photoshop&apos;s Oil Paint, at <strong>Filter → Stylize → Oil Paint</strong> as in
          Picstea, has two brush settings that Picstea doesn&apos;t, Scale and Bristle Detail, and
          most of its sliders run from 0 to 10. Picstea runs in a browser tab with no install or
          account. The <Link href="/photoshop-alternative">Photoshop alternative</Link> page lists
          what else is and isn&apos;t there.
        </p>
        <h2>Saving the painted version</h2>
        <p>
          Choose <strong>File → Export As…</strong> and pick JPEG for printing or sharing. To come
          back to the smart filters later, also save the file with{" "}
          <strong>File → Save Project As…</strong>. The <Link href="/docs/filters">Filters</Link>{" "}
          docs list every filter in the menu, and the{" "}
          <Link href="/photo-filters">photo filters</Link> page sums up the quick looks.
        </p>
        <h2>Questions people ask</h2>
        <h3>Can I stack several Filter Gallery effects at once?</h3>
        <p>
          Not inside one dialog. Convert the layer to a smart object, then run the Filter Gallery
          once per effect. Each run becomes its own smart filter, and you can reorder or hide them.
        </p>
        <h3>Why is the Filter menu greyed out?</h3>
        <p>
          The active layer is text, a shape, an adjustment layer or locked. Select a pixel layer or
          a smart object, or rasterize the layer with <strong>Layer → Rasterize Layer</strong>.
        </p>
        <h3>Does Oil Paint look the same as in Photoshop?</h3>
        <p>
          No. Picstea&apos;s version has Stylization, Cleanliness, Lighting, Light angle and Shine.
          It doesn&apos;t have Scale or Bristle Detail, so you won&apos;t get bristle grooves in the
          strokes.
        </p>

        <p>
          <EditorLink>Open Picstea</EditorLink> and try the Filter Gallery on one of your own
          photos.
        </p>
      </>
    ),
  },
  {
    slug: "make-a-sticker-with-a-white-border",
    title: "Make a sticker with a white border",
    description:
      "Cut a subject out of a photo, give it a thick white sticker border, add a banner label and export a transparent PNG in Picstea, with menu paths for each step.",
    published: "2026-11-18",
    draft: false,
    body: () => (
      <>
        <p>
          To turn a photo into a sticker in Picstea, erase the background so only the subject is
          left, give the cut-out layer a <strong>Stroke</strong> layer style set to{" "}
          <strong>Outside</strong> in white, then choose <strong>Image → Trim…</strong> and export a
          PNG. The white edge follows the outline of the subject with rounded corners, like a
          die-cut printed sticker. The photo stays on your device the whole time; nothing is
          uploaded.
        </p>
        <p>
          The example here is a phone photo of a dog sitting on a lawn. The goal is a sticker for a
          chat app and a print file for a sheet of vinyl stickers: the dog with a thick white
          border, a small banner across the bottom that says &quot;GOOD BOY&quot;, and a thin grey
          cut line for the printer.
        </p>
        <h2>How do I cut the subject out of the photo?</h2>
        <p>
          Open <EditorLink>the Picstea editor</EditorLink> and drop the photo onto it, or choose{" "}
          <strong>File → Open Image…</strong>. Grass is a lot of similar greens, which suits the{" "}
          <strong>Magic Eraser</strong>.
        </p>
        <ol>
          <li>
            Press E for the eraser group, then Shift+E until the <strong>Magic Eraser</strong> is
            active. You can also right-click or hold the eraser icon and pick it from the flyout.
          </li>
          <li>
            In the options bar, set <strong>Tolerance</strong> (0 to 255). Start around 40 and raise
            it if clicks leave patches of grass. Leave <strong>Contiguous</strong> ticked so a click
            only removes connected pixels and doesn&apos;t eat into a green collar.
          </li>
          <li>Click the grass. Each click is one undo step, so Cmd/Ctrl+Z takes back a bad one.</li>
          <li>
            For the edge of the fur, switch to the <strong>Background Eraser</strong> (also in the
            eraser group). It erases colours like the one under the first dab of each stroke, so
            start the stroke on the grass and paint along the edge. Its <strong>Tolerance</strong>{" "}
            works the same way.
          </li>
        </ol>
        <p>
          Both tools work on pixel layers. If the background is a busy room, not a lawn, the{" "}
          <Link href="/make-background-transparent">make a background transparent</Link> guide walks
          through the selection tools instead. Picstea has no automatic AI background remover, so
          the cut-out is done by hand.
        </p>
        <h2>Why add canvas before the border?</h2>
        <p>
          The border grows outward from the subject. If the dog&apos;s ears touch the top of the
          photo, the border there would fall off the canvas. Choose{" "}
          <strong>Image → Canvas Size…</strong>, tick{" "}
          <strong>Relative (add to the current size)</strong>, and type the same amount into{" "}
          <strong>Width (px)</strong> and <strong>Height (px)</strong>, for example 200 each, with
          the centre anchor. The layer isn&apos;t scaled; the new area around it is transparent.
        </p>
        <h2>How do I add the white sticker border?</h2>
        <ol>
          <li>
            Double-click the dog layer in the Layers panel, or choose{" "}
            <strong>Layer → Layer Style → Blending Options…</strong>.
          </li>
          <li>
            Turn on <strong>Stroke</strong> in the list on the left.
          </li>
          <li>
            Set <strong>Position</strong> to <strong>Outside</strong>, <strong>Fill Type</strong> to{" "}
            <strong>Color</strong>, and pick white. The default colour is black and the default size
            is 3 px.
          </li>
          <li>
            Raise <strong>Size</strong>. It goes up to 250 px. On a 3,000 px wide photo, 40 to 60 px
            reads as a proper sticker edge.
          </li>
        </ol>
        <p>
          Picstea builds the outside stroke by drawing the layer&apos;s silhouette many times at
          points on circles around each pixel, so sharp tips like ear points get a rounded white
          edge. The style stays live, so if you erase more stray grass later the border follows. If
          you want a second outline, such as a thin black line outside the white one, press the{" "}
          <strong>+</strong> next to Stroke to add another copy (up to 10).
        </p>
        <p>
          A soft shadow under the sticker helps it stand out on a white chat background. Turn on{" "}
          <strong>Drop Shadow</strong> in the same dialog and lower its <strong>Distance</strong>{" "}
          and <strong>Size</strong> to a few pixels.
        </p>
        <h2>How do I reuse the border on the next sticker?</h2>
        <p>
          Before you press <strong>OK</strong>, click <strong>New Style…</strong> at the bottom of
          the dialog, name it (for example &quot;Sticker 50 px&quot;) and click{" "}
          <strong>Save style</strong>. The next time you make a sticker, open the Layer Style dialog
          on the new cut-out, go to <strong>Styles</strong> and click the saved card. You can keep
          up to 200 saved styles. They are stored in this browser only, so they won&apos;t appear on
          another computer or after you clear site data.
        </p>
        <h2>How do I add a banner label?</h2>
        <ol>
          <li>
            Press U for the shape tools and pick <strong>Custom Shape</strong> in the options bar
            (or Shift+U until it is active).
          </li>
          <li>
            In the <strong>Shape</strong> menu, choose <strong>Banner</strong>. The list has 17
            built-in shapes, including Speech bubble, Heart, Star, Tag and Location pin.
          </li>
          <li>
            Set the <strong>Fill</strong> colour, untick <strong>Stroke</strong> if you don&apos;t
            want an outline, and drag across the bottom of the dog. Hold Alt to draw from the
            centre.
          </li>
          <li>
            Press T for the Text tool, click on the banner and type &quot;GOOD BOY&quot;. Pick a
            bold font in the options bar and centre it on the banner with the Move tool.
          </li>
        </ol>
        <p>
          The banner is an editable path shape layer, so the Direct Selection tool can reshape its
          anchors later. To make the white border run around the banner as well, select the dog,
          banner and text layers, choose <strong>Layer → Group</strong>, and put the Stroke style on
          the group instead of the dog layer.
        </p>
        <h2>How do I make a cut line for printing?</h2>
        <p>
          Many sticker printers ask for a thin line where the blade should cut. This step uses{" "}
          <strong>Edit → Stroke…</strong>, which paints a band of colour along the edge of a
          selection on a pixel layer.
        </p>
        <ol>
          <li>
            Choose <strong>Image → Duplicate</strong> to work on a copy of the document. If you
            added a drop shadow, turn it off in the copy so the line doesn&apos;t follow the shadow.
          </li>
          <li>
            Choose <strong>Layer → Flatten Image</strong>. The white border is now part of one pixel
            layer.
          </li>
          <li>
            Choose <strong>Select → Select Pixels</strong>, or Cmd/Ctrl-click the layer&apos;s
            thumbnail. This selects everything that isn&apos;t transparent, border included. On a
            layer that still has its style, Select Pixels ignores the effects, which is why the
            flatten comes first.
          </li>
          <li>
            Choose <strong>Layer → New → New Layer</strong> (Cmd/Ctrl+Shift+N).
          </li>
          <li>
            Choose <strong>Edit → Stroke…</strong>, set <strong>Width (px)</strong> to 2,{" "}
            <strong>Location</strong> to <strong>Inside</strong>, and pick a grey. Click{" "}
            <strong>OK</strong>, then deselect with Cmd/Ctrl+D.
          </li>
        </ol>
        <p>
          Edit → Stroke takes widths from 1 to 250 px. It grows and shrinks the selection with a
          square radius, so at a wide setting the outline keeps square corners at sharp tips. That
          is why the thick white border uses the Stroke layer style and Edit → Stroke only draws
          this thin line. Export the print file from this copy and the chat version from the
          original.
        </p>
        <h2>How do I export the sticker?</h2>
        <p>
          Choose <strong>Image → Trim…</strong> with <strong>Transparent pixels</strong> selected.
          Trim reads the finished image, border and shadow included, so it crops to the edge of the
          sticker without cutting into the stroke. Then choose <strong>File → Export As…</strong>{" "}
          (Cmd/Ctrl+Shift+E) and pick <strong>PNG</strong>, which keeps the transparency. JPEG would
          fill the transparent area with white. Save the layered version with{" "}
          <strong>File → Save Project As…</strong> so you can change the banner text later.
        </p>
        <h2>How does this compare with Canva?</h2>
        <p>
          Canva&apos;s photo borders page describes the same look with <strong>Edit Image</strong> →{" "}
          <strong>Shadows</strong> → <strong>Glow</strong>, with Blur set to 0 and Transparency to
          100 for a solid edge. You upload the photo to Canva first. Canva lists its Background
          Remover and downloading designs with a transparent background as Canva Pro features. In
          Picstea the cut-out is manual, with no one-click remover, and the transparent PNG export
          is free. The <Link href="/canva-alternative">Canva alternative</Link> page compares the
          two in more detail, and the{" "}
          <Link href="/docs/layers-groups-and-masks">Layers, groups and masks</Link> docs cover
          layer styles.
        </p>
        <h2>Questions people ask</h2>
        <h3>Why does my border get cut off at one side?</h3>
        <p>
          The subject touches the edge of the canvas. Add room with Image → Canvas Size… and the
          Relative option before you add the stroke.
        </p>
        <h3>Can I make the border a gradient?</h3>
        <p>
          Yes. In the Stroke settings, set Fill Type to Gradient and edit the stops. Style, angle
          and scale options are there too.
        </p>
        <h3>Will the sticker border survive in a PSD?</h3>
        <p>
          Picstea writes layer styles to PSD as editable Photoshop data. Pattern styles and smart
          filters are the exceptions and get rasterised, with a notice.
        </p>
        <h3>Is the photo uploaded anywhere?</h3>
        <p>
          No. The erasers, layer styles and exports run in your browser, and Picstea has no server
          that receives images.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and drop in a photo to make your first sticker.
        </p>
      </>
    ),
  },
  {
    slug: "export-a-logo-as-svg-picstea-vs-canva",
    title: "Export a logo as SVG: Picstea vs Canva",
    description:
      "Build a simple logo from shapes and text and export it as an SVG in Picstea for free, what stays vector, and how this compares with SVG downloads in Canva.",
    published: "2026-11-19",
    draft: false,
    body: () => (
      <>
        <p>
          To get a logo out of Picstea as an SVG, build it from shape layers and text layers, then
          choose <strong>File → Export As…</strong>, pick <strong>SVG</strong> and press{" "}
          <strong>Export</strong>. Shapes and text are written as real SVG elements, so the file
          stays sharp at any size and opens as editable vectors in tools like Inkscape or
          Illustrator. Picstea doesn&apos;t charge for it, while Canva keeps SVG downloads for its
          paid plans. The file is built in your browser, and the logo is never uploaded.
        </p>
        <p>
          The example below is a badge logo for a small coffee cart called &quot;Night Owl
          Coffee&quot;: a dark circle, a star, the name in two lines of text. It needs to go on a
          website header (SVG), a sticker sheet and a social profile picture (PNG).
        </p>
        <h2>How do I set up a canvas for a logo?</h2>
        <p>
          Open <EditorLink>the Picstea editor</EditorLink> and choose <strong>File → New…</strong>{" "}
          (Cmd/Ctrl+Alt+N). The dialog has a preset list grouped by category; the{" "}
          <strong>Icons</strong> category goes from Icon 16 up to Icon 4096 in square pixel sizes.
          Pick <strong>Icon 1024</strong>. An SVG scales anyway, but this size becomes the
          file&apos;s <code>viewBox</code> and the size of any PNG you export later.
        </p>
        <p>
          Set <strong>Background</strong> to <strong>Transparent</strong>. With{" "}
          <strong>White</strong>, <strong>Black</strong> or a custom <strong>Colour…</strong>,
          Picstea adds a locked fill layer called Background, which exports as a full-size{" "}
          <code>&lt;rect&gt;</code>. A logo usually has to sit on whatever colour the website uses,
          so it&apos;s easier without one.
        </p>
        <h2>Which shapes stay vector in the SVG?</h2>
        <p>
          Press U for the shape tool. The options bar has five kinds: <strong>Rectangle</strong>,{" "}
          <strong>Ellipse</strong>, <strong>Polygon</strong>, <strong>Line</strong> and{" "}
          <strong>Custom Shape</strong>. Every one of them is a shape layer, and every shape layer
          is exported as an SVG element:
        </p>
        <ul>
          <li>
            Rectangles become <code>&lt;rect&gt;</code>, with rounded corners kept from the{" "}
            <strong>Radius</strong> option.
          </li>
          <li>
            Ellipses become <code>&lt;ellipse&gt;</code> and lines become <code>&lt;line&gt;</code>.
          </li>
          <li>
            Polygons, stars, custom shapes and anything drawn with the Pen tool in Shape mode become
            a <code>&lt;path&gt;</code>.
          </li>
        </ul>
        <p>
          For the badge, choose <strong>Ellipse</strong>, set <strong>Fill</strong> to a dark navy
          and turn off <strong>Stroke</strong>, then Shift-drag a circle that fills most of the
          canvas. For the star, switch to <strong>Polygon</strong>, set <strong>Sides</strong> to 5
          and <strong>Star</strong> to about 50% (the indent goes from 0 to 95%), and draw it in a
          warm yellow above where the text will go. If you want something ready-made, the{" "}
          <strong>Custom Shape</strong> list has 17 built-ins, including a star, heart, banner,
          speech bubble, pin and lightning bolt. The{" "}
          <Link href="/blog/how-to-use-the-pen-tool">Pen tool post</Link> covers drawing your own
          outline when none of those fit.
        </p>
        <p>
          To centre a piece, select that one layer and choose{" "}
          <strong>Layer → Align → Align Horizontal Centers</strong>; a single layer aligns to the
          canvas. With several layers selected, the same command lines them up with each other.
          Position, rotation and scale are written as a <code>transform</code> on each element, so
          nothing is resampled.
        </p>
        <h2>How does text come out in an SVG?</h2>
        <p>
          Press T, click on the canvas and type &quot;NIGHT OWL&quot;, then add a second text layer
          for &quot;COFFEE&quot;. Picstea writes each line of text as a <code>&lt;text&gt;</code>{" "}
          element and each styled run as a <code>&lt;tspan&gt;</code>, with the font family, size,
          weight, italic, letter spacing and colour. Paragraph text boxes are clipped to their box
          if the text overflows. The words stay selectable and editable in the SVG.
        </p>
        <p>
          Fonts need some thought, because the SVG names the font without including the font file.
          On a computer that has the font, or a web page that loads it, the logo looks right;
          anywhere else the text falls back to another typeface. This matters most if you used a
          font you uploaded or one from your own computer (see{" "}
          <Link href="/blog/paragraph-text-and-custom-fonts">paragraph text and custom fonts</Link>
          ). Picstea can&apos;t convert text to outlines yet. If the exact letter shapes must
          survive everywhere, choose <strong>Layer → Rasterize Layer</strong> on the text before
          exporting; the text then goes into the SVG as an embedded PNG of that layer, which looks
          right everywhere but no longer scales without losing sharpness.
        </p>
        <h2>What turns into an image inside the SVG?</h2>
        <p>
          SVG export is per layer. A shape, text or fill layer is written as a vector element only
          when it has none of the things plain SVG can&apos;t reproduce the same way. These make a
          layer go in as an embedded PNG of just that layer:
        </p>
        <ul>
          <li>an enabled layer mask or vector mask,</li>
          <li>any active layer style (drop shadow, stroke, glow, overlay and so on),</li>
          <li>a Fill opacity below 100%,</li>
          <li>being a pixel layer or a smart object in the first place.</li>
        </ul>
        <p>
          Groups become <code>&lt;g&gt;</code> elements when they have no mask or style, and layer
          opacity, hidden layers and blend modes carry over as SVG attributes. Two things flatten
          the whole file into a single image: a visible adjustment layer, or a visible clipping
          mask, since both depend on the layers underneath. Picstea tells you when that happens with
          the note &quot;Adjustment layers can&apos;t be expressed in SVG, so the image was
          flattened.&quot;
        </p>
        <p>
          So if the badge&apos;s star gets a soft drop shadow, the star goes into the SVG as an
          image. Leave effects off the SVG version and the whole logo stays vector.
        </p>
        <h2>How do I export the SVG and a PNG?</h2>
        <ol>
          <li>
            Choose <strong>File → Export As…</strong> (Cmd/Ctrl+Shift+E).
          </li>
          <li>
            Under <strong>Format</strong>, pick <strong>SVG</strong>. The dialog shows the file name
            and size, and the note &quot;Shapes and text stay vectors; other layers are embedded as
            images.&quot;
          </li>
          <li>
            Press <strong>Export</strong>. Browsers with the File System Access API show a save
            dialog; others download the file.
          </li>
          <li>
            Open <strong>File → Export As…</strong> again and pick <strong>PNG</strong> for the
            sticker sheet and the profile picture. PNG keeps the transparent background.
          </li>
        </ol>
        <p>
          Each element in the SVG carries its layer name in a <code>data-name</code> attribute, and
          the document name goes into the <code>&lt;title&gt;</code>, which helps when you open the
          file in a code editor. Keep a <strong>File → Save Project As…</strong> copy too; the{" "}
          <code>.picstea</code> file keeps every layer editable for the next version of the logo.
          The <Link href="/docs/file-formats">file formats docs</Link> list what every export format
          keeps.
        </p>
        <h2>How does this compare with Canva?</h2>
        <p>
          Canva&apos;s help centre lists SVG as a download type that supports transparency and keeps
          quality at any size, and you reach it through <strong>Share → Download</strong> and the
          file type list. It also says that transparent PNG and SVG downloads are available on Canva
          Pro, Canva for Teams, Canva for Education and Canva for Nonprofits. On the free plan you
          can still download JPG and PNG, without the transparent background.
        </p>
        <p>
          If you want to start from a template or work on a design with a team, Canva is the better
          fit. In Picstea you build the logo from shapes and text yourself, the SVG and transparent
          PNG exports are free without an account, and you can tell from the layers which parts will
          stay vector. The <Link href="/canva-alternative">Picstea vs Canva page</Link> compares the
          two more broadly.
        </p>
        <h2>Questions people ask</h2>
        <h3>Can Picstea turn a PNG logo into a vector SVG?</h3>
        <p>
          Not automatically. Exporting an opened PNG as SVG gives you an SVG with the PNG embedded
          inside it, no sharper than the original. For a flat one-colour logo there is a manual
          route: select it with the Magic Wand, choose{" "}
          <strong>Select → Make Work Path from Selection…</strong>, then press{" "}
          <strong>Shape</strong> in the Pen tool&apos;s options bar to turn the path into a shape
          layer. Otherwise, redraw the logo with shapes, the Pen tool and text.
        </p>
        <h3>Can I open an SVG in Picstea and edit the shapes?</h3>
        <p>
          Not as shapes. SVG files open as pixels, drawn safely through the browser without running
          any scripts in the file. Edit the original Picstea project and export again instead.
        </p>
        <h3>Will the SVG look the same on every website?</h3>
        <p>
          Shapes will. Text depends on the font being available where the SVG is shown. Rasterize
          the text layers first if the letters must match everywhere.
        </p>
        <h3>Is the SVG export free?</h3>
        <p>Yes. Every export format in Picstea is free and needs no account.</p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and draw your logo with the shape tool.
        </p>
      </>
    ),
  },
  {
    slug: "turn-a-photo-into-a-stencil-with-threshold",
    title: "Turn a photo into a stencil with Threshold",
    description:
      "Make a black-and-white stencil from a photo with Threshold and Posterize adjustment layers, select it with Color Range and trace it into an SVG in Picstea.",
    published: "2026-11-20",
    draft: false,
    body: () => (
      <>
        <p>
          To turn a photo into a stencil in Picstea, add a <strong>Threshold</strong> adjustment
          layer from <strong>Layer → New Adjustment Layer → Threshold…</strong> and move its{" "}
          <strong>Level</strong> slider until the subject reads as clean black shapes on white.
          Export that as a PNG if you only need to print it. If you need a vector file for a cutting
          machine, select the black with <strong>Select → Color Range…</strong>, trace the selection
          with <strong>Select → Make Work Path from Selection…</strong>, turn the path into a shape
          layer and export an SVG. Everything runs in your browser, and the photo is never uploaded.
        </p>
        <p>
          The example here is a side-on photo of a dog that should end up spray-painted on a tote
          bag. The stencil gets cut from a sheet of vinyl, so the cutter needs an SVG with one solid
          shape. Later in the post the same photo becomes a three-tone poster with Posterize.
        </p>
        <h2>How does Threshold turn a photo into black and white?</h2>
        <p>
          Open the photo in <EditorLink>the Picstea editor</EditorLink>. Threshold works out the
          brightness (luminance) of every pixel and makes it pure white if it&apos;s at or above the{" "}
          <strong>Level</strong> value, and pure black if it&apos;s below. There are no greys left
          afterwards, which is what a one-layer stencil needs. Level runs from 0 to 255 and starts
          at 128.
        </p>
        <p>
          Choose <strong>Layer → New Adjustment Layer → Threshold…</strong>. The same list sits
          under <strong>Image → Adjustments</strong>, and both add an adjustment layer above the
          active layer, so the photo&apos;s pixels stay as they are. Select the Threshold layer and
          drag <strong>Level</strong> in the Properties panel while you watch the canvas:
        </p>
        <ul>
          <li>
            Lower values make more of the image white, so thin details in bright areas vanish.
          </li>
          <li>
            Higher values turn more of it black, which fills in shadows and can join the subject to
            the background.
          </li>
        </ul>
        <p>
          You don&apos;t need a Black &amp; White layer underneath, since Threshold measures
          brightness itself. Toggle the Threshold layer&apos;s eye icon to compare with the photo.
        </p>
        <h2>How do I get rid of specks and noise first?</h2>
        <p>
          Grain, fur and small highlights turn into hundreds of tiny dots at the threshold, and a
          cutter will try to cut every one of them. Smooth the photo before the threshold step:
          select the photo layer (not the adjustment layer) and run{" "}
          <strong>Filter → Noise → Median</strong>. Its <strong>Radius</strong> goes from 1 to 100
          px; a radius of a few pixels removes most specks.{" "}
          <strong>Filter → Blur → Gaussian Blur</strong> works too and gives softer, rounder shapes.
        </p>
        <p>
          Filters change pixels directly on a pixel layer. To keep the original, choose{" "}
          <strong>Layer → Smart Object → Convert to Smart Object</strong> first; the filter then
          becomes a smart filter you can edit or hide later. The{" "}
          <Link href="/docs/filters">filters docs</Link> cover both cases.
        </p>
        <h2>How do I select only the black parts?</h2>
        <p>
          Choose <strong>Select → Color Range…</strong>. The dialog has a <strong>Colour</strong>{" "}
          field that starts at your foreground colour, which is black unless you changed it (press D
          to reset the colours). It also has a <strong>Fuzziness</strong> slider from 0 to 255
          (default 40) and a <strong>Sample all layers</strong> checkbox that is on by default.
          Leave it on. Color Range then reads the image as you see it, with the Threshold layer
          applied, so black means the stencil.
        </p>
        <p>
          The canvas previews the selection while you move the slider, and the dialog reports the
          size of the selected area or &quot;Nothing matches&quot;. Since the picture now has only
          two colours, the default Fuzziness picks up the black cleanly. Press <strong>OK</strong>.
        </p>
        <p>
          If you want the white parts instead, for example to cut the inverse stencil, choose{" "}
          <strong>Select → Inverse</strong> (Cmd/Ctrl+Shift+I). The{" "}
          <Link href="/docs/selections">selections docs</Link> list the other ways to change a
          selection.
        </p>
        <h2>How do I turn the selection into a vector shape?</h2>
        <ol>
          <li>
            Choose <strong>Select → Make Work Path from Selection…</strong>. Enter a{" "}
            <strong>Tolerance (px)</strong> between 0.5 and 10; it starts at 1. Lower numbers follow
            the pixel edges more closely, higher numbers give smoother outlines with fewer anchor
            points. Press <strong>Make Work Path</strong>.
          </li>
          <li>
            Press U to pick the shape tool and set its <strong>Fill</strong> colour in the options
            bar. The new shape takes the shape tool&apos;s fill and stroke settings; black is the
            obvious choice for a stencil.
          </li>
          <li>
            Press P for the Pen tool. Its options bar has a work path group with{" "}
            <strong>Selection</strong>, <strong>Mask</strong>, <strong>Shape</strong> and{" "}
            <strong>Delete Path</strong>. Press <strong>Shape</strong>. Picstea adds a shape layer
            built from the traced path.
          </li>
        </ol>
        <p>
          The trace closes every outline and keeps holes, so the white of the dog&apos;s eye comes
          out as a hole in the black shape. A path can have at most 64 separate outlines (holes
          included) and 4,096 anchors. Past that, Picstea says &quot;The selection is too detailed
          for a path. Try a larger tolerance.&quot; A larger tolerance cuts anchors; for too many
          outlines, smooth the photo more so the specks disappear.
        </p>
        <p>
          Fix individual points with the Direct Selection tool if you need to. The{" "}
          <Link href="/docs/paths-and-the-pen-tool">paths and Pen tool docs</Link> explain anchors,
          handles and the one work path each document keeps.
        </p>
        <h2>How do I export the stencil as an SVG?</h2>
        <p>
          Picstea&apos;s SVG export writes shape layers as <code>&lt;path&gt;</code> elements, but a
          visible adjustment layer makes it flatten the whole file into one image. Hidden layers are
          still written into the file, just set to not display, so a hidden photo would make the SVG
          large. Make a copy for the cutter instead:
        </p>
        <ol>
          <li>
            Choose <strong>Image → Duplicate</strong>. A copy opens in a new tab, with
            &quot;copy&quot; added to its name.
          </li>
          <li>
            In the copy, delete the Threshold layer and the photo, leaving only the shape layer.
          </li>
          <li>
            Choose <strong>File → Export As…</strong> (Cmd/Ctrl+Shift+E), pick <strong>SVG</strong>{" "}
            and press <strong>Export</strong>.
          </li>
        </ol>
        <p>
          The original document keeps the photo and both layers, so you can change the Level and
          trace again. For a printed stencil you can skip the tracing and export the thresholded
          image as a PNG. The <Link href="/docs/file-formats">file formats docs</Link> list what
          each format keeps.
        </p>
        <h2>Can I make a stencil with more than two tones?</h2>
        <p>
          Yes, with Posterize. Spray stencils and screen prints often use two or three layers, a
          dark one and a mid-grey one, cut separately. In the original document, hide the Threshold
          layer, then add <strong>Layer → New Adjustment Layer → Black &amp; White…</strong> and
          above it <strong>Layer → New Adjustment Layer → Posterize…</strong>. Posterize reduces
          each colour channel to a set number of evenly spaced tones; its <strong>Levels</strong>{" "}
          slider goes from 2 to 255 and starts at 4. The Black &amp; White layer underneath matters
          here, because Posterize on a colour photo gives you posterized colours, not greys.
        </p>
        <p>
          Set Levels to 3 and the photo is reduced to black, a mid grey (#808080) and white. Then
          repeat the selection steps once per tone: open <strong>Select → Color Range…</strong>, set{" "}
          <strong>Colour</strong> to <code>#000000</code> for the dark layer or <code>#808080</code>{" "}
          for the grey, lower <strong>Fuzziness</strong> to around 20 so the neighbouring tone
          isn&apos;t picked up, make a work path and press <strong>Shape</strong>. Each tone becomes
          its own shape layer, and you can give them different fills to check how the print will
          look.
        </p>
        <h2>How does this compare with Photoshop and Inkscape?</h2>
        <p>
          Photoshop has a Threshold adjustment, Color Range and a Make Work Path command whose
          tolerance also runs from 0.5 to 10 pixels. Inkscape, a free vector editor, traces an
          imported image directly with <strong>Path → Trace Bitmap</strong> (Shift+Alt+B); its
          Brightness cutoff mode does the threshold and the trace in one step. In Picstea you set
          the threshold on the photo first and trace afterwards. The{" "}
          <Link href="/photoshop-alternative">Picstea vs Photoshop page</Link> compares the two
          editors more broadly.
        </p>
        <h2>Questions people ask</h2>
        <h3>Does Threshold change my original photo?</h3>
        <p>
          No. Both menu paths add an adjustment layer. Hide or delete it and the photo is back as it
          was.
        </p>
        <h3>Why did my SVG come out as one big image?</h3>
        <p>
          A visible adjustment layer or clipping mask makes Picstea flatten the SVG. Picstea shows
          the note &quot;Adjustment layers can&apos;t be expressed in SVG, so the image was
          flattened.&quot; Delete those layers in a duplicate and export again.
        </p>
        <h3>Can Picstea trace a photo automatically?</h3>
        <p>
          Not in one click. The route is Threshold or Posterize, Color Range, Make Work Path from
          Selection and the Pen tool&apos;s <strong>Shape</strong> button, as above. It works best
          on simple, high-contrast shapes.
        </p>
        <h3>What tolerance should I use for a vinyl cutter?</h3>
        <p>
          Start at 2 or 3. The default of 1 follows pixel edges closely and gives many anchors.
          Check the outline at 100% zoom and trace again if the curves look jagged.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and add a Threshold layer to your photo.
        </p>
      </>
    ),
  },
  {
    slug: "distort-filters-polar-coordinates-twirl-and-more",
    title: "Distort filters: Polar Coordinates, Twirl and more",
    description:
      "Turn a panorama into a tiny planet with Polar Coordinates, and learn what Twirl, Spherize, Pinch, Wave, ZigZag and Picstea's other Distort filters do.",
    published: "2026-11-21",
    draft: false,
    body: () => (
      <>
        <p>
          The Distort filters in Picstea move pixels around without changing their colours. You find
          them under <strong>Filter → Distort</strong>: Displace, Kaleidoscope, Pinch, Polar
          Coordinates, Ripple, Shear, Spherize, Twirl, Wave, ZigZag and Dents. The most useful one
          for photos is <strong>Polar Coordinates</strong>, which bends a wide panorama into a round
          &quot;tiny planet&quot;. Twirl, Pinch and Spherize swirl, squeeze or bulge the middle of a
          layer, and Ripple, Wave and ZigZag add water-like waves. Each opens a dialog with a live
          preview, and the photo stays in your browser the whole time. Nothing is uploaded.
        </p>
        <p>
          The example here is a beach panorama, about three times wider than it is tall, with sand
          along the bottom and sky above. It ends up as a small round planet with the sand in the
          middle. The rest of the post covers the other filters in the submenu.
        </p>
        <h2>How do I make a tiny planet from a panorama?</h2>
        <p>
          A tiny planet is the panorama wrapped around a circle: the bottom edge of the photo
          becomes the centre and the top edge becomes the outside. Polar Coordinates does that
          wrapping, but it works on the layer&apos;s own pixel grid, so the layer has to be square
          first. Here are the steps in <EditorLink>the Picstea editor</EditorLink>:
        </p>
        <ol>
          <li>
            Open the panorama and choose <strong>Image → Image Size…</strong>. Untick{" "}
            <strong>Constrain proportions</strong> and set <strong>Width (px)</strong> and{" "}
            <strong>Height (px)</strong> to the same number, for example 2000 × 2000. The beach
            looks squashed now, which is what you want.
          </li>
          <li>
            Choose <strong>Image → Image Rotation → 180°</strong>, so the sand is at the top of the
            canvas.
          </li>
          <li>
            Image Size and Image Rotation only change how the layer is drawn, so bake the result
            into a new layer: <strong>Select → All</strong> (Cmd/Ctrl+A), then{" "}
            <strong>Edit → Copy Merged</strong> and <strong>Edit → Paste</strong> (Cmd/Ctrl+V). The
            pasted layer has square pixels.
          </li>
          <li>
            With the pasted layer active, choose{" "}
            <strong>Filter → Distort → Polar Coordinates…</strong>, leave <strong>Mode</strong> on{" "}
            <strong>Rectangular to polar</strong> and press <strong>OK</strong>.
          </li>
        </ol>
        <p>
          The top row of the layer (the sand, after the rotation) collapses into the centre, and
          each row below it becomes a slightly larger ring, out to a circle that touches the edges
          of the square. The left and right ends of the panorama meet at the 12 o&apos;clock
          position. If the two ends of your photo don&apos;t match, you&apos;ll see a seam there.
          Paint over it on a new layer with the <strong>Clone Stamp</strong> (S) and{" "}
          <strong>Sample: All layers</strong>, or with the <strong>Healing Brush</strong> (J) on the
          pasted layer. The <Link href="/docs/retouching">retouching docs</Link> cover both tools.
        </p>
        <p>
          The corners outside the circle get pixels wrapped around from the opposite edge of the
          photo. Paint them over with the sky colour, or select the circle with the Elliptical
          Marquee and turn it into a layer mask. For a planet with the sky in the middle and the
          ground on the outside (sometimes called a &quot;tunnel&quot;), skip the 180° rotation.
        </p>
        <h2>Can Polar Coordinates go the other way?</h2>
        <p>
          Yes. Set <strong>Mode</strong> to <strong>Polar to rectangular</strong> and the filter
          unrolls a circle into a strip: the centre becomes the top row and the angle runs from left
          to right, starting at 12 o&apos;clock. It&apos;s a quick way to straighten out text set
          around a round badge so you can read or retype it.
        </p>
        <h2>What do Twirl, Pinch and Spherize do?</h2>
        <p>
          These three act on a circle or oval in the middle of the layer and leave pixels outside it
          where they were.
        </p>
        <ul>
          <li>
            <strong>Twirl</strong> rotates the middle by <strong>Angle</strong> (−999° to 999°,
            default 50°). The rotation is strongest at the centre and fades to nothing at the edge
            of the largest circle that fits in the layer.
          </li>
          <li>
            <strong>Pinch</strong> has one <strong>Amount</strong> slider from −100% to 100%
            (default 50%). Positive values squeeze the middle inward; negative values push it out.
          </li>
          <li>
            <strong>Spherize</strong> wraps the layer around a sphere with a positive{" "}
            <strong>Amount</strong> (default 100%) and around the inside of one with a negative
            amount. <strong>Mode</strong> can be <strong>Normal</strong>,{" "}
            <strong>Horizontal only</strong> or <strong>Vertical only</strong>, which bends it like
            a cylinder instead of a ball.
          </li>
        </ul>
        <p>
          All three centre on the layer, not on a selection. A selection only limits which pixels
          change. To bulge one part of a photo, such as a face for a fish-eye joke, select it with
          the Elliptical Marquee and choose <strong>Layer → New → Layer via Copy</strong>. The new
          layer is the size of the selection, so Spherize is centred on it.
        </p>
        <h2>Which filters make waves and ripples?</h2>
        <ul>
          <li>
            <strong>Ripple</strong> moves pixels sideways in small regular waves.{" "}
            <strong>Amount</strong> sets the strength (−999% to 999%) and <strong>Size</strong> the
            wavelength (2 to 200 px). It suits a reflection in water.
          </li>
          <li>
            <strong>Wave</strong> adds up several waves of random length.{" "}
            <strong>Generators</strong> (1 to 20) sets how many, <strong>Min wavelength</strong> and{" "}
            <strong>Max wavelength</strong> the range, <strong>Amplitude</strong> how far pixels
            move, and <strong>Type</strong> picks Sine, Triangle or Square. The random pattern
            changes each time you open the dialog.
          </li>
          <li>
            <strong>ZigZag</strong> sends rings out from the centre. <strong>Ridges</strong> sets
            how many, and <strong>Style</strong> is <strong>Around center</strong>,{" "}
            <strong>Out from center</strong> or <strong>Pond ripples</strong> (the default).
          </li>
          <li>
            <strong>Dents</strong> pushes pixels around random bumps of a set <strong>Size</strong>{" "}
            and <strong>Strength</strong>, like hammered glass.
          </li>
        </ul>
        <h2>What about Shear, Displace and Kaleidoscope?</h2>
        <p>
          <strong>Shear</strong> bends the whole layer sideways along a smooth curve: the middle row
          moves furthest and the top and bottom rows stay put. <strong>Amount</strong> runs from
          −100% to 100% of half the layer&apos;s width.
        </p>
        <p>
          <strong>Displace</strong> moves each pixel by the value of a map, up to the{" "}
          <strong>Horizontal scale</strong> and <strong>Vertical scale</strong> you set. Picstea
          never asks you for a map file. The <strong>Displacement map</strong> is the layer&apos;s
          own brightness, generated clouds or generated waves, and <strong>Map size</strong>{" "}
          controls how coarse it is.
        </p>
        <p>
          <strong>Kaleidoscope</strong> mirrors a wedge of the image around a centre point.{" "}
          <strong>Segments</strong> (2 to 32) sets how many wedges, <strong>Angle</strong> turns
          them, and <strong>Center X</strong> and <strong>Center Y</strong> move the centre. A photo
          of flowers or leaves turns into a mandala-like pattern.
        </p>
        <p>
          Displace, Shear and Wave also have an <strong>Undefined areas</strong> option for pixels
          that would come from outside the layer: <strong>Wrap around</strong>,{" "}
          <strong>Repeat edge pixels</strong> or <strong>Transparent</strong>. Wrap around is the
          one to use on a tile that has to repeat without seams.
        </p>
        <h2>Can I change a distortion later?</h2>
        <p>
          On a pixel layer, a filter changes the pixels and is one undo step. To keep it editable,
          choose <strong>Layer → Smart Object → Convert to Smart Object</strong> first. Any filter
          you then pick from the Filter menu is added as a smart filter, which you can edit, hide,
          reorder or delete later in the Properties panel. A smart filter also keeps its random
          pattern, so Wave and Dents look the same every time the layer is drawn. The{" "}
          <Link href="/docs/smart-objects-and-smart-filters">smart objects docs</Link> explain how
          that works.
        </p>
        <p>
          Liquify, at the top of the Filter menu, works with a brush on pixel layers only and
          can&apos;t be a smart filter. The <Link href="/liquify">Liquify guide</Link> covers it.
        </p>
        <h2>How does this compare with Photoshop and GIMP?</h2>
        <p>
          Picstea&apos;s Filter menu follows Photoshop&apos;s, so most Photoshop tutorials for these
          filters carry over. Adobe&apos;s Photoshop Elements help lists the same core set
          (Displace, Pinch, Polar Coordinates, Ripple, Shear, Spherize, Twirl, Wave and ZigZag), and
          there Displace uses a separate image as the displacement map, while Picstea builds the map
          from the layer, clouds or waves. GIMP keeps its versions under{" "}
          <strong>Filters → Distorts</strong>, with Twirl and Pinch combined as{" "}
          <strong>Whirl and Pinch</strong>, and its <strong>Polar Coordinates</strong> uses a{" "}
          <strong>To polar</strong> checkbox instead of a Mode menu. GIMP also has Kaleidoscope,
          Ripple, Waves and Spherize. The <Link href="/gimp-alternative">Picstea vs GIMP</Link> and{" "}
          <Link href="/photoshop-alternative">Picstea vs Photoshop</Link> pages compare the editors
          more broadly.
        </p>
        <h2>Questions people ask</h2>
        <h3>Why is my tiny planet an oval?</h3>
        <p>
          The layer wasn&apos;t square when you ran the filter. Image Size only changes how the
          layer is drawn, so make the canvas square, Copy Merged, Paste, and run Polar Coordinates
          on the pasted layer.
        </p>
        <h3>Can I distort text or a shape?</h3>
        <p>
          Not directly. Filters run on pixel layers and smart objects. Convert the text or shape to
          a smart object first and the filter becomes a smart filter, or rasterize it with{" "}
          <strong>Layer → Rasterize Layer</strong>.
        </p>
        <h3>How do I repeat a distortion on another layer?</h3>
        <p>
          Select the other layer and choose <strong>Filter → Last Filter</strong>{" "}
          (Cmd/Ctrl+Option/Alt+F). It runs the previous filter with the same settings.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and try Polar Coordinates on a panorama.
        </p>
      </>
    ),
  },
  {
    slug: "color-a-line-drawing-with-the-paint-bucket",
    title: "Colour a line drawing with the Paint Bucket",
    description:
      "Colour a scanned sketch in your browser with flat Paint Bucket fills, a Swatches palette and a Multiply layer, then fix the gaps and light edges by line.",
    published: "2026-11-22",
    draft: false,
    body: () => (
      <>
        <p>
          To colour a line drawing in Picstea, open the scan, add a new layer with{" "}
          <strong>Layer → New → New Layer</strong> and set its <strong>Blend</strong> to{" "}
          <strong>Multiply</strong> in the Properties panel. Then pick the{" "}
          <strong>Paint Bucket</strong> (Shift+G), tick <strong>Sample all layers</strong> in the
          options bar and click inside each shape. The fill stops at the lines but lands on the new
          layer, so the sketch stays untouched. Pick colours from the <strong>Swatches</strong>{" "}
          panel and export a PNG when you&apos;re done. The drawing stays on your device the whole
          time; nothing is uploaded.
        </p>
        <p>
          The example in this post is a pencil-and-ink sketch of a fox, scanned on a home printer.
          It should end up as a flat-coloured sticker with orange fur, a white chest and a green
          background, using the same four colours every time the fox is redrawn.
        </p>
        <h2>How do I prepare the scan?</h2>
        <p>
          Open the scan in <EditorLink>the Picstea editor</EditorLink> with{" "}
          <strong>File → Open Image…</strong> or by dropping it on the window. It opens as one
          unlocked pixel layer named after the file. Scanned paper is rarely pure white and pencil
          lines are rarely pure black. A grey paper texture can stop a fill halfway across a shape.
          A Levels adjustment layer that pulls the white point in and the black point up cleans most
          scans; the <Link href="/blog/levels-and-curves-explained">Levels and Curves post</Link>{" "}
          explains the sliders. If you want hard black lines with no grey at all, a Threshold layer
          does that, as shown in{" "}
          <Link href="/blog/turn-a-photo-into-a-stencil-with-threshold">the stencil post</Link>.
        </p>
        <p>
          Next, look for gaps. The Paint Bucket floods every touching pixel of a similar colour, so
          a one-pixel break in an outline lets the colour run out of the fox and into the
          background. Zoom in, select the drawing layer, choose the <strong>Pencil</strong> (N) and
          close the breaks with black. Its hard edges suit line repairs.
        </p>
        <h2>Why put the colour on its own Multiply layer?</h2>
        <p>
          Select the drawing layer and press Cmd/Ctrl+Shift+N. The new empty layer goes above the
          active one. Rename it &quot;Colour&quot; by double-clicking its name, then set{" "}
          <strong>Blend</strong> to <strong>Multiply</strong> in the Properties panel.
        </p>
        <p>
          Multiply darkens what is underneath and never lightens it, so black lines stay black where
          colour covers them and the pencil shading in the scan shows through the flat colours. You
          can also repaint, erase or delete the colour layer without touching the drawing, or hide
          it with its eye icon to compare. The{" "}
          <Link href="/docs/layers-groups-and-masks">layers docs</Link> list the other blend modes.
        </p>
        <h2>How do I set up a colour palette in Swatches?</h2>
        <p>
          Choose <strong>Window → Swatches</strong>. The panel shares a tab strip with History and
          Actions and starts with a default palette of 30 colours. Click a swatch to make it the
          foreground colour, or Alt-click it to make it the background colour.
        </p>
        <p>
          To add the fox&apos;s own colours, click the foreground colour square at the bottom of the
          toolbar. The colour picker has a hue slider, a colour field and exact <strong>Hex</strong>
          , RGB and HSB values. Type the orange&apos;s hex code, click OK and press{" "}
          <strong>Add Foreground</strong> in the Swatches panel. Do the same for the white, green
          and a dark brown for the nose. To remove a swatch, focus it and press Delete;{" "}
          <strong>Reset</strong> brings back the default palette.
        </p>
        <p>
          Swatches are saved in this browser and are not part of the document, so the palette is
          there the next time you colour a fox, in any file. The list holds up to 300 swatches.
        </p>
        <h2>How do I fill each area with the Paint Bucket?</h2>
        <p>
          The Paint Bucket shares a toolbar slot with the Gradient tool. Press G for the Gradient
          and Shift+G to switch to the bucket, or right-click the slot to pick it from the flyout.
          With the Colour layer active, the options bar shows three settings:
        </p>
        <ul>
          <li>
            <strong>Tolerance</strong> (0 to 255, default 32): how far a pixel&apos;s colour can be
            from the one you clicked, measured as the largest difference in any of red, green or
            blue. Higher values fill further into grey edges.
          </li>
          <li>
            <strong>Contiguous</strong> (on by default): fill only pixels connected to the click.
            Turn it off to fill every matching pixel in the image.
          </li>
          <li>
            <strong>Sample all layers</strong> (off by default): read the visible image instead of
            the active layer. Turn this on here. The Colour layer is empty, so without it the bucket
            sees one big transparent area and fills the whole layer.
          </li>
        </ul>
        <p>
          Click the orange swatch, then click inside the fox&apos;s body, tail and ears. Switch to
          white for the chest and green for the background. The bucket respects selections, so if a
          shape won&apos;t close cleanly you can draw a lasso around it first and the fill stays
          inside. It only works on unlocked, visible pixel layers; on a text, shape or fill layer it
          asks you to add a pixel layer first.
        </p>
        <h2>Why is there a light edge between the colour and the lines?</h2>
        <p>
          Scanned and digital lines both have soft edges: a few pixels of grey between the black and
          the paper. At the default Tolerance of 32 the fill stops before those grey pixels, so a
          thin pale rim shows inside every outline. Picstea&apos;s Paint Bucket has no anti-alias
          option, so its fills have hard edges.
        </p>
        <p>There are two ways to close the rim:</p>
        <ol>
          <li>
            Undo the fill, raise <strong>Tolerance</strong> and click again. The fill reaches
            further into the grey. Too high a value and it leaks through faint lines.
          </li>
          <li>
            Select the area instead. Press W for the <strong>Magic Wand</strong>, which has the same
            Tolerance, Contiguous and Sample all layers options, and click inside the shape. Choose{" "}
            <strong>Select → Modify → Expand…</strong> and grow the selection by 1 or 2 pixels so it
            tucks under the line. With the Colour layer active, choose{" "}
            <strong>Edit → Fill with Foreground</strong> (Shift+F5), then deselect with Cmd/Ctrl+D.
          </li>
        </ol>
        <p>
          With the second method the colour slides under the black line, and Multiply keeps the line
          black on top of it. The <Link href="/docs/selections">selections docs</Link> cover Expand,
          Contract and Feather, and <Link href="/docs/painting-and-fills">painting and fills</Link>{" "}
          covers the bucket and Edit → Fill.
        </p>
        <h2>How is this different in Photoshop and GIMP?</h2>
        <p>
          Photoshop&apos;s Paint Bucket has the same Tolerance, Contiguous and All Layers options,
          plus an <strong>Anti-alias</strong> checkbox that smooths the edge of the fill. Picstea
          doesn&apos;t have that checkbox, so the Expand method above is how you get fills that meet
          the line.
        </p>
        <p>
          GIMP&apos;s Bucket Fill has a <strong>Fill by line art detection</strong> mode built for
          exactly this job. It finds areas bounded by line art and can close small gaps in the lines
          on its own, with a setting for the largest gap it will close. Picstea has no automatic gap
          closing, so you close breaks yourself with the Pencil before filling. For a lot of comic
          pages that GIMP mode saves real time. For the odd sketch, Picstea runs in a browser tab
          with no install and keeps layers, masks and PSD files in the same place. The{" "}
          <Link href="/gimp-alternative">GIMP comparison</Link> and the{" "}
          <Link href="/photoshop-alternative">Photoshop comparison</Link> go into the wider
          differences.
        </p>
        <h2>How do I add shading and export the result?</h2>
        <p>
          For simple shading, add another layer above Colour and choose{" "}
          <strong>Layer → Create Clipping Mask</strong> (Cmd/Ctrl+Option/Alt+G). A clipped layer
          only shows where the layer below has pixels, so brush strokes can&apos;t spill outside the
          fox. Set it to Multiply and paint with a darker orange.
        </p>
        <p>
          To keep the layers for later, choose <strong>File → Save Project As…</strong> to save a{" "}
          <code>.picstea</code> file. For the finished sticker, choose{" "}
          <strong>File → Export As…</strong> and pick PNG.
        </p>
        <h2>Questions people ask</h2>
        <h3>Can I fill several areas of the same colour at once?</h3>
        <p>
          Yes. Turn off <strong>Contiguous</strong> and click one of them. Every pixel within the
          Tolerance of the clicked colour is filled, across the whole image. It is a quick way to
          change all the orange to red after the first pass.
        </p>
        <h3>Why did the bucket fill the whole layer?</h3>
        <p>
          <strong>Sample all layers</strong> is probably off, so the bucket read the empty Colour
          layer instead of the drawing. Undo, tick the option and click again. A gap in the outline
          has the same effect on the shape it leaks out of.
        </p>
        <h3>Are my swatches saved in the project file?</h3>
        <p>
          No. Swatches are stored in this browser and shared by every document you open in it. A
          different browser or device starts with the default palette.
        </p>
        <h3>Can I colour line art drawn on a transparent layer?</h3>
        <p>
          Yes. Keep <strong>Sample all layers</strong> on so the bucket reads the lines, and put the
          colour layer below the line layer instead of setting it to Multiply.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and colour your next sketch.
        </p>
      </>
    ),
  },
  {
    slug: "remove-halftone-dots-with-fourier-transform",
    title: "Remove halftone dots with the Fourier filters",
    description:
      "Scanned a magazine photo and got dots or moiré? Use Picstea's Fourier Transform to find the pattern, paint it out with grey and turn the image back.",
    published: "2026-11-23",
    draft: false,
    body: () => (
      <>
        <p>
          To remove halftone dots or a moiré pattern from a scan in Picstea, duplicate the layer and
          choose <strong>Filter → Fourier → Fourier Transform</strong>. The layer turns into a map
          of the image&apos;s frequencies, and a regular print pattern shows up there as a few
          bright and dark spots away from the centre. Paint those spots with 50% grey (#808080),
          then choose <strong>Filter → Fourier → Inverse Fourier Transform</strong> to get the
          picture back without the pattern. Both filters run in your browser, so the scan stays on
          your device and nothing is uploaded.
        </p>
        <p>
          The example in this post is a photo cut from an old magazine and scanned at a high
          resolution. Up close it is made of tiny dots in a grid, and at some zoom levels the grid
          turns into wavy bands. Blurring would hide the dots and soften the faces along with them.
          Editing the frequencies takes out the grid and leaves most of the detail.
        </p>
        <h2>Why does a scan of a printed photo have a pattern?</h2>
        <p>
          Magazines and newspapers print photos as a grid of ink dots of different sizes, called a
          halftone screen. Your scanner samples the page on its own grid of pixels, and where the
          two grids nearly line up you get moiré, the rippling bands you see when you zoom out.
          Screens on monitors photographed with a phone, fabric, and window mesh cause the same
          thing.
        </p>
        <p>
          These patterns repeat at a fixed spacing and angle, and a photo of a face or a landscape
          doesn&apos;t, so a Fourier transform can tell them apart.
        </p>
        <h2>What does Fourier Transform show?</h2>
        <p>
          <strong>Fourier Transform</strong> replaces each colour channel (red, green and blue) of
          the layer with its frequency spectrum, centred on the canvas. The centre pixel holds the
          average brightness. Pixels close to the centre hold the broad shapes and slow changes in
          the image, and pixels further out hold finer and finer detail, up to the edges of the
          canvas. The direction from the centre matches the direction of the detail in the photo.
        </p>
        <p>
          In this view mid-grey means &quot;nothing at this frequency&quot;. Brighter pixels are
          positive values and darker pixels are negative ones. A normal photo gives a cloud that is
          strongest in the middle and fades towards the edges. A halftone screen adds the pattern as
          sharp, isolated spots well away from the centre, usually arranged symmetrically around it
          and often in a small grid of their own.
        </p>
        <p>
          Picstea uses the Hartley transform for this, a real-valued relative of the Fourier
          transform with the same frequencies in the same places. It fits into an ordinary pixel
          layer and undoes itself, which is why you can paint on the result. The values are stored
          with a logarithmic curve in 8 bits each, so the round trip back to the image is close but
          not exact.
        </p>
        <h2>How do I remove the pattern step by step?</h2>
        <ol>
          <li>
            Open the scan in <EditorLink>the Picstea editor</EditorLink> and choose{" "}
            <strong>Layer → Duplicate Layer</strong> (Cmd/Ctrl+J). You&apos;ll work on the copy and
            keep the original to compare against.
          </li>
          <li>
            Press Cmd/Ctrl+D (<strong>Select → Deselect</strong>) if there is a selection. A filter
            only changes pixels inside the selection, and a transform of half the layer gives a
            spectrum you can&apos;t use.
          </li>
          <li>
            Choose <strong>Filter → Fourier → Fourier Transform</strong>. There is no dialog; it
            runs at full size in a background worker and is one undo step. The layer becomes opaque.
          </li>
          <li>
            Click the foreground colour, type <code>808080</code> in the <strong>Hex</strong> field
            and pick the <strong>Brush</strong> (B). A soft brush with a low{" "}
            <strong>Hardness</strong> blends in better than a hard one.
          </li>
          <li>
            Paint over each isolated spot, a little larger than the spot itself. For round spots you
            can also draw an Elliptical Marquee around one and use{" "}
            <strong>Edit → Fill with Foreground</strong> (Shift+F5), then deselect again before the
            next step.
          </li>
          <li>
            Choose <strong>Filter → Fourier → Inverse Fourier Transform</strong>. The photo comes
            back, and the pattern should be weaker or gone. Hide and show the layer in the Layers
            panel to compare it with the original underneath.
          </li>
        </ol>
        <p>
          If the result isn&apos;t clean, undo the inverse (Cmd/Ctrl+Z) to return to the spectrum,
          paint a little more, and run the inverse again. The History panel lets you jump between
          these steps.
        </p>
        <h2>What should I avoid painting?</h2>
        <p>
          Leave the centre alone. The middle of the spectrum is the photo itself: painting there
          changes the overall brightness and wipes out large shapes. Stay off the faint cloud around
          the centre too, and only cover spots that stand out clearly from it.
        </p>
        <p>
          Don&apos;t paint with black. Black is a large negative value in this view, so it adds a
          pattern of its own. Grey at #808080 is as close to zero as an 8-bit pixel gets. For the
          same reason, don&apos;t run other filters or adjustments on the spectrum layer. Finish the
          round trip before exporting, too: the spectrum is only useful as exact pixel values, and a
          JPEG would change them.
        </p>
        <h2>What if some dots are left?</h2>
        <p>
          The Fourier method takes out the regular part of the pattern. Small leftover specks are
          easier to handle with the noise filters on the result:
        </p>
        <ul>
          <li>
            <strong>Filter → Noise → Despeckle</strong> runs a small median everywhere except along
            strong edges, which stay sharp. It has no settings.
          </li>
          <li>
            <strong>Filter → Noise → Median…</strong> replaces each pixel with the median of its
            neighbours. Keep the <strong>Radius</strong> at 1 or 2 px for a scan.
          </li>
          <li>
            <strong>Filter → Noise → Dust &amp; Scratches…</strong> only changes pixels that differ
            from their neighbours by more than the <strong>Threshold</strong>, which suits stray
            specks of dust from the scanner glass.
          </li>
        </ul>
        <p>
          The <Link href="/docs/filters">filters docs</Link> list everything in the Filter menu, and
          the <Link href="/sharpen-image">sharpening guide</Link> helps if the cleaned photo looks
          soft. For scratches or folds, the healing tools in the{" "}
          <Link href="/docs/retouching">retouching docs</Link> are a better fit.
        </p>
        <h2>Can I batch this or keep it editable?</h2>
        <p>
          Not really. Fourier Transform and its inverse can be recorded in an action like any other
          filter, but brush strokes can&apos;t be recorded yet, and the painting is the part that
          changes from scan to scan. Every print screen puts its spots in a different place, so each
          image needs its own look at the spectrum anyway.
        </p>
        <p>
          Smart filters don&apos;t help here either. On a smart object, Picstea adds each filter as
          a smart filter, and you can&apos;t paint between two smart filters. Use a pixel layer for
          the whole process.
        </p>
        <h2>How does this compare with Photoshop and GIMP?</h2>
        <p>
          Photoshop doesn&apos;t ship a Fourier filter. People have asked Adobe for one on its
          community feature-request board for years, and the usual workaround is a third-party
          plug-in or action set. In GIMP, the common route is the free G&apos;MIC plug-in, which has
          a Fourier Transform filter in its Spectral Filters group. In Picstea, both directions are
          built into the Filter menu and work in the browser with nothing to install. The{" "}
          <Link href="/photoshop-alternative">Picstea vs Photoshop</Link> and{" "}
          <Link href="/gimp-alternative">Picstea vs GIMP</Link> pages compare the editors more
          broadly.
        </p>
        <h2>Questions people ask</h2>
        <h3>Why did my photo come back with odd colours or banding?</h3>
        <p>
          Something other than mid-grey was painted on the spectrum, or the centre was touched. Undo
          the inverse, undo the strokes near the centre, and repaint the spots with #808080. Very
          slight tone differences are normal, because the spectrum is stored in 8 bits.
        </p>
        <h3>Does this work on photos with transparency?</h3>
        <p>
          The transform treats transparent pixels as black and makes the layer opaque, so it is
          meant for flat images such as scans. Run it on a layer with no transparent areas.
        </p>
        <h3>Does the image need a particular size?</h3>
        <p>
          No. Any width and height up to the document limit works. Large scans take longer because
          every row and column is transformed, and a busy message shows while it runs.
        </p>
        <h3>Will this remove JPEG blocks or film grain?</h3>
        <p>
          Not well. Those aren&apos;t a single repeating pattern, so they don&apos;t make clear
          spots in the spectrum. Try <strong>Filter → Noise → Reduce Noise…</strong> for those.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and try Fourier Transform on your next scan.
        </p>
      </>
    ),
  },
  {
    slug: "make-a-seamless-texture-picstea-vs-photoshop-gimp",
    title: "Seamless textures: Picstea vs Photoshop and GIMP",
    description:
      "Turn a photo into a texture that tiles without visible seams, using Offset, the Clone Stamp and Repeat in Picstea, and see how Photoshop and GIMP do it.",
    published: "2026-11-24",
    draft: false,
    body: () => (
      <>
        <p>
          To make a photo tile without seams in Picstea, crop it to a square, choose{" "}
          <strong>Filter → Other → Offset…</strong> and move it by half its width and half its
          height with <strong>Undefined areas</strong> set to <strong>Wrap around</strong>. The
          edges that used to meet badly are now a cross in the middle of the image, where you can
          paint them out with the Clone Stamp or the Healing Brush. Photoshop and GIMP use the same
          trick, and each adds a helper of its own.
        </p>
        <p>
          The example here is a phone photo of a gravel path that should become a 1024 × 1024 ground
          texture for a small game. The same steps work for wood, fabric, concrete, grass or a
          website background. Everything runs in your browser, so the photo stays on your device and
          nothing is uploaded.
        </p>
        <h2>Why does a photo show seams when it repeats?</h2>
        <p>
          When an image is tiled, its right edge sits next to its left edge and its bottom edge sits
          next to its top edge. In a photo those edges never match: the stones are different and the
          light is usually a little brighter on one side. The eye picks up the line at once, and
          then the grid of repeats.
        </p>
        <p>
          Offset with wrap-around moves the picture sideways and down and brings whatever leaves on
          one side back in on the other, so nothing is lost. The old outer edges end up next to each
          other in the middle, and the new outer edges are pixels that were neighbours in the
          original photo, so they already match.
        </p>
        <h2>How do I prepare the photo?</h2>
        <ol>
          <li>
            Open the photo in <EditorLink>the Picstea editor</EditorLink> and pick the{" "}
            <strong>Crop</strong> tool (C). In the options bar set <strong>Ratio</strong> to{" "}
            <strong>1:1</strong> and tick <strong>Delete cropped pixels</strong>.
          </li>
          <li>
            Drag the box over an evenly lit area with no single object that stands out, such as one
            large stone or a leaf, and press Enter.
          </li>
          <li>
            Read the new size in the status bar and halve it. A 2000 × 2000 px crop gives 1000 and
            1000.
          </li>
        </ol>
        <p>
          Tick <strong>Delete cropped pixels</strong> because Crop normally keeps the pixels outside
          the canvas, and Offset wraps around the edges of the layer. If the layer is still larger
          than the canvas, the seam lands in the wrong place. For the same reason, leave{" "}
          <strong>Image → Image Size…</strong> for the end: it draws pixel layers at the new size
          and keeps their original pixels, and Offset counts in the layer&apos;s own pixels. If the
          document has several layers, choose <strong>Layer → Flatten Image</strong> before you
          crop.
        </p>
        <h2>How do I move the seams to the middle?</h2>
        <p>
          Choose <strong>Filter → Other → Offset…</strong>. Type half the width into{" "}
          <strong>Horizontal</strong> and half the height into <strong>Vertical</strong>; both
          fields take values from −30000 to 30000 px. <strong>Undefined areas</strong> has three
          choices: <strong>Set to transparent</strong>, <strong>Repeat edge pixels</strong> and{" "}
          <strong>Wrap around</strong>. Wrap around is the default and the one you need. With{" "}
          <strong>Preview</strong> ticked you see the result on the canvas before you press{" "}
          <strong>OK</strong>, and the filter is one undo step.
        </p>
        <p>
          The photo now has a vertical and a horizontal line through its centre where the gravel
          doesn&apos;t line up.
        </p>
        <h2>How do I paint the seams out?</h2>
        <p>
          Pick the <strong>Clone Stamp</strong> (S), Alt-click (Option-click on a Mac) on a clean
          patch of gravel and paint along the seam. Take a new source every few strokes so you
          don&apos;t stamp the same stone in a row. Where the two sides differ in brightness, the{" "}
          <strong>Healing Brush</strong> (J) works better, because it keeps the texture you copy and
          takes the colour and brightness of the place you paint on. The{" "}
          <strong>Spot Healing Brush</strong> in the same toolbar group needs no source and is quick
          for a single pebble that got cut in half. The{" "}
          <Link href="/docs/retouching">retouching docs</Link> cover the options of all three.
        </p>
        <p>
          Stay away from the outer edges of the canvas while you do this. They match now, and a
          stroke that touches one edge breaks the match with the opposite one.
        </p>
        <p>
          When the cross is gone, choose <strong>Filter → Last Filter</strong> (Cmd/Ctrl+Alt+F). It
          runs Offset again with the same values. On an image with an even width and height that
          puts everything back where it started, and a seam you missed is easier to see in its new
          position.
        </p>
        <h2>How do I check that it tiles?</h2>
        <p>
          Choose <strong>Image → Duplicate</strong> so the test doesn&apos;t touch your texture,
          then <strong>Filter → Other → Repeat…</strong> on the copy. Repeat shrinks the layer and
          tiles it inside the same space, with <strong>Columns</strong> and <strong>Rows</strong>{" "}
          from 1 to 50 (both start at 2). At 3 × 3 you see every join at once. Look for lines, and
          for one feature that shows up nine times in a grid. Go back to the original tab, fix what
          you found and test again.
        </p>
        <p>
          Repeat also has a <strong>Mirror</strong> box that flips every second tile, so
          neighbouring tiles always meet on the same edge and join without any retouching. It is
          faster, and it suits marble or clouds. On gravel or brick the mirror symmetry is easy to
          spot, so I&apos;d spend the extra minutes on Offset there.
        </p>
        <h2>How do I save the texture?</h2>
        <p>
          Choose <strong>Image → Image Size…</strong> and set the size your project needs, 1024 ×
          1024 px in this example. Then <strong>File → Export As…</strong> and pick PNG for a
          lossless file, or JPEG or WebP with the <strong>Quality</strong> slider for a smaller one.
          The <Link href="/docs/file-formats">file formats docs</Link> list what each format keeps.
        </p>
        <h2>How do Photoshop and GIMP do the same job?</h2>
        <ul>
          <li>
            <strong>Photoshop</strong> lists Offset among its Other filters, so the manual method is
            the same. It also has <strong>View &gt; Pattern Preview</strong>, which repeats the
            canvas content outside the canvas while you work (Adobe notes it works best with smart
            objects), and <strong>Edit &gt; Define Pattern</strong> to save the result as a pattern.
          </li>
          <li>
            <strong>GIMP</strong> has <strong>Layer → Transform → Offset…</strong> (Shift+Ctrl+O)
            with a <strong>By width/2, height/2</strong> button and a <strong>Wrap around</strong>{" "}
            edge behaviour. It also has <strong>Filters → Map → Tile Seamless…</strong>, which makes
            the edges seamless for you. GIMP&apos;s manual says it has no options and that the
            result may need correction.
          </li>
          <li>
            <strong>Picstea</strong> has Offset with wrap-around, the retouching tools and Repeat
            for the check, and runs in a browser tab with nothing to install. You type the half
            values yourself, there is no live tiled preview while you paint, and you can&apos;t save
            your tile as a pattern: the Pattern Overlay layer style uses ten built-in patterns.
          </li>
        </ul>
        <p>
          If you already work in Photoshop, Pattern Preview is the most comfortable of the three for
          drawing a pattern from scratch. For turning one photo into a tile, the manual steps are
          the same in all of them. The{" "}
          <Link href="/photoshop-alternative">Picstea vs Photoshop</Link> and{" "}
          <Link href="/gimp-alternative">Picstea vs GIMP</Link> pages compare the editors more
          broadly.
        </p>
        <h2>Questions people ask</h2>
        <h3>Does the texture have to be square?</h3>
        <p>
          No. Offset works on any size; use half the width and half the height. If the texture is
          for a game engine or a 3D tool, check which sizes it expects before you crop.
        </p>
        <h3>Can I record this as an action?</h3>
        <p>
          Partly. Offset and Repeat are filters, and filters are recorded in actions with their
          settings. Brush and retouching strokes are not recorded, so the seam painting stays manual
          for every photo.
        </p>
        <h3>Can I make a texture without a photo?</h3>
        <p>
          Yes. Fill a pixel layer with any colour, then choose{" "}
          <strong>Filter → Render → Clouds…</strong> and set <strong>Scale</strong> between 4 and
          2000 px. Clouds renders in black and white and isn&apos;t made to tile, so run the same
          Offset and retouching steps on it, or use Repeat with Mirror. The{" "}
          <Link href="/docs/filters">filters docs</Link> list the other Render filters.
        </p>
        <h3>How large can the texture be?</h3>
        <p>
          A Picstea document can be up to 12,000 px on a side and 36 megapixels in total, which
          covers a 4096 × 4096 px texture.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and try Offset on a photo of a wall or a floor.
        </p>
      </>
    ),
  },
  {
    slug: "add-falling-snow-to-a-photo",
    title: "How to add falling snow to a photo",
    description:
      "Add falling snow to a winter photo with Picstea's Particles filter, Motion Blur and Screen layers. Free, in your browser, with nothing uploaded.",
    published: "2026-11-25",
    draft: false,
    body: () => (
      <>
        <p>
          To add falling snow to a photo in Picstea, make a new layer filled with black, set its
          blend mode to <strong>Screen</strong>, and run{" "}
          <strong>Filter → Other → Particles…</strong> with <strong>Kind</strong> set to{" "}
          <strong>Snow</strong>. Screen hides the black, so only the white flakes show over the
          photo. A short <strong>Filter → Blur → Motion Blur…</strong> makes them fall. Repeat this
          on two more layers with larger and fewer flakes to get depth.
        </p>
        <p>
          The example is a 3000 × 2000 px photo of a friend on an evening street, with bare trees
          and dark buildings behind. It should look as if it was taken in light snowfall, for a
          holiday card. The photo stays on your device the whole time and nothing is uploaded.
        </p>
        <h2>How do I set up a snow layer?</h2>
        <ol>
          <li>
            Open the photo in <EditorLink>the Picstea editor</EditorLink> and choose{" "}
            <strong>Layer → New → New Layer</strong> (Cmd/Ctrl+Shift+N).
          </li>
          <li>
            Make sure the foreground colour is black. The small button under the toolbar&apos;s
            colour squares resets it (D).
          </li>
          <li>
            Choose <strong>Select → All</strong>, then <strong>Edit → Fill with Foreground</strong>{" "}
            (Shift+F5), then <strong>Select → Deselect</strong>.
          </li>
          <li>
            In the Properties panel, set <strong>Blend</strong> to <strong>Screen</strong>. The
            black disappears and you see the photo again.
          </li>
        </ol>
        <p>
          The black fill is needed because Picstea won&apos;t run a filter on an empty layer; you
          would get the message &quot;This layer is empty.&quot; You could run Particles straight on
          the photo, but the snow would then be part of its pixels and you couldn&apos;t move it,
          mask it or turn it down.
        </p>
        <h2>What do the Particles settings do?</h2>
        <ul>
          <li>
            <strong>Particles per megapixel</strong> goes from 1 to 5000 and starts at 400. It
            counts flakes per million pixels, so 400 on this 6-megapixel photo gives 2,400 flakes.
          </li>
          <li>
            <strong>Size</strong> goes from 0.5 to 200 px and starts at 6. It is the radius of the
            biggest flake. Snow flakes vary at random from about a third of that up to the full
            value, and each one fades out towards its edge.
          </li>
          <li>
            <strong>Kind</strong> is <strong>Snow</strong>, <strong>Sparks</strong> (warm orange
            with a hot core) or <strong>Bokeh</strong> (faint coloured discs, one to three times the
            size).
          </li>
        </ul>
        <p>
          Each time you open the dialog the flakes land in new random places. If you don&apos;t like
          where one ended up, undo and run the filter again.
        </p>
        <p>
          On a big photo the preview looks emptier than the result. On layers above 2 megapixels
          Picstea previews a reduced copy, and since flakes are counted per megapixel, the preview
          has fewer of them. On the example it shows about a third of the final number. Press{" "}
          <strong>OK</strong>, look at <strong>View → 100%</strong>, and undo if it is too much.
        </p>
        <h2>How do I make the snow look deep?</h2>
        <p>
          Snow close to the camera looks big, sparse and blurred, and snow far away looks small and
          dense. Make three layers for this, each set up as above. These values worked on a 3000 ×
          2000 px canvas:
        </p>
        <ul>
          <li>
            Far: 800 particles per megapixel, size 5 px, then Motion Blur with a distance of 6 px.
          </li>
          <li>
            Middle: 150 particles per megapixel, size 12 px, then Motion Blur with a distance of 18
            px.
          </li>
          <li>
            Near: 8 particles per megapixel, size 45 px, then Motion Blur with a distance of 60 px.
          </li>
        </ul>
        <p>
          For a larger or smaller photo, change the sizes and distances in proportion to its width.
          The count needs changing too if you keep the same look: at twice the width, use a quarter
          of the particles per megapixel.
        </p>
        <p>
          Motion Blur has an <strong>Angle</strong> from −180 to 180° and a{" "}
          <strong>Distance</strong> from 1 to 200 px. At 0° the streaks are horizontal and at 90°
          they are vertical. I used 70° on all three layers, which looks like snow blown from the
          upper right to the lower left. Keep the angle nearly the same on all of them, as if one
          wind were blowing. A longer distance suggests a storm, and it also dims the flakes since
          the same light is spread over more pixels.
        </p>
        <h2>How do I keep snow off a face?</h2>
        <p>
          Flakes in the far layer should pass behind the person. Select that layer, choose{" "}
          <strong>Layer → Raster Mask → Add Layer Mask</strong>, click the mask thumbnail in the
          Layers panel and paint over the person with a soft black <strong>Brush</strong> (B). White
          brings the flakes back. On the middle and near layers, only mask a flake that lands
          somewhere distracting, such as on an eye. The{" "}
          <Link href="/docs/layers-groups-and-masks">layers and masks docs</Link> explain mask
          painting in more detail.
        </p>
        <p>
          If the whole effect is too strong, lower <strong>Opacity</strong> on one layer at a time,
          starting with the near one.
        </p>
        <h2>How do I make the photo match the weather?</h2>
        <p>
          A photo taken on a clear evening looks warmer than one taken in snow. Select the photo
          layer and choose <strong>Layer → New Adjustment Layer → Temperature/Tint…</strong>. The
          new layer sits above the photo and below the snow, so the flakes stay white. Move{" "}
          <strong>Temperature</strong> to about −15; negative values add blue and take away red.
          Distant snow also lowers contrast a little, which you can copy with a{" "}
          <strong>Brightness/Contrast…</strong> adjustment layer in the same place.
        </p>
        <p>
          White flakes show well against trees, dark walls and evening sky, and almost vanish
          against a white sky or snow that is already on the ground.
        </p>
        <h2>How do I save it?</h2>
        <p>
          Choose <strong>File → Save Project As…</strong> to keep the layers in a{" "}
          <code>.picstea</code> file, so you can change the snow later. For the card itself choose{" "}
          <strong>File → Export As…</strong> and pick JPEG. Thousands of small flakes are hard to
          compress, so expect a larger file than the original at the same quality. The{" "}
          <Link href="/image-compressor">image compressor guide</Link> covers the trade-off.
        </p>
        <h2>How does Photoshop do it?</h2>
        <p>
          Adobe&apos;s own guide uses the same black layer in Screen mode, but builds the flakes
          from noise: <strong>Filter &gt; Noise &gt; Add Noise</strong> with Gaussian and
          Monochromatic, a Gaussian Blur, then Levels to remove most of the specks, and Motion Blur
          at the end. You can follow those steps in Picstea too, since it has all of these filters
          and Levels as an adjustment layer. Clip it to the noise layer with{" "}
          <strong>Layer → Create Clipping Mask</strong> so it doesn&apos;t darken the photo.
          Particles skips the blur and Levels steps and lets you set the number and size of flakes
          directly. The noise method gives more irregular clumps. The{" "}
          <Link href="/photoshop-alternative">Picstea vs Photoshop</Link> page compares the editors
          more broadly.
        </p>
        <h2>Questions people ask</h2>
        <h3>Can I change the flakes after pressing OK?</h3>
        <p>
          Not on a pixel layer; undo and run the filter again. If you convert the black layer with{" "}
          <strong>Layer → Smart Object → Convert to Smart Object</strong> first, Particles becomes a
          smart filter you can reopen. Smart filters are drawn at the scale you are viewing, though,
          so the number of flakes changes as you zoom. I&apos;d use pixel layers for snow.
        </p>
        <h3>Can I add snow to many photos at once?</h3>
        <p>
          Yes. Filters, new layers, fills and blend mode changes can all be recorded in an action,
          and each photo gets its own random flakes. Painting on a mask isn&apos;t recorded. See{" "}
          <Link href="/blog/record-actions-and-batch-process-images">
            recording actions and batch processing
          </Link>
          .
        </p>
        <h3>Does Picstea make animated snow?</h3>
        <p>
          No. It edits still images and has no timeline or animated GIF export, so the result is a
          photo.
        </p>
        <h3>Can I make rain the same way?</h3>
        <p>
          Roughly. Use small flakes, around 2 or 3 px, and a Motion Blur distance of 40 px or more,
          then lift the faint streaks with a clipped Levels adjustment layer. There is no separate
          rain setting in Particles.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and try it on a photo with a dark background.
        </p>
      </>
    ),
  },
  {
    slug: "transparent-signature-png-picstea-vs-gimp",
    title: "Transparent signature PNG: Picstea vs GIMP",
    description:
      "Turn a signature photographed on white paper into a transparent PNG with Color to Alpha in Picstea, and see how GIMP's version of the filter differs.",
    published: "2026-11-26",
    draft: false,
    body: () => (
      <>
        <p>
          To make a transparent PNG of your signature in Picstea, open the photo of it, read the
          paper&apos;s colour with the <strong>Color Sampler</strong>, then choose{" "}
          <strong>Filter → Other → Color to Alpha…</strong> and type that colour into{" "}
          <strong>Red</strong>, <strong>Green</strong> and <strong>Blue</strong>. The paper goes
          transparent and the ink stays, soft edges included. Crop the empty space with{" "}
          <strong>Image → Trim…</strong> and export a PNG. GIMP&apos;s filter of the same name works
          the same way and has a couple of extra controls.
        </p>
        <p>
          The example is a phone photo of a signature in blue ballpoint on printer paper, taken next
          to a window. It needs to go on a PDF invoice and into an email footer, on any background.
          A signature is the kind of file you may not want to give to a website, and here it
          doesn&apos;t leave your device: Picstea works in the browser and nothing is uploaded.
        </p>
        <h2>Why not just erase the white?</h2>
        <p>
          The <strong>Magic Eraser</strong> (in the Eraser group of the toolbar) clears every pixel
          within its <strong>Tolerance</strong> of the colour you click, and leaves everything else
          as it was. The pixels along each pen stroke are a mix of ink and paper, light blue-grey
          rather than blue. They either stay, which leaves a pale fringe that shows on a dark
          background, or they disappear and the strokes get thinner and jagged. With{" "}
          <strong>Contiguous</strong> on, which is the default, the paper inside closed loops such
          as an &quot;o&quot; or an &quot;e&quot; also stays white.
        </p>
        <p>
          Color to Alpha looks at every pixel in the layer. Each one becomes as transparent as it is
          close to the colour you chose, and its remaining colour is worked out as if that colour
          had been taken out of the mix. A light blue-grey edge pixel turns into blue ink at partial
          opacity. On a dark background the edge still blends smoothly, with no white outline.
        </p>
        <h2>How do I find the colour of the paper?</h2>
        <p>
          Paper in a photo is almost never pure white. By a window it tends to come out as a warm
          light grey, while Color to Alpha starts at 255, 255, 255, so read the real value first.
        </p>
        <ol>
          <li>
            Open the photo in <EditorLink>the Picstea editor</EditorLink>. If there is a lot of desk
            around the paper, crop it away first with the <strong>Crop</strong> tool (C).
          </li>
          <li>
            Hold or right-click the <strong>Eyedropper</strong> in the toolbar and choose{" "}
            <strong>Color Sampler</strong>, or press Shift+I until it comes up.
          </li>
          <li>
            Click on a clean patch of paper close to the signature. The options bar lists the point
            as <code>R … G … B …</code> together with its hex code. You can place up to four points,
            and a second one elsewhere on the paper shows how even the light is.
          </li>
        </ol>
        <p>The threshold in the next step deals with small differences across the sheet.</p>
        <h2>How do I use Color to Alpha in Picstea?</h2>
        <p>
          Select the photo&apos;s layer in the Layers panel and choose{" "}
          <strong>Filter → Other → Color to Alpha…</strong>. The menu item is only active on a pixel
          layer or a smart object that isn&apos;t locked. The dialog has four settings, each with a
          slider and a number box:
        </p>
        <ul>
          <li>
            <strong>Red</strong>, <strong>Green</strong> and <strong>Blue</strong>, from 0 to 255,
            all starting at 255. Type the values from the Color Sampler here.
          </li>
          <li>
            <strong>Transparency threshold</strong>, from 0 to 254 levels, starting at 0. Pixels
            whose difference from the colour is at or below this number become fully transparent,
            and the rest are scaled to fill the full range above it.
          </li>
        </ul>
        <p>
          With <strong>Preview</strong> ticked you see the result on the canvas as you change the
          values. Zoom to 100% on a part of the paper away from the signature. At a threshold of 0
          you&apos;ll probably see a faint haze of paper texture and shadow. Raise the threshold in
          small steps until it is gone, and then check that the thinnest pen strokes are still
          there, because a high threshold also eats the lightest parts of the ink. Press{" "}
          <strong>OK</strong>; it&apos;s one undo step.
        </p>
        <p>
          If you want to come back to the settings later, choose{" "}
          <strong>Layer → Smart Object → Convert to Smart Object</strong> before you run the filter.
          Color to Alpha then becomes a smart filter, which you can open again, hide or delete. The{" "}
          <Link href="/docs/smart-objects-and-smart-filters">
            smart objects and smart filters docs
          </Link>{" "}
          explain how that works. If there is a stray mark elsewhere on the page, select the
          signature with a lasso first: on a pixel layer the filter only changes the selected area,
          and you can clear the rest with <strong>Edit → Clear</strong> after inverting the
          selection.
        </p>
        <h2>How do I make the ink darker or change its colour?</h2>
        <p>
          Ballpoint ink usually isn&apos;t fully opaque after Color to Alpha, because even the
          darkest ink in the photo isn&apos;t that far from the paper on every channel. It looks
          fine on white and a little weak on dark grey. Two things help:
        </p>
        <ul>
          <li>
            Choose <strong>Duplicate Layer</strong> (Cmd/Ctrl+J) and then{" "}
            <strong>Layer → Merge Down</strong> (Cmd/Ctrl+E). Two copies of a half-transparent
            stroke on top of each other are more opaque than one. Do this after the threshold has
            removed the paper haze, or the haze gets stronger too.
          </li>
          <li>
            For black or dark blue ink of an exact colour, double-click the layer (or choose{" "}
            <strong>Layer → Layer Style → Blending Options…</strong>) and turn on{" "}
            <strong>Color Overlay</strong>. It recolours the strokes and keeps their soft edges.
          </li>
        </ul>
        <h2>How do I crop and save it?</h2>
        <p>
          Choose <strong>Image → Trim…</strong>, leave <strong>Based on</strong> at{" "}
          <strong>Transparent pixels</strong> and press OK. The canvas shrinks to the signature.
          Then choose <strong>File → Export As…</strong> and pick <strong>PNG</strong>, or{" "}
          <strong>WebP</strong> for a smaller file. Both keep the transparency; JPEG has none and
          would fill it in. The <Link href="/docs/file-formats">file formats docs</Link> list what
          each format keeps.
        </p>
        <h2>How does GIMP&apos;s Color to Alpha compare?</h2>
        <p>
          GIMP is a desktop program for Windows, macOS and Linux; the current stable release is
          3.2.8. Its filter is under <strong>Colors → Color to Alpha…</strong>, and its manual tells
          you to add an alpha channel first if the layer has none, with{" "}
          <strong>Layer → Transparency → Add Alpha Channel</strong>. Compared with Picstea&apos;s:
        </p>
        <ul>
          <li>
            The colour field has an eyedropper next to it, so you pick the paper straight from the
            image, and a <strong>Sample average</strong> option that averages a square of pixels. In
            Picstea you read the colour with the Color Sampler and type it in.
          </li>
          <li>
            GIMP has a <strong>Transparency threshold</strong> like Picstea&apos;s, and also an{" "}
            <strong>Opacity threshold</strong>: colours beyond it stay fully opaque. Lowering it
            makes faint ballpoint ink solid in one step, which is what the duplicate-and-merge trick
            does by hand in Picstea.
          </li>
          <li>
            Picstea runs in a browser tab with nothing to install, and it can keep the filter
            editable as a smart filter. Neither tool sends the image anywhere.
          </li>
        </ul>
        <p>
          If GIMP is already installed, its version of the filter needs fewer steps for faint ink.
          For a quick signature on a computer where you can&apos;t install software, Picstea does
          the same job. The <Link href="/gimp-alternative">Picstea vs GIMP</Link> page compares the
          two editors more broadly, and the{" "}
          <Link href="/make-background-transparent">transparent background guide</Link> covers
          photos where the background isn&apos;t a flat colour.
        </p>
        <h2>Questions people ask</h2>
        <h3>Does this work for a logo on a white background?</h3>
        <p>
          Yes, as long as the logo itself has no white in it: Color to Alpha makes every white pixel
          transparent, including white letters inside the logo. Select the logo&apos;s outer area
          first, or use the Magic Eraser for logos with hard edges and white details.
        </p>
        <h3>Can I remove a coloured background the same way?</h3>
        <p>
          Yes. Set Red, Green and Blue to the background colour, for example a green screen or
          yellow notepaper. Ink that is close to that colour becomes transparent too.
        </p>
        <h3>Why does the signature look pale on a dark background?</h3>
        <p>
          The ink is partly transparent after the filter. Duplicate the layer and merge it down, or
          add a Color Overlay in the colour you want, as described above.
        </p>
        <h3>Can I do this for a stack of scanned signatures?</h3>
        <p>
          Partly. Color to Alpha is recorded in an action with its settings, so you can run it over
          many files with <strong>File → Automate → Batch…</strong> and get a ZIP of PNGs. The paper
          colour has to be about the same in every scan. Trim isn&apos;t a step that actions record,
          so the batch keeps the full canvas. See{" "}
          <Link href="/blog/record-actions-and-batch-process-images">
            recording actions and batch processing
          </Link>
          .
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and try it on a photo of your own signature.
        </p>
      </>
    ),
  },
  {
    slug: "prepare-a-photo-for-print",
    title: "How to prepare a photo for print",
    description:
      "Size a photo for print in Picstea: pixels and ppi, A4 and photo presets, a 3 mm bleed with Canvas Size, sharpening, and a PDF the print shop can use.",
    published: "2026-11-28",
    draft: false,
    body: () => (
      <>
        <p>
          To prepare a photo for print in Picstea, work out how many pixels the print needs (inches
          × 300), make a document that size with <strong>File → New…</strong> and a Print or Photo
          preset, place the photo and scale it to fill the page, add bleed with{" "}
          <strong>Image → Canvas Size…</strong> if the shop asks for it, sharpen, and save it with{" "}
          <strong>File → Export As… → PDF</strong>. The PDF page comes out at the physical size you
          set, so the shop receives an A4 page with its size already in the file. Check one thing
          with the shop first: Picstea works in RGB only and can&apos;t convert to CMYK.
        </p>
        <p>
          The example here is a 6000 × 4000 px photo of a mountain lake that I want printed as a
          landscape A4 poster at a local print shop. The shop wants a PDF with 3 mm of bleed on
          every side. The photo stays on your device the whole time and nothing is uploaded.
        </p>
        <h2>How many pixels does a print need?</h2>
        <p>
          Print size is pixels divided by resolution. At 300 pixels per inch (ppi), the usual target
          for prints you hold in your hand, an A4 page (210 × 297 mm) needs 2480 × 3508 px and an 8
          × 10 in photo needs 2400 × 3000 px. My 6000 × 4000 px photo would print at 20 × 13.3 in at
          300 ppi, so it has more than enough pixels for A4.
        </p>
        <p>
          You can check any open image with <strong>Image → Image Size…</strong>. The dialog shows
          the size in pixels and a <strong>Resolution (pixels/inch)</strong> field. If you only type
          a new resolution and leave <strong>Width (px)</strong> and <strong>Height (px)</strong>{" "}
          alone, the pixels stay the same and only the print size changes. The dialog works in
          pixels only, so the inch figure is the sum above: width in px ÷ ppi.
        </p>
        <h2>Which preset do I use for A4 or a photo print?</h2>
        <p>
          Choose <strong>File → New…</strong> (Cmd/Ctrl+Alt+N). The <strong>Print</strong> category
          has A2 to A6, B4, B5, Letter, Legal, Tabloid, a postcard and EU and US business cards. The{" "}
          <strong>Photo</strong> category has the common photo sizes from wallet size up to 24 × 36
          in. They all start at 300 ppi, except 20 × 30 and 24 × 36, which use 150 ppi. That&apos;s
          because of the editor&apos;s size limit: a document can be at most 12,000 px on a side and
          36 megapixels in total, and a 24 × 36 in print at 300 ppi would be 7200 × 10800 px, about
          78 megapixels.
        </p>
        <p>
          For my poster I pick <strong>A4</strong>, then press{" "}
          <strong>Swap width and height</strong> to make it landscape. You can also type your own
          size: set <strong>Units</strong> to millimetres, inches, centimetres or pixels and fill in{" "}
          <strong>Resolution (ppi)</strong>.
        </p>
        <h2>How do I add bleed?</h2>
        <p>
          Bleed is extra image past the trim line, so a slightly off cut doesn&apos;t leave a white
          sliver at the edge. My shop asks for 3 mm a side. At 300 ppi, 3 mm is about 35 px, so the
          page needs 71 px more in each direction (35 on each side, rounded up).
        </p>
        <ol>
          <li>
            Choose <strong>Image → Canvas Size…</strong> and tick{" "}
            <strong>Relative (add to the current size)</strong>.
          </li>
          <li>
            Type 71 in <strong>Width (px)</strong> and 71 in <strong>Height (px)</strong>.
          </li>
          <li>
            Leave the <strong>Anchor</strong> in the centre so the extra canvas is split evenly
            around the page, and press <strong>OK</strong>.
          </li>
        </ol>
        <p>
          The landscape A4 becomes 3579 × 2551 px, which is 303 × 216 mm. If you already know you
          need bleed, you can skip this step and type 303 × 216 mm into the New dialog straight
          away. Either way, the photo has to cover the bleed as well as the A4 area.
        </p>
        <h2>How do I fit the photo to the page?</h2>
        <p>
          Choose <strong>File → Place → Place Embedded…</strong> and pick the photo. Place Embedded
          adds it as a smart object, which is drawn again from the original file at whatever size
          you set, so it stays sharp if you scale it down and then back up while you try framings.{" "}
          <strong>Place Image as Layer…</strong> works too, but it gives you a plain pixel layer.
        </p>
        <p>
          A placed image arrives centred at its full size, so my 6000 px photo hangs far over the
          edges. Press Cmd/Ctrl+T for <strong>Edit → Free Transform</strong>, drag a corner handle
          until the photo just covers the whole canvas, bleed included, move it to frame the lake
          and press Enter. The photo is 3:2 and A4 is closer to 1.41:1, so a little of the top and
          bottom ends up off the page. The{" "}
          <Link href="/docs/transform-warp-and-crop">transform and crop guide</Link> covers the
          handles and the number fields.
        </p>
        <h2>Should I sharpen a photo before printing?</h2>
        <p>
          Usually yes, and as the last step, after scaling: making a photo smaller softens it. With
          the photo layer selected, choose <strong>Filter → Sharpen → Unsharp Mask…</strong>. It has{" "}
          <strong>Amount</strong> (1 to 500%, starting at 100%), <strong>Radius</strong> (0.1 to 100
          px, starting at 1.5) and <strong>Threshold</strong> (0 to 255 levels, starting at 0). For
          a 300 ppi print I start near the defaults and look at 100% zoom. Ink on paper tends to
          look a little softer than the same image on a screen, so I let it look slightly crisp
          there. Raise <strong>Threshold</strong> if smooth areas like sky or skin start to look
          grainy.
        </p>
        <p>
          Because the photo is a smart object, Unsharp Mask is added as a smart filter, and you can
          open it again from the Properties panel to change the amount after a test print. On a
          plain pixel layer the filter changes the pixels for good, so undo is your only way back.
          The <Link href="/docs/smart-objects-and-smart-filters">smart objects guide</Link> explains
          how smart filters are listed and edited.
        </p>
        <p>
          The other approach is <strong>Filter → Other → High Pass…</strong> on a copy: duplicate
          the layer with Cmd/Ctrl+J, run High Pass with a small radius, then set{" "}
          <strong>Blend</strong> in the Properties panel to <strong>Overlay</strong> or{" "}
          <strong>Soft Light</strong> and adjust the layer&apos;s opacity. The{" "}
          <Link href="/sharpen-image">sharpen image guide</Link> compares the sharpening filters.
        </p>
        <h2>Which file do I send to the print shop?</h2>
        <p>
          Choose <strong>File → Export As…</strong> (Cmd/Ctrl+Shift+E) and pick <strong>PDF</strong>
          . Picstea writes one lossless page whose size comes from the document&apos;s resolution,
          so my 3579 × 2551 px document at 300 ppi becomes a 303 × 216 mm page. Picstea doesn&apos;t
          write the ppi into PNG, JPEG or WebP exports, so a shop opening one of those sees only the
          pixel count and has to be told the size.
        </p>
        <p>
          If the shop wants a JPEG, pick <strong>JPEG</strong> and leave <strong>Quality</strong>{" "}
          high; it starts at 90%. Transparent areas turn white in a JPEG, which only matters if the
          photo doesn&apos;t cover the whole canvas. Keep a <code>.picstea</code> project or a PSD
          as well, so you can change the crop or the sharpening after the first print.
        </p>
        <h2>What about CMYK, crop marks and colour proofing?</h2>
        <p>
          Picstea has none of these. Documents are 8-bit RGB, there is no CMYK mode or soft proof,
          and the PDF has no crop marks or bleed box: the bleed is simply part of the page. Ask the
          shop whether they take RGB files and how they want bleed delivered.
        </p>
        <p>
          Photoshop can convert a document with <strong>Image → Mode → CMYK Color</strong>, and its
          Image Size dialog has a Resample checkbox for choosing between changing the pixels and
          changing only the print size. Canva&apos;s <strong>PDF Print</strong> download has a{" "}
          <strong>Crop marks and bleed</strong> option, and its CMYK colour profile is available on
          paid plans. If your shop insists on CMYK, you can prepare the image in Picstea and do the
          conversion in one of those. There is more on how the two compare on the{" "}
          <Link href="/photoshop-alternative">Photoshop alternative</Link> and{" "}
          <Link href="/canva-alternative">Canva alternative</Link> pages.
        </p>
        <h2>Questions people ask</h2>
        <h3>Can Picstea add pixels to a small photo?</h3>
        <p>
          No. Image Size scales layers and has no upscaling filter that adds detail, so a photo that
          is too small for the print stays soft. Print it smaller or find a larger original.
        </p>
        <h3>Can I make a PDF with several pages?</h3>
        <p>
          Not from one document. PDF export writes a single page, so each page needs its own
          document and its own PDF.
        </p>
        <h3>Does the 300 ppi setting survive in a PSD?</h3>
        <p>
          Yes. PSD export writes the document&apos;s resolution, and a <code>.picstea</code> project
          keeps it too. PNG, JPEG and WebP exports don&apos;t. The{" "}
          <Link href="/docs/file-formats">file formats guide</Link> lists what each export keeps.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and set up your next print.
        </p>
      </>
    ),
  },
  {
    slug: "dodge-burn-and-sponge-tools-explained",
    title: "Dodge, Burn and Sponge tools explained",
    description:
      "How Picstea's Dodge, Burn and Sponge tools lighten, darken and change colour where you paint, what Range, Exposure and Flow do, and how Photoshop differs.",
    published: "2026-11-29",
    draft: false,
    body: () => (
      <>
        <p>
          Dodge lightens the pixels you paint over, Burn darkens them, and Sponge adds or removes
          colour. In Picstea all three live in one tool: press O, then pick <strong>Dodge</strong>,{" "}
          <strong>Burn</strong> or <strong>Sponge</strong> in the options bar. For Dodge and Burn,{" "}
          <strong>Range</strong> sets which tones change most and <strong>Exposure</strong> sets how
          much. For Sponge, <strong>Mode</strong> chooses Saturate or Desaturate and{" "}
          <strong>Flow</strong> sets the strength. Work on a copy of the photo so you can tone the
          result down or throw it away later.
        </p>
        <p>
          The example is a portrait taken outdoors late in the afternoon. The sun comes from the
          left, so the right half of the face is darker than I&apos;d like, the forehead is a bit
          shiny, the eyes look flat, and a bright red jacket pulls attention away from the face. A
          Levels or Curves layer would change the whole picture, so I use these tools on the spots
          that need it. The photo stays on your device while you work, since Picstea runs in the
          browser and nothing is uploaded.
        </p>

        <h2>Where are the tools and what are the options?</h2>
        <p>
          Press O for the tone tool, or Shift+O to cycle through Dodge, Burn and Sponge. You can
          also right-click or hold its toolbar button to open the flyout with all three. The options
          bar then shows:
        </p>
        <ul>
          <li>
            <strong>Tone mode</strong>: <strong>Dodge</strong>, <strong>Burn</strong> or{" "}
            <strong>Sponge</strong>.
          </li>
          <li>
            <strong>Size</strong> and <strong>Hardness</strong> of the brush. The tool starts at 60
            px with a hardness of 0, a fully soft edge, which is what you want for this kind of
            work. [ and ] change the size.
          </li>
          <li>
            For Dodge and Burn: <strong>Range</strong> (<strong>Shadows</strong>,{" "}
            <strong>Midtones</strong> or <strong>Highlights</strong>, starting at Midtones) and{" "}
            <strong>Exposure</strong> (1 to 100%, starting at 50%).
          </li>
          <li>
            For Sponge: <strong>Mode</strong> (<strong>Desaturate</strong>, the default, or{" "}
            <strong>Saturate</strong>) and <strong>Flow</strong> (1 to 100%, starting at 50%).
          </li>
        </ul>

        <h2>What does Range do?</h2>
        <p>
          Range decides how strongly each pixel reacts, based on how light it already is. With{" "}
          <strong>Midtones</strong>, middle grey gets the full effect and the effect fades to
          nothing at pure black and pure white. <strong>Shadows</strong> hits the darkest pixels
          hardest and leaves white alone. <strong>Highlights</strong> is the reverse. The fade is
          gradual, so Shadows still touches the midtones a little.
        </p>
        <p>
          Because of that, dodging doesn&apos;t look like white paint. If I dodge the shaded cheek
          with Midtones, the skin brightens while the dark line of the jaw and the white of a
          catchlight barely move. Burning the shiny forehead with <strong>Highlights</strong> pulls
          down the bright patch and leaves the darker skin around it close to where it was.
        </p>

        <h2>How strong is Exposure?</h2>
        <p>
          At 100%, a pixel right in the middle of the chosen range moves halfway to white with
          Dodge, or halfway to black with Burn. At the default 50% it moves a quarter of the way.
          Pixels further from the range move less.
        </p>
        <p>
          One stroke never goes past that strength. Scrubbing back and forth without letting go
          doesn&apos;t add up. To build the effect, release the mouse and paint another stroke over
          the same area. Each stroke is a single undo step, so Cmd/Ctrl+Z takes back exactly one
          pass. For faces I keep Exposure between 10 and 20% and paint two or three strokes, which
          is easier to control than one strong stroke.
        </p>

        <h2>How do I dodge and burn without changing the original?</h2>
        <p>
          The tools paint directly into a pixel layer, so protect the original first. I use one of
          two setups.
        </p>
        <p>
          The quick setup: press Cmd/Ctrl+J (<strong>Layer → Duplicate Layer</strong>) and work on
          the copy. Click the eye on the copy in the Layers panel to compare with the original, and
          lower the copy&apos;s opacity if you went too far.
        </p>
        <p>The other is a grey layer set to Overlay, which Photoshop users will know:</p>
        <ol>
          <li>
            Press Cmd/Ctrl+Shift+N (<strong>Layer → New → New Layer</strong>).
          </li>
          <li>
            Click the foreground colour swatch and type <code>808080</code> in the{" "}
            <strong>Hex</strong> field.
          </li>
          <li>
            Press Cmd/Ctrl+A (<strong>Select → All</strong>), then Shift+F5 (
            <strong>Edit → Fill with Foreground</strong>), then Cmd/Ctrl+D to deselect.
          </li>
          <li>
            In the Properties panel, set <strong>Blend</strong> to <strong>Overlay</strong>. The
            grey disappears and the photo looks unchanged.
          </li>
          <li>Dodge and Burn on the grey layer with Range set to Midtones.</li>
        </ol>
        <p>
          Lighter grey brightens the photo under it and darker grey darkens it. You can hide the
          layer, lower its opacity, or paint with the grey colour to undo a spot. Don&apos;t try
          this on an empty transparent layer: the tools keep each pixel&apos;s transparency, so
          dodging empty pixels does nothing.
        </p>

        <h2>When should I use the Sponge?</h2>
        <p>
          For my red jacket I switch to <strong>Sponge</strong>, keep <strong>Desaturate</strong>,
          and paint over the jacket at a low Flow until it stops shouting. At 100% Flow, Desaturate
          takes a pixel all the way to grey in one stroke, so lower values are easier to judge.{" "}
          <strong>Saturate</strong> pushes colours away from grey; at 100% Flow it doubles the
          distance. Use it lightly on the irises or on lips. Colours that are already strong clip
          quickly and go flat. Sponge doesn&apos;t use Range or Exposure.
        </p>
        <p>
          Draw a selection first if you want a hard border, for example to desaturate the jacket and
          not the hand resting on it. With a selection active, the tools only change the selected
          area. The <Link href="/docs/selections">selections guide</Link> covers the tools for
          making one.
        </p>

        <h2>How does this compare with Photoshop and GIMP?</h2>
        <p>
          Photoshop&apos;s Dodge and Burn tools have the same <strong>Range</strong> menu and{" "}
          <strong>Exposure</strong> field. They also have an Airbrush button for a gradual effect
          and a <strong>Protect Tones</strong> checkbox, which Adobe describes as helping to keep
          colour and prevent clipping in highlights and shadows. Its Sponge has Saturate and
          Desaturate modes, Flow, and a <strong>Vibrance</strong> option that limits clipping of
          fully saturated or desaturated colours. Picstea has none of those three extras. If you
          burn strong colours hard, watch for hue shifts and clipping and keep Exposure low.
        </p>
        <p>
          GIMP has one Dodge / Burn tool under <strong>Tools → Paint Tools → Dodge / Burn</strong>{" "}
          (Shift+D), with a <strong>Type</strong> option, the same three ranges, and Exposure that
          starts at 50. Holding Ctrl switches between dodge and burn while you paint. Picstea has no
          modifier key for that; press Shift+O or click the mode in the options bar. For the bigger
          picture, see the <Link href="/photoshop-alternative">Photoshop alternative</Link> and{" "}
          <Link href="/gimp-alternative">GIMP alternative</Link> pages.
        </p>

        <h2>What are the limits?</h2>
        <ul>
          <li>
            The tools work on pixel layers only. On a text, shape or smart object layer Picstea
            tells you so; choose <strong>Layer → Rasterize Layer</strong> first, or work on a
            duplicate or a grey Overlay layer as above. Locked and hidden layers can&apos;t be
            painted either.
          </li>
          <li>
            There is no pen pressure, so strength comes from Exposure, Flow and repeated strokes.
          </li>
          <li>
            Retouching strokes aren&apos;t recorded in actions, so they can&apos;t be batch-applied.
          </li>
        </ul>
        <p>
          The same tool group sits next to the Clone Stamp, Healing Brush, Blur, Sharpen and Smudge.
          The <Link href="/docs/retouching">retouching guide</Link> covers all of them, and{" "}
          <Link href="/blog/remove-blemishes-and-retouch-photos-in-your-browser">
            removing blemishes
          </Link>{" "}
          is a good step to do before toning a portrait.
        </p>

        <h2>Questions people ask</h2>
        <h3>Is dodging the same as raising brightness?</h3>
        <p>
          Only in part. Brightness/Contrast or Levels changes every pixel, while Dodge changes only
          where you paint and, through Range, mostly the tones you picked. For an overall fix, start
          with <Link href="/blog/levels-and-curves-explained">Levels and Curves</Link> and use Dodge
          and Burn for the spots that still need help.
        </p>
        <h3>Why does painting over the same spot not make it lighter?</h3>
        <p>
          Within one stroke the effect stops at the Exposure you set. Release the mouse and paint
          again to add another pass.
        </p>
        <h3>Can I dodge and burn a black-and-white photo?</h3>
        <p>
          Yes. Dodge and Burn work the same on grey pixels, and it&apos;s the traditional use of the
          tools from the darkroom. Sponge has no visible effect on grey, because there is no colour
          to add or remove.
        </p>
        <h3>Do the edits survive a PSD export?</h3>
        <p>
          Yes. They are ordinary pixels, so they are saved in the layer you painted on, whether you
          export a PSD or save a <code>.picstea</code> project. A grey Overlay layer is exported as
          a normal layer with its blend mode.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and try a few soft strokes on your next portrait.
        </p>
      </>
    ),
  },
  {
    slug: "make-a-before-and-after-photo",
    title: "Make a before-and-after photo side by side",
    description:
      "Put the original and the edited version of a photo next to each other in one image with Copy Merged, Canvas Size and Align, then export it as a JPEG.",
    published: "2026-11-30",
    draft: false,
    body: () => (
      <>
        <p>
          To make a before-and-after image in Picstea, copy the edited result with{" "}
          <strong>Edit → Copy Merged</strong>, hide your edits so the original shows, widen the
          canvas with <strong>Image → Canvas Size…</strong>, paste the copy and move it to the new
          space with <strong>Layer → Align → Align Right Edges</strong>. Add a label to each half
          and export. You don&apos;t need to export the two versions as separate files first.
        </p>
        <p>
          My example is a 1600 × 1200 px photo of a living room that came out dull. I fixed it with{" "}
          <strong>Image → Auto Tone</strong>, which adds a Levels adjustment layer, and a
          Hue/Saturation adjustment layer on top. The photo layer underneath is untouched, which
          makes this job easier: hide the two adjustment layers and the original is back. Everything
          happens in your browser, so the photo stays on your device and nothing is uploaded.
        </p>

        <h2>How do I keep the edited file safe?</h2>
        <p>
          Choose <strong>Image → Duplicate</strong>. Picstea opens a copy of the document in a new
          tab, named after the original with &quot;copy&quot; at the end. It is a separate document,
          so you can resize the canvas, hide layers and paste into it without touching the version
          you spent time on. Do the rest of the steps in the copy.
        </p>

        <h2>Why Copy Merged and not Copy?</h2>
        <p>
          Press Cmd/Ctrl+A (<strong>Select → All</strong>), then choose{" "}
          <strong>Edit → Copy Merged</strong>. It copies the selected area of everything visible as
          one image, so the Levels and Hue/Saturation layers are baked into the copy. Plain{" "}
          <strong>Edit → Copy</strong> (Cmd/Ctrl+C) copies only the active layer. Here that is the
          unedited photo, and you would end up pasting the &quot;before&quot; twice.
        </p>
        <p>Copy Merged needs a selection, so the menu item stays greyed out until you make one.</p>
        <p>
          Then click the eye icons of the two adjustment layers in the Layers panel. The canvas now
          shows the photo as it came out of the camera.
        </p>

        <h2>How do I make room for the second photo?</h2>
        <p>
          Open <strong>Image → Canvas Size…</strong>. The dialog shows the current size and has{" "}
          <strong>Width (px)</strong> and <strong>Height (px)</strong> fields, a{" "}
          <strong>Relative (add to the current size)</strong> checkbox and a grid of nine{" "}
          <strong>Anchor</strong> positions.
        </p>
        <ol>
          <li>
            Tick <strong>Relative</strong>. Both fields reset to 0, so you type only what to add.
          </li>
          <li>
            Type 1620 for the width and leave the height at 0. That adds room for a second 1600 px
            photo plus a 20 px gap between the two.
          </li>
          <li>
            Click the <strong>Left</strong> anchor, the middle cell of the left column. The photo
            stays on the left and the new canvas is added on the right.
          </li>
        </ol>
        <p>
          The canvas is now 3220 × 1200 px. Canvas Size doesn&apos;t scale anything. The layers keep
          their pixels and the new area is transparent, which shows as the checkerboard.{" "}
          <strong>Image → Image Size…</strong> is the command that resizes the picture itself. The{" "}
          <Link href="/docs/getting-started">getting started guide</Link> lists the other Image menu
          commands.
        </p>

        <h2>How do I put the edited copy on the right?</h2>
        <p>
          Press Cmd/Ctrl+V. Picstea pastes the copied pixels as a new layer at the position they
          were copied from, so the &quot;after&quot; lands exactly on top of the original on the
          left. With the new layer active, choose <strong>Layer → Align → Align Right Edges</strong>
          . With no selection active, Align lines the layer up with the canvas, so the copy jumps to
          the right edge, and you get the 20 px gap in the middle without measuring anything. Canvas
          Size already cleared the selection you made for Copy Merged. If you make a new one later,
          the menu item changes to <strong>Align to Selection</strong> and lines the layer up with
          that instead.
        </p>
        <p>
          The other way round works too. Paste first, drag the layer past the right edge with the
          Move tool (V), then choose <strong>Image → Reveal All</strong>. Reveal All grows the
          canvas until every layer fits. Snapping to the canvas edges and to other layers helps you
          line the two up, and the{" "}
          <Link href="/blog/rulers-guides-and-snapping-for-exact-layouts">
            rulers, guides and snapping post
          </Link>{" "}
          covers that. I prefer Canvas Size for this, because I can type the exact gap.
        </p>
        <p>
          For a top-and-bottom version, which suits phone screens better, add 1220 to the height
          instead, use the <strong>Top</strong> anchor and choose{" "}
          <strong>Align Bottom Edges</strong>.
        </p>

        <h2>What colour is the gap?</h2>
        <p>
          It is transparent until you put something behind it. Press D to reset the colours to black
          and white and X to swap them, so white is the foreground colour. Then choose{" "}
          <strong>Layer → New → New Fill Layer</strong>, which adds a layer filled with the
          foreground colour, and drag it to the bottom of the Layers panel. Pick a different
          foreground colour first if you want a dark divider.
        </p>
        <p>
          You can skip this step if you export a JPEG. JPEG has no transparency, and the export
          dialog says so: transparent areas become white. A PNG keeps the gap transparent.
        </p>

        <h2>How do I add the Before and After labels?</h2>
        <p>
          Press T for the Text tool, click near the bottom of the left photo and type
          &quot;Before&quot;, then do the same on the right with &quot;After&quot;. Pick a font and
          size in the options bar. White text with a drop shadow, added in{" "}
          <strong>Layer → Layer Style → Blending Options…</strong>, reads well on most photos. The{" "}
          <Link href="/add-text-to-photo">add text to a photo</Link> page goes through the text
          options in more detail.
        </p>
        <p>
          To tell the layers apart, select the original and the &quot;Before&quot; text and choose{" "}
          <strong>Layer → Colour Label → Red</strong>, then give the &quot;After&quot; layers{" "}
          <strong>Green</strong>. Labels only colour the rows in the panel. They are saved in{" "}
          <code>.picstea</code> projects and PSD files. The{" "}
          <Link href="/docs/layers-groups-and-masks">layers guide</Link> covers the rest of the
          Layers panel.
        </p>

        <h2>How do I export it?</h2>
        <p>
          Choose <strong>File → Export As…</strong> (Cmd/Ctrl+Shift+E) and pick{" "}
          <strong>JPEG</strong> for a photo you&apos;ll post or send. The <strong>Quality</strong>{" "}
          slider starts at 90. Hidden layers aren&apos;t exported, so the two adjustment layers you
          switched off don&apos;t affect the result. To keep the layers for later, also save the
          document with <strong>File → Save Project As…</strong> or export a PSD. The{" "}
          <Link href="/docs/file-formats">file formats guide</Link> lists what each format keeps.
        </p>

        <h2>Can I show before and after in one frame?</h2>
        <p>
          Yes, as a split view where the left half shows the original and the right half the edit.
          In the duplicate, before you hide anything, draw a rectangle over the right half with the
          Rectangular Marquee (M) and choose <strong>Edit → Copy Merged</strong>. Hide the
          adjustment layers and press Cmd/Ctrl+V. The pasted half lands in the same place, over the
          original. No Canvas Size step is needed. To mark the split, draw a thin white line with
          the Shape tool (U) set to <strong>Line</strong> in the options bar.
        </p>
        <p>
          If your edit lives in the pixels of a layer and not in adjustment layers, for example
          retouching done on a duplicate layer, you can use{" "}
          <strong>Layer → New → Layer via Copy</strong> (Cmd/Ctrl+J with a selection) on that layer.
          It puts the selected pixels of the active layer on a new layer in the same place. The{" "}
          <Link href="/docs/selections">selections guide</Link> explains the marquee and lasso
          tools.
        </p>

        <h2>Questions people ask</h2>
        <h3>Why does my pasted copy look like the original?</h3>
        <p>
          You probably used <strong>Edit → Copy</strong>, which copies only the active layer.
          Adjustment layers sit above the photo and don&apos;t change its pixels, so use{" "}
          <strong>Edit → Copy Merged</strong> to copy what you see on the canvas.
        </p>
        <h3>Does Canvas Size lower the image quality?</h3>
        <p>
          No. It adds or removes canvas around the layers without scaling them, and the pasted copy
          is the same pixels at the same size. The only loss comes from JPEG compression when you
          export, which the Quality slider controls.
        </p>
        <h3>Does this change my original document?</h3>
        <p>
          Not if you start with <strong>Image → Duplicate</strong>. The copy opens in its own tab,
          and the original keeps its adjustment layers and its size.
        </p>
        <h3>Does this work with a PSD from Photoshop?</h3>
        <p>
          Yes, if the edits are adjustment layers Picstea can read. Levels, Curves, Hue/Saturation
          and most other common kinds open as editable adjustment layers, so you can hide them the
          same way. Selective Color and Color Lookup aren&apos;t supported yet. The post on{" "}
          <Link href="/blog/open-psd-files-with-editable-text-and-adjustments">
            opening PSD files with editable text and adjustments
          </Link>{" "}
          has the details.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and put your next edit next to the original.
        </p>
      </>
    ),
  },
  {
    slug: "reduce-noise-and-grain-in-a-night-photo",
    title: "Reduce noise and grain in a night photo",
    description:
      "Clean up grain and colour blotches in a dark photo with Picstea's Reduce Noise and Surface Blur filters: what each slider does and how to keep edges sharp.",
    published: "2026-12-01",
    draft: false,
    body: () => (
      <>
        <p>
          To reduce noise in a photo in Picstea, open it and choose{" "}
          <strong>Filter → Noise → Reduce Noise…</strong>. Start with the default settings, lower{" "}
          <strong>Preserve details</strong> until the grain calms down, raise{" "}
          <strong>Reduce color noise</strong> if you see red and green blotches, and press{" "}
          <strong>OK</strong>. For a smooth area such as a night sky, select it and run{" "}
          <strong>Filter → Blur → Surface Blur…</strong> on that part only.
        </p>
        <p>
          The photo I&apos;ll use is a phone shot of a street at night, 4000 × 3000 px. The lit shop
          windows look fine. The dark sky and the shadows under the cars are full of grain, and the
          sky has faint purple and green patches. That is typical for a small sensor in low light.
          All of this runs in your browser, so the photo stays on your device and nothing is
          uploaded.
        </p>

        <h2>Which noise filter should I use?</h2>
        <p>Picstea has five filters for noise:</p>
        <ul>
          <li>
            <strong>Reduce Noise…</strong> (Filter → Noise) is the general one for grainy photos. It
            smooths brightness noise and colour noise separately and sharpens a little at the end.
          </li>
          <li>
            <strong>Surface Blur…</strong> (Filter → Blur) averages each pixel only with neighbours
            of a similar colour, so flat areas go smooth and edges stay where they are.
          </li>
          <li>
            <strong>Despeckle</strong> (Filter → Noise) runs a small median everywhere except along
            strong edges. It has no settings.
          </li>
          <li>
            <strong>Median…</strong> (Filter → Noise) replaces each pixel with the median of the
            pixels around it, which removes single bright or dark specks.
          </li>
          <li>
            <strong>Dust &amp; Scratches…</strong> (Filter → Noise) changes only the pixels that
            differ from that median by more than a threshold. It is meant for dust on scans.
          </li>
        </ul>
        <p>
          For the night photo, Reduce Noise does most of the work and Surface Blur finishes the sky.
          Picstea&apos;s Camera Raw filter has no noise slider, so these filters are the place to
          go.
        </p>

        <h2>Should I keep the filter editable?</h2>
        <p>
          Noise reduction is easy to overdo, and I often notice only after looking at the whole
          picture. To come back to the settings later, select the photo layer and choose{" "}
          <strong>Layer → Smart Object → Convert to Smart Object</strong> first. Any filter you then
          pick becomes a smart filter: the dialog says &quot;Smart filter: you can change or remove
          it later.&quot;, and the filter appears in the Properties panel, where you can hide it,
          click its name to change the settings, reorder it or delete it. The{" "}
          <Link href="/docs/smart-objects-and-smart-filters">smart objects docs</Link> cover the
          rest.
        </p>
        <p>
          A smart filter always applies to the whole smart object, and a selection doesn&apos;t
          limit it. The sky step below needs a pixel layer, so for this photo I used{" "}
          <strong>Layer → Duplicate Layer</strong> and filtered the copy. Hiding the copy shows the
          original for comparison.
        </p>

        <h2>What do the Reduce Noise sliders do?</h2>
        <p>
          Choose <strong>Filter → Noise → Reduce Noise…</strong>. The dialog has four sliders and a{" "}
          <strong>Preview</strong> checkbox, and the canvas updates as you drag. Choose{" "}
          <strong>View → 100%</strong>
          (Cmd/Ctrl+1) first, since noise is hard to judge on a photo zoomed out to fit.
        </p>
        <ul>
          <li>
            <strong>Strength</strong> (0 to 10, default 6) sets how strongly the filter smooths. It
            uses an edge-preserving blur, so pixels are averaged with similar neighbours and the
            outlines of the cars and buildings hold up better than with a plain blur.
          </li>
          <li>
            <strong>Preserve details</strong> (0 to 100%, default 60%) gives back that share of the
            original pixels after smoothing. At 100% the smoothing has no effect, and at 0% you get
            all of it. On my photo 35% was about right.
          </li>
          <li>
            <strong>Reduce color noise</strong> (0 to 100%, default 45%) blurs only the colour and
            keeps each pixel&apos;s brightness, so the purple and green patches go away and the sky
            doesn&apos;t get softer. I went up to 70%.
          </li>
          <li>
            <strong>Sharpen details</strong> (0 to 100%, default 25%) runs an unsharp mask at the
            end to bring back some crispness. Keep it low, because sharpening also brings the grain
            back.
          </li>
        </ul>
        <p>
          Untick <strong>Preview</strong> to see the original for a moment, then tick it again. When
          it looks right, press <strong>OK</strong>. On a pixel layer the filter is one undo step,
          and <strong>Cancel</strong> puts the layer back as it was.
        </p>
        <p>
          Photoshop has a filter with the same name in the same place, Filter → Noise. GIMP&apos;s
          closest equivalent is <strong>Filters → Enhance → Noise Reduction…</strong>, which has a
          single Strength setting, so you can&apos;t treat colour noise on its own there. The{" "}
          <Link href="/gimp-alternative">GIMP comparison</Link> covers other differences.
        </p>

        <h2>How do I smooth only the sky?</h2>
        <p>
          Some grain was left in the sky after Reduce Noise, and pushing the filter harder would
          have softened the shop signs. A selection limits the next filter to the sky:
        </p>
        <ol>
          <li>
            Pick the <strong>Eyedropper</strong> (I) and click a typical spot in the sky. Its colour
            becomes the foreground colour.
          </li>
          <li>
            Choose <strong>Select → Color Range…</strong>. It starts from the foreground colour and
            shows the selection as marching ants while the dialog is open. Raise{" "}
            <strong>Fuzziness</strong> from its default of 40 until the whole sky is inside, then
            press <strong>OK</strong>.
          </li>
          <li>
            Choose <strong>Select → Modify → Feather…</strong> and enter a{" "}
            <strong>Feather radius (px)</strong> of 10 to 20. A soft edge keeps the smoothed sky
            from ending in a visible line along the rooftops.
          </li>
        </ol>
        <p>
          The <Link href="/docs/selections">selections guide</Link> has the other ways to select an
          area, such as the Magic Wand or the lasso tools.
        </p>

        <h2>What do Radius and Threshold do in Surface Blur?</h2>
        <p>
          With the sky selected, choose <strong>Filter → Blur → Surface Blur…</strong>. It has two
          settings:
        </p>
        <ul>
          <li>
            <strong>Radius</strong> (1 to 100 px, default 5) is how far the filter looks for
            neighbours. A larger radius gives a smoother result. At large values the filter samples
            fewer of the pixels in that area, so it doesn&apos;t slow down too much.
          </li>
          <li>
            <strong>Threshold</strong> (2 to 255 levels, default 15) is how different a neighbour
            can be and still count. Neighbours close in colour carry more weight, and those too far
            off are ignored, which is how edges survive. Raise it and more of the image gets blended
            together.
          </li>
        </ul>
        <p>
          For the sky I used a Radius of 8 and a Threshold of 12. Only the selected pixels change,
          and the feathered edge blends the filtered and unfiltered parts. To use the same settings
          on another layer, <strong>Filter → Last Filter</strong> (Cmd/Ctrl+Alt+F) repeats it on the
          active pixel layer.
        </p>

        <h2>When are Median and Dust &amp; Scratches better?</h2>
        <p>
          Reduce Noise and Surface Blur suit sensor grain, which covers the whole photo. Isolated
          specks, such as white dots on a scanned print or hot pixels in a long exposure, call for
          the median filters.
        </p>
        <p>
          <strong>Dust &amp; Scratches…</strong> has a <strong>Radius</strong> (1 to 100 px) and a{" "}
          <strong>Threshold</strong> (0 to 255 levels). Pixels that are further from the median of
          their area than the threshold are replaced with the median, and the rest are left alone.
          Start with a Radius of 1 or 2 px and raise the Threshold until the texture comes back
          while the specks stay gone. <strong>Median…</strong> has only a Radius and changes every
          pixel, so it softens more. GIMP puts its median filter under Filters → Blur → Median Blur,
          and it has more options, such as the shape of the area and a percentile setting.
        </p>
        <p>
          The post on{" "}
          <Link href="/blog/remove-halftone-dots-with-fourier-transform">
            removing halftone dots with the Fourier filters
          </Link>{" "}
          deals with the regular dot pattern of printed photos, which these filters don&apos;t
          handle well.
        </p>

        <h2>Questions people ask</h2>
        <h3>Why does my photo look plastic after noise reduction?</h3>
        <p>
          Too much smoothing removes real texture along with the grain. Raise{" "}
          <strong>Preserve details</strong> in Reduce Noise, or lower the <strong>Threshold</strong>{" "}
          in Surface Blur. Some leftover grain usually looks more natural than none.
        </p>
        <h3>Can I sharpen after reducing noise?</h3>
        <p>
          Yes, but gently, because sharpening makes grain visible again. Reduce Noise already has{" "}
          <strong>Sharpen details</strong>. For more control use Unsharp Mask, explained in the{" "}
          <Link href="/sharpen-image">sharpening guide</Link>.
        </p>
        <h3>Does the filter work on text or shape layers?</h3>
        <p>
          No. Filters work on pixel layers and smart objects. Convert a text or shape layer to a
          smart object first, or rasterize it. The <Link href="/docs/filters">filters docs</Link>{" "}
          list every filter in the menu.
        </p>
        <h3>How should I export the cleaned photo?</h3>
        <p>
          Use <strong>File → Export As…</strong>. A JPEG at a high quality setting keeps the result
          close to what you see. At low quality, JPEG compression adds its own blocky artefacts in
          smooth areas such as the sky.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and try Reduce Noise on your darkest photo.
        </p>
      </>
    ),
  },
  {
    slug: "add-a-lens-flare-picstea-vs-photoshop-gimp",
    title: "Add a lens flare: Picstea vs Photoshop and GIMP",
    description:
      "Add a lens flare to a sunset photo with Picstea's Lens Flare filter on its own layer, keep it editable, and see how Photoshop and GIMP handle the same job.",
    published: "2026-12-02",
    draft: false,
    body: () => (
      <>
        <p>
          To add a lens flare in Picstea, put it on a layer of its own: make a new layer, fill it
          with black, convert it to a smart object, choose{" "}
          <strong>Filter → Render → Lens Flare…</strong>, then set the layer&apos;s{" "}
          <strong>Blend</strong> to <strong>Screen</strong>. The black drops out and only the flare
          shows, and you can move it or change its brightness later without touching the photo.
          Photoshop has a Lens Flare filter in its Render group too, and GIMP has two under{" "}
          <strong>Filters → Light and Shadow</strong>.
        </p>
        <p>
          The example is a photo of a friend on a hill at sunset, with the sun just out of frame at
          the top left. The light is warm, but you can&apos;t tell where the sun is. A flare in that
          corner, with its ghosts running across the frame, shows it. The photo stays on your device
          the whole time: Picstea runs in the browser and nothing is uploaded.
        </p>
        <h2>What does the Lens Flare filter do?</h2>
        <p>
          It paints what happens when a bright light shines into a camera lens: a hot glow at the
          centre, a thin halo ring around it, and a row of small coloured discs, the ghosts, along
          the line from the light through the middle of the image. The light is added to the colours
          underneath, so it only ever brightens. The dialog has four settings:
        </p>
        <ul>
          <li>
            <strong>Brightness</strong>, from 10% to 300%, starting at 100%.
          </li>
          <li>
            <strong>Center X</strong> and <strong>Center Y</strong>, in percent of the layer, both
            starting at 30%. 0% and 0% is the top left corner.
          </li>
          <li>
            <strong>Lens type</strong>: <strong>50–300mm Zoom</strong>, <strong>35mm Prime</strong>,{" "}
            <strong>105mm Prime</strong> or <strong>Movie Prime</strong>. Each one draws the halo
            ring at a different size, and <strong>105mm Prime</strong> draws three ghosts where the
            others draw five.
          </li>
        </ul>
        <p>
          You set the centre with the two sliders or number boxes. There is no click-to-place on the
          canvas, but with <strong>Preview</strong> ticked the flare moves on the canvas as you
          drag, so it&apos;s quick to line up with the sun.
        </p>
        <h2>Why put the flare on its own layer?</h2>
        <p>
          You can run Lens Flare straight on the photo. Select its layer, choose the filter, press{" "}
          <strong>OK</strong>, and it&apos;s one undo step. The flare is then baked into the pixels.
          If it&apos;s too strong tomorrow, or you crop the photo and the flare needs to move, you
          have to undo or start over.
        </p>
        <p>
          On a separate layer you can lower the opacity, mask the flare off a face, or delete it.
          Picstea&apos;s filters only run on a layer with pixels in it, and a new empty layer shows
          &quot;This layer is empty. Paint or place an image on it first.&quot;, so the layer is
          filled with black first. Screen blending leaves black areas with no effect, so only the
          light shows.
        </p>
        <h2>How do I add the flare step by step?</h2>
        <ol>
          <li>
            Open the photo in <EditorLink>the Picstea editor</EditorLink>.
          </li>
          <li>
            Choose <strong>Layer → New → New Layer</strong> (Cmd/Ctrl+Shift+N). The new layer sits
            above the photo.
          </li>
          <li>
            Press D to reset the colours, which makes the foreground black. Choose{" "}
            <strong>Select → All</strong> (Cmd/Ctrl+A), then{" "}
            <strong>Edit → Fill with Foreground</strong>. Fill needs a selection, which is why
            Select All comes first. Then <strong>Select → Deselect</strong> (Cmd/Ctrl+D).
          </li>
          <li>
            Choose <strong>Layer → Smart Object → Convert to Smart Object</strong>. Any filter you
            add from now on becomes a smart filter.
          </li>
          <li>
            Choose <strong>Filter → Render → Lens Flare…</strong>. The canvas is black apart from
            the flare for now, which is fine. Drag <strong>Center X</strong> and{" "}
            <strong>Center Y</strong> until the glow sits where the sun would be; for a sun just out
            of frame at the top left, try values close to 0. Pick a <strong>Lens type</strong> and
            press <strong>OK</strong>.
          </li>
          <li>
            In the <strong>Properties</strong> panel, set <strong>Blend</strong> to{" "}
            <strong>Screen</strong>. The photo comes back with the flare on top.
          </li>
        </ol>
        <p>
          The flare is often too bright at first. Lower the layer&apos;s <strong>Opacity</strong> in
          the Properties panel, or reopen the filter and lower <strong>Brightness</strong>.
        </p>
        <h2>How do I change the flare later?</h2>
        <p>
          Select the flare layer. The Properties panel lists <strong>Lens Flare</strong> under{" "}
          <strong>Smart filters</strong>. Click its name to open the dialog with the settings you
          used, change them and press OK. The checkbox next to the name hides the flare without
          deleting it, which is a quick way to compare the photo with and without it. The{" "}
          <Link href="/docs/smart-objects-and-smart-filters">
            smart objects and smart filters docs
          </Link>{" "}
          cover the other buttons in that list.
        </p>
        <p>
          A flare glow across someone&apos;s face rarely looks good. Choose{" "}
          <strong>Layer → Raster Mask → Add Layer Mask</strong> on the flare layer, click the mask
          thumbnail in the Layers panel and paint with a soft black brush over the face. Grey lowers
          the flare partly. How masks work is in the{" "}
          <Link href="/docs/layers-groups-and-masks">layers, groups and masks docs</Link>.
        </p>
        <h2>Can I add colour fringing too?</h2>
        <p>
          Cheap lenses often show colour fringes near the edges of the frame, and a little of it
          goes well with a flare. <strong>Filter → Stylize → Chromatic Aberration…</strong> does
          this on the photo layer. It shifts the red and blue channels apart by{" "}
          <strong>Amount</strong>, from 0 to 100 px, starting at 4. In <strong>Radial</strong> mode
          the shift grows from the middle of the layer outwards, as it does with a real lens; in{" "}
          <strong>Linear</strong> mode it goes the same way everywhere, set by{" "}
          <strong>Angle</strong>. Two or three pixels is plenty on a phone photo. Convert the photo
          to a smart object first if you want to tune it later as well.
        </p>
        <p>
          The other Render and Stylize filters are listed on the{" "}
          <Link href="/docs/filters">filters docs page</Link>.
        </p>
        <h2>How does Photoshop compare?</h2>
        <p>
          Adobe&apos;s filter reference lists Lens Flare in Photoshop&apos;s Render group, next to
          Clouds, Difference Clouds, Fibers and Lighting Effects, and describes it as simulating
          bright light refracting in a camera lens. The two Render groups differ in a few ways:
        </p>
        <ul>
          <li>
            Photoshop&apos;s Render group has <strong>Lighting Effects</strong>. Picstea&apos;s
            Render submenu has Clouds, Difference Clouds, Fibers and Lens Flare, and no Lighting
            Effects.
          </li>
          <li>
            Adobe says Photoshop&apos;s Clouds and Fibers use the foreground and background colours.
            Picstea&apos;s always use black and white, so a smart filter, Last Filter or a recorded
            action gives the same result every time.
          </li>
          <li>
            Picstea is free and runs in a browser tab with nothing to install. The{" "}
            <Link href="/photoshop-alternative">Picstea vs Photoshop</Link> page goes through the
            rest.
          </li>
        </ul>
        <h2>How does GIMP compare?</h2>
        <p>
          GIMP has two flare filters, both under <strong>Filters → Light and Shadow</strong>:
        </p>
        <ul>
          <li>
            <strong>Lens Flare</strong> is the simple one. Its settings are an X and Y position as a
            ratio of the image size, and the position can be outside the canvas, which suits a sun
            just out of frame. Picstea&apos;s Center X and Center Y stop at 0% and 100%.
          </li>
          <li>
            <strong>Gradient Flare…</strong> goes much further. You set the centre by typing or by
            clicking in the preview, and there are radius, rotation, hue rotation and a vector for
            the second flares, plus an editor for building your own flares from glow, rays and
            second flares. Picstea has nothing like it.
          </li>
        </ul>
        <p>
          If you want a flare designed from scratch, GIMP&apos;s Gradient Flare is the better tool.
          For a quick, editable flare on a photo on a computer where you can&apos;t install
          anything, Picstea does the job. The <Link href="/gimp-alternative">Picstea vs GIMP</Link>{" "}
          page compares the two editors in general.
        </p>
        <h2>Questions people ask</h2>
        <h3>Can I put the flare outside the picture?</h3>
        <p>
          Not exactly. Center X and Center Y go from 0% to 100% of the layer. You can make the flare
          layer bigger than the canvas with <strong>Edit → Free Transform</strong> (Cmd/Ctrl+T)
          after adding the filter, and the smart object redraws at the new size, or set the centre
          to 0% so the glow sits on the edge.
        </p>
        <h3>Why is my canvas black after adding the filter?</h3>
        <p>
          The flare layer is still in Normal blend mode. Set <strong>Blend</strong> to{" "}
          <strong>Screen</strong> in the Properties panel and the photo shows through.
        </p>
        <h3>Will the flare stay editable if I save?</h3>
        <p>
          Yes in a <code>.picstea</code> project, which keeps smart objects and their smart filters.
          A PNG, JPEG or WebP export is a flat picture. For what a PSD export keeps, see the{" "}
          <Link href="/docs/file-formats">file formats docs</Link>.
        </p>
        <h3>Can I add several flares?</h3>
        <p>
          Yes. Duplicate the flare layer with <strong>Duplicate Layer</strong> (Cmd/Ctrl+J), click
          the copy&apos;s Lens Flare entry and move its centre. Each copy keeps its own settings.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and try a flare on one of your own sunset photos.
        </p>
      </>
    ),
  },
  {
    slug: "make-neon-text-with-layer-styles",
    title: "Make neon text with glow layer styles",
    description:
      "Make glowing neon sign text in your browser with Picstea: apply the built-in Neon style, tune Outer and Inner Glow, widen the halo and save your own style.",
    published: "2026-12-03",
    draft: false,
    body: () => (
      <>
        <p>
          To make neon text in Picstea, type your words with the Type tool, double-click the text
          layer, click <strong>Styles</strong> at the top of the Layer Style dialog and pick{" "}
          <strong>Neon</strong>. That gives you a cyan tube with a glow around it. From there you
          change the colours in <strong>Color Overlay</strong> and <strong>Outer Glow</strong>, make
          the halo wider with a few glow-coloured drop shadows, and save the result with{" "}
          <strong>New Style…</strong> so the next sign takes one click. The text stays editable the
          whole time.
        </p>
        <p>
          The example here is a pink &quot;open late&quot; sign for a café&apos;s social post, on a
          dark background. Everything happens in your browser tab, and the image stays on your
          device; nothing is uploaded.
        </p>
        <h2>How do I set up the text?</h2>
        <ol>
          <li>
            Open <EditorLink>the Picstea editor</EditorLink> and choose <strong>File → New…</strong>
            . Pick a size and set <strong>Background</strong> to <strong>Black</strong>.
          </li>
          <li>
            Press T for the Type tool, click on the canvas and type the words. Press Enter for a new
            line.
          </li>
          <li>
            With the text selected, open <strong>Window → Character</strong> and choose a font and a
            large size. A rounded script such as <strong>Pacifico</strong>, one of the Google Fonts
            that ship with Picstea, looks like bent glass tubing. Bold sans fonts such as{" "}
            <strong>Bebas Neue</strong> suit a bar sign. Any colour is fine for now, because the
            style will paint over it.
          </li>
        </ol>
        <p>
          More on text boxes, fonts and the Character panel is on the{" "}
          <Link href="/add-text-to-photo">add text to a photo</Link> page.
        </p>
        <h2>What does the built-in Neon style do?</h2>
        <p>
          Double-click the text layer in the Layers panel, or choose{" "}
          <strong>Layer → Layer Style → Blending Options…</strong>. Click <strong>Styles</strong> at
          the top of the list on the left, then click <strong>Neon</strong>. Applying a style
          replaces whatever effects the layer had before. Neon turns on three effects:
        </p>
        <ul>
          <li>
            <strong>Color Overlay</strong> in a dark cyan (<code>#0891b2</code>), which paints the
            letters themselves.
          </li>
          <li>
            <strong>Inner Glow</strong> in white, 4 px, which brightens the inside of the letters
            from their edges.
          </li>
          <li>
            <strong>Outer Glow</strong> in a light cyan (<code>#22d3ee</code>), 18 px at 90%
            opacity, which is the light spilling onto the wall.
          </li>
        </ul>
        <p>
          The other built-in styles are Soft shadow, Outline, Embossed, Pressed in, Gold and Glass.
          The full dialog is covered in the{" "}
          <Link href="/docs/layers-groups-and-masks">layers, groups and masks docs</Link>.
        </p>
        <h2>How do I change the neon colour?</h2>
        <p>For the pink sign, change two colours:</p>
        <ol>
          <li>
            Click <strong>Color Overlay</strong> in the list and pick a deep pink for the letters.
          </li>
          <li>
            Click <strong>Outer Glow</strong>. Under <strong>Structure</strong>, leave{" "}
            <strong>Fill</strong> on <strong>Color</strong> and pick a lighter pink. The glow is a
            little brighter than the tube, as real neon light is.
          </li>
        </ol>
        <p>Outer Glow has more settings, listed here in the dialog&apos;s order:</p>
        <ul>
          <li>
            <strong>Blend Mode</strong> starts on Screen, which only brightens. That is why neon
            looks good on dark backgrounds and faint on white ones.
          </li>
          <li>
            <strong>Opacity</strong> and <strong>Noise</strong>. A little noise makes the glow look
            grainy, like a photo of a real sign.
          </li>
          <li>
            <strong>Fill</strong> can be <strong>Gradient</strong> instead of a colour. The gradient
            runs from the edge of the letters outwards, and <strong>Reverse</strong> flips it.
          </li>
          <li>
            Under <strong>Elements</strong>, <strong>Technique</strong> (<strong>Softer</strong> or{" "}
            <strong>Precise</strong>), <strong>Spread</strong>, which makes the start of the glow
            solid, and <strong>Size</strong>, up to 250 px.
          </li>
          <li>
            Under <strong>Quality</strong>, a contour, <strong>Range</strong> and{" "}
            <strong>Jitter</strong>, which varies the colours of a gradient glow.
          </li>
        </ul>
        <h2>How do I make the tube look lit from inside?</h2>
        <p>
          Click <strong>Inner Glow</strong>. It has the same settings as Outer Glow, with{" "}
          <strong>Choke</strong> in place of Spread and one extra choice, <strong>Source</strong>.
          On <strong>Edge</strong>, the white glows in from the outline of each letter. Switch it to{" "}
          <strong>Center</strong> and the middle of each stroke turns white, with the pink at the
          edges, like a hot glass tube. Raise <strong>Size</strong> until the white line runs along
          each letter without filling it.
        </p>
        <h2>How do I make the glow wider?</h2>
        <p>
          A layer has only one Outer Glow. Real signs throw light a long way, and one 18 px glow can
          look thin on a big canvas. You can raise Size, but a wide glow on its own looks washed
          out. Stack a few soft glows instead. Drop Shadow can have up to ten copies, and with no
          offset it works as an extra glow:
        </p>
        <ol>
          <li>
            Turn on <strong>Drop Shadow</strong>. Set <strong>Blend Mode</strong> to{" "}
            <strong>Screen</strong>, the colour next to it to the same pink as the glow, and{" "}
            <strong>Distance</strong> to 0.
          </li>
          <li>
            Set <strong>Size</strong> to about 40 px and <strong>Opacity</strong> to about 60%.
          </li>
          <li>
            Press the + next to Drop Shadow (<strong>Add another Drop Shadow</strong>) and give the
            copy a bigger Size, around 100 px, and a lower Opacity. Add a third if the canvas is
            large.
          </li>
        </ol>
        <p>
          The small glow hugs the letters and the big ones light up the wall. The arrows under the
          list reorder the copies, and the dialog applies everything as one undo step when you press{" "}
          <strong>OK</strong>.
        </p>
        <h2>Can I make outline neon instead of filled letters?</h2>
        <p>
          Yes. Many real signs are a single tube that traces each letter. Turn off Color Overlay and
          turn on <strong>Stroke</strong>: set <strong>Size</strong> to 3 or 4 px,{" "}
          <strong>Position</strong> to <strong>Center</strong> and the colour to pink. Then open{" "}
          <strong>Blending Options</strong> and set <strong>Fill Opacity</strong> to 0. As the
          dialog says, Fill fades the layer&apos;s pixels but not its effects, so the letters vanish
          and the stroke and glows stay. This works best with a thin font.
        </p>
        <h2>How do I save the style for the next sign?</h2>
        <p>
          Press <strong>New Style…</strong> at the bottom of the dialog, type a name such as
          &quot;Pink neon&quot; and press <strong>Save style</strong>. It now shows on the Styles
          page after the built-in ones. For the second line of the sign, or next week&apos;s post,
          select the text layer, open the dialog and click your style. If you used Fill Opacity for
          outline neon, the saved style keeps that too.
        </p>
        <p>
          Saved styles stay in this browser. A different browser or computer won&apos;t have them,
          and clearing the site&apos;s data removes them. The{" "}
          <Link href="/docs/privacy-and-storage">privacy and storage docs</Link> list what Picstea
          keeps and where.
        </p>
        <h2>How do I export the sign?</h2>
        <p>
          Choose <strong>File → Export As…</strong> and pick PNG, JPEG or WebP for the social post.
          To keep working on it later, use <strong>File → Save Project As…</strong>, which writes a{" "}
          <code>.picstea</code> file with the text and style still editable.
        </p>
        <p>
          A PSD export keeps the text as editable Photoshop text and the effects as an editable
          Photoshop layer style, as long as the style has no Pattern Overlay and no bevel Texture.
          With either of those, the text is turned into pixels and Picstea shows a notice. The{" "}
          <Link href="/docs/file-formats">file formats docs</Link> cover the rest.
        </p>
        <h2>How does this compare with Canva?</h2>
        <p>
          Canva has a ready-made Neon text effect. Its help pages say to select the text, click{" "}
          <strong>Effects</strong> and choose Neon, then set its intensity. That is quicker for a
          one-off. Canva also notes that Neon may only show the first colour of a gradient and
          suggests solid colours for it. In Picstea you build the look from separate effects, so you
          can control the tube, the inner light and each layer of the glow, use a gradient glow, and
          save the whole thing as a style. Picstea needs no account. The{" "}
          <Link href="/canva-alternative">Picstea vs Canva</Link> page compares the two in general.
        </p>
        <h2>Questions people ask</h2>
        <h3>Why does my neon look dull on a white background?</h3>
        <p>
          The glows use the Screen blend mode, which can only brighten, and white can&apos;t get any
          brighter. Put the text on a dark background, or set the glow&apos;s Blend Mode to Normal
          if the design has to be light.
        </p>
        <h3>Can I add two Outer Glows to one layer?</h3>
        <p>
          No, a layer has one Outer Glow and one Inner Glow. Use Drop Shadow copies at Distance 0
          for the extra glows, as above, or duplicate the text layer with Cmd/Ctrl+J and give the
          copy its own style.
        </p>
        <h3>Does the text stay editable after I add the style?</h3>
        <p>
          Yes. Click the text with the Type tool to change the words, and the style follows the new
          letters. Layer effects are drawn live and never baked in unless you choose{" "}
          <strong>Layer → Layer Style → Rasterize Layer Style</strong>.
        </p>
        <h3>Can I put neon text on a photo?</h3>
        <p>
          Yes. Open the photo, add the text on top and apply the style. It works best on night shots
          or dark walls, for the same reason as above.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and make your own sign.
        </p>
      </>
    ),
  },
  {
    slug: "channel-mixer-explained",
    title: "Channel Mixer explained, with settings to try",
    description:
      "What the Channel Mixer adjustment layer does in Picstea: custom black and white, swapped colours, cast fixes and tints, and how Photoshop and GIMP compare.",
    published: "2026-12-04",
    draft: false,
    body: () => (
      <>
        <p>
          The Channel Mixer rebuilds each colour channel of a photo from a mix of the red, green and
          blue channels you set yourself. In Picstea you add it with{" "}
          <strong>Layer → New Adjustment Layer → Channel Mixer…</strong> and then drag four sliders
          per channel in the Properties panel. You can use it for a black and white conversion where
          you decide how bright each colour turns out, for swapping colours (a blue sky turns
          orange), for taking out a colour cast, and for tinting. It is an adjustment layer, so the
          photo underneath never changes and you can tweak or delete it later.
        </p>
        <p>
          The example below is an autumn landscape: orange trees, green grass and a pale blue sky.
          It all runs in your browser, and the photo stays on your device. Nothing is uploaded.
        </p>
        <h2>What does the Channel Mixer actually calculate?</h2>
        <p>
          Every pixel has a red, a green and a blue value from 0 to 255. For each output channel the
          mixer takes a percentage of each of the three source channels, adds them up, and adds a{" "}
          <strong>Constant</strong>. In Picstea the new red value is:
        </p>
        <p>
          <code>red × Red% + green × Green% + blue × Blue% + 255 × Constant%</code>
        </p>
        <p>
          The green and blue outputs work the same way with their own sliders, and results are
          clipped to 0 to 255. A new Channel Mixer starts at the identity: the red output takes 100%
          of red and 0% of the others, and likewise for green and blue, so the image looks
          unchanged. Each slider runs from -200% to 200%, including Constant. At 100%, Constant adds
          a full 255 and the channel goes white.
        </p>
        <p>
          If the three source sliders of a channel add up to 100%, that channel keeps roughly its
          brightness. Above 100% it gets brighter and highlights start to clip, below 100% it gets
          darker. Picstea doesn&apos;t show a running total, so add the numbers up in your head.
        </p>
        <h2>How do I add it and find the sliders?</h2>
        <ol>
          <li>
            Open the photo in <EditorLink>the Picstea editor</EditorLink>.
          </li>
          <li>
            Choose <strong>Layer → New Adjustment Layer → Channel Mixer…</strong>.{" "}
            <strong>Image → Adjustments → Channel Mixer…</strong> does the same thing and also adds
            an adjustment layer.
          </li>
          <li>
            The new layer is selected, and the Properties panel shows{" "}
            <strong>Output channel</strong> (Red, Green, Blue), the <strong>Red</strong>,{" "}
            <strong>Green</strong>, <strong>Blue</strong> and <strong>Constant</strong> sliders for
            that output, and a <strong>Monochrome</strong> toggle.
          </li>
        </ol>
        <p>
          The layer affects everything below it (see the{" "}
          <Link href="/docs/layers-groups-and-masks">layers docs</Link>).
        </p>
        <h2>How do I make a black and white version with my own mix?</h2>
        <p>
          Turn on <strong>Monochrome</strong>. The panel reads <strong>Output: Gray</strong> and one
          set of sliders feeds all three channels. Because the defaults are Red 100%, Green 0%, Blue
          0%, the first thing you see is the red channel on its own.
        </p>
        <p>
          In this landscape the orange trees are bright in the red channel and the sky is dark in
          it, so red alone gives glowing trees under a heavy sky. Some starting points for this
          photo:
        </p>
        <ul>
          <li>
            <strong>Red 40%, Green 40%, Blue 20%</strong> (total 100%): an even conversion with no
            colour favoured much.
          </li>
          <li>
            <strong>Red 70%, Green 30%, Blue 0%</strong>: lighter trees, darker sky, the look of a
            red filter on black and white film.
          </li>
          <li>
            <strong>Red 100%, Green 20%, Blue -20%</strong>: a dramatic, almost black sky. The
            negative blue darkens anything that is mostly blue.
          </li>
          <li>
            <strong>Red 10%, Green 80%, Blue 10%</strong>: brighter grass and leaves, with more
            separation between greens.
          </li>
        </ul>
        <p>
          Treat these as starting points. Picstea has no preset menu for the Channel Mixer. If the
          overall result is too dark or too light, nudge <strong>Constant</strong> by a few percent.
          Pushing the total far past 100% clips the highlights.
        </p>
        <p>
          Picstea also has a <strong>Black &amp; White</strong> adjustment layer. It uses fixed
          weights (about 30% red, 59% green and 11% blue) and has no sliders. The{" "}
          <Link href="/black-and-white-photo">black and white photo guide</Link> covers it and the
          contrast tips that go with it.
        </p>
        <h2>How do I swap colours for a false-colour look?</h2>
        <p>
          With Monochrome off, each output channel has its own sliders. The quickest thing to try is
          swapping two channels:
        </p>
        <ol>
          <li>
            Set <strong>Output channel</strong> to <strong>Red</strong>. Set Red to 0% and Blue to
            100%.
          </li>
          <li>
            Switch <strong>Output channel</strong> to <strong>Blue</strong>. Set Red to 100% and
            Blue to 0%.
          </li>
        </ol>
        <p>
          The pale blue sky turns a warm peach, the orange trees go blue, and the grass stays green.
          Swap green and blue instead for purple grass and pink trees.
        </p>
        <h2>Can it fix a colour cast?</h2>
        <p>
          Yes, for casts that affect the whole photo. If the landscape came out slightly green, pick{" "}
          <strong>Output channel → Green</strong> and lower the Green slider to around 95%, or set{" "}
          <strong>Constant</strong> to a small negative value such as -3%, which takes about 8
          levels off the green channel everywhere.
        </p>
        <p>
          To check the result, use the <strong>Color Sampler</strong>. Hold or right-click the
          Eyedropper in the toolbar and choose Color Sampler, or press Shift+I until it comes up.
          Click something that should be neutral, like a grey rock or a white cloud; you can place
          up to four points. The options bar lists their R, G and B values while you move the
          sliders, and when the three are close to equal, the cast is gone. For casts that differ
          between shadows and highlights,{" "}
          <Link href="/blog/vibrance-color-balance-gradient-map-and-more">Color Balance</Link> is
          usually easier.
        </p>
        <h2>How do I tint a black and white photo?</h2>
        <p>
          Monochrome uses the red output&apos;s sliders, so when you turn it off, red keeps your
          grey mix and green and blue go back to their own settings. To tint, copy the same three
          numbers into the green and blue outputs, which makes the image grey again with separate
          outputs. Then raise Constant a little on red and lower it on blue for a warm, sepia-like
          tone, or the reverse for a cold one.
        </p>
        <h2>How do I apply it to only part of the photo?</h2>
        <p>
          Select the area first, for example the sky with the Magic Wand, then add the Channel Mixer
          layer. With the adjustment layer active, choose{" "}
          <strong>Layer → Raster Mask → Add Layer Mask</strong>. With a selection active, the new
          mask is made from the selection, so the mix only touches the sky. You can paint on the
          mask in black and white to refine it. To limit the mixer to a single layer instead of
          everything below, use <strong>Layer → Create Clipping Mask</strong>.
        </p>
        <h2>How does it compare with Photoshop and GIMP?</h2>
        <p>
          In Photoshop, the Channel Mixer is also added from{" "}
          <strong>Layer &gt; New Adjustment Layer &gt; Channel Mixer</strong> and has the same
          Output Channel, Monochrome and Constant controls, with Constant running from -200% to
          +200%. Photoshop adds two things Picstea doesn&apos;t have: a Preset menu with six black
          and white filters (Infrared, Blue, Green, Orange, Red and Yellow Filter) and a Total
          readout that shows a warning icon when the source channels go over 100%.
        </p>
        <p>
          In GIMP, <strong>Colors → Components → Channel Mixer…</strong> mixes the RGB channels with
          sliders from -2 to 2 and has a Preserve luminosity option. Black and white mixing is a
          separate filter, <strong>Colors → Components → Mono Mixer…</strong>, with multipliers from
          -5 to 5. Picstea keeps both jobs in one adjustment layer and has no Preserve luminosity
          option.
        </p>
        <p>
          A Channel Mixer layer survives a PSD round trip: Picstea reads it from Photoshop files and
          writes it back as an editable Channel Mixer when you choose{" "}
          <strong>File → Export As… → PSD</strong>. The{" "}
          <Link href="/photoshop-alternative">Picstea vs Photoshop</Link> and{" "}
          <Link href="/gimp-alternative">Picstea vs GIMP</Link> pages compare the tools more
          broadly.
        </p>
        <h2>Questions people ask</h2>
        <h3>Why did my image turn white or very bright?</h3>
        <p>
          The source sliders of a channel probably add up to well over 100%, or Constant is
          positive. Bring the total back towards 100% and set Constant near 0.
        </p>
        <h3>Is there a Total or a preset menu like in Photoshop?</h3>
        <p>
          No. Picstea shows each slider&apos;s percentage but no total and no presets. The numbers
          in this post are a place to start.
        </p>
        <h3>Can I use the same mix on a folder of photos?</h3>
        <p>
          Yes. Adjustment layers are recorded in actions with the settings they have when you stop
          recording, and an action can run over up to 200 files in a batch. The{" "}
          <Link href="/docs/actions-batch-colours-and-history">actions and batch docs</Link> show
          how.
        </p>

        <p>
          <EditorLink>Open Picstea</EditorLink> and try a mix on one of your own photos.
        </p>
      </>
    ),
  },
  {
    slug: "fix-lens-distortion-picstea-vs-photoshop-gimp",
    title: "Fix lens distortion: Picstea vs Photoshop, GIMP",
    description:
      "Straighten bowed walls, colour fringes and dark corners from a wide-angle phone photo with Lens Correction in Picstea, and see how Photoshop and GIMP do it.",
    published: "2026-12-06",
    draft: false,
    body: () => (
      <>
        <p>
          To fix lens distortion in Picstea, convert the photo to a smart object, choose{" "}
          <strong>Filter → Lens Correction…</strong> and move <strong>Remove distortion</strong>{" "}
          until straight lines near the edges look straight again. Positive values pull in the
          outward bulge of a wide-angle lens (barrel distortion), and negative values fix lines that
          bend inwards (pincushion). The same dialog fixes colour fringes, dark corners and a slight
          tilt. Photoshop has a filter with the same name and an automatic mode that reads your lens
          from the photo&apos;s metadata. GIMP does it with{" "}
          <strong>Filters → Distorts → Lens Distortion…</strong>. Picstea has no automatic mode, so
          you set everything by eye.
        </p>
        <p>
          The example is a living-room photo for a flat listing, taken with a phone&apos;s 0.5×
          ultra-wide camera so the whole room fits. The door frame on the left and the bookshelf on
          the right bow outwards, the window frame has a thin coloured edge, the corners are dark,
          and because the phone was tipped up a little, the walls lean in towards the ceiling.
          Everything below happens in your browser; the photo stays on your device and nothing is
          uploaded.
        </p>
        <h2>How do I set the photo up so I can change the fix later?</h2>
        <ol>
          <li>
            Open <EditorLink>the Picstea editor</EditorLink> and drop the photo in. iPhone HEIC
            photos open too.
          </li>
          <li>
            Choose <strong>Layer → Smart Object → Convert to Smart Object</strong>.
          </li>
        </ol>
        <p>
          On a pixel layer, a filter changes the pixels for good. On a smart object it becomes a
          smart filter: it is listed in the Properties panel, and you can click it to change the
          settings, hide it or delete it. Distortion is easier to judge once the other fixes are in,
          so you will probably come back to it. The{" "}
          <Link href="/docs/smart-objects-and-smart-filters">smart objects docs</Link> cover the
          details.
        </p>
        <h2>How do I straighten the bowed lines?</h2>
        <p>
          Choose <strong>Filter → Lens Correction…</strong>. The canvas shows a live preview, and
          the <strong>Preview</strong> check box lets you flip between before and after. To judge a
          line properly, drag a guide out of the ruler (<strong>View → Show → Rulers</strong>,
          Cmd/Ctrl+R) and park it next to the door frame first.
        </p>
        <p>
          Move <strong>Remove distortion</strong> to the right a little at a time. The slider goes
          from -100 to 100. The correction grows quickly with the distance from the centre, so the
          middle of the room barely changes and the edges change most. For the ultra-wide shot, stop
          when the door frame runs parallel to the guide.
        </p>
        <p>
          Removing barrel distortion stretches the edges outwards, so a strip around the frame is
          pushed out of the picture. To get it back, lower <strong>Scale</strong> (50% to 200%)
          below 100%. The picture shrinks and the area it no longer covers becomes transparent,
          which you crop away at the end. Picstea doesn&apos;t fill them with colour.
        </p>
        <h2>How do I remove the coloured fringe?</h2>
        <p>
          Zoom in to 100% or more on the window frame, where bright sky meets a dark frame. A fringe
          there comes from the lens bending red, green and blue light by slightly different amounts,
          so the three colours don&apos;t line up at the edges of the frame. The dialog has two
          sliders for it:
        </p>
        <ul>
          <li>
            <strong>Fix red/cyan fringe</strong> makes the red channel slightly bigger or smaller
            than the green one.
          </li>
          <li>
            <strong>Fix blue/yellow fringe</strong> does the same for the blue channel.
          </li>
        </ul>
        <p>
          Both go from -100 to 100, and at the ends the channel is scaled by 5%, which is a lot on a
          large photo. Small values usually do it. Try each direction and keep the cleaner one. The
          correction is strongest at the edges of the frame and has no effect at the centre, the
          same as the fringe itself.
        </p>
        <h2>How do I brighten the dark corners?</h2>
        <p>
          Move <strong>Vignette amount</strong> to the right to lighten the corners; to the left
          darkens them. <strong>Vignette midpoint</strong> (0 to 100, default 50) sets how far from
          the corners the change reaches: higher values keep it closer to the edges.
        </p>
        <h2>Can I fix a crooked horizon in the same dialog?</h2>
        <p>
          Yes, with <strong>Angle</strong> (-180° to 180°). To measure the angle, use the Ruler
          before you open the dialog. Press I for the Eyedropper, then Shift+I until the{" "}
          <strong>Ruler</strong> is active, or right-click the Eyedropper button and choose it from
          the flyout. Drag along a line that should be level, such as the top of the skirting board.
          The options bar shows the angle as <strong>A</strong>; a line that rises to the right
          reads as a positive angle, and typing that number into the dialog&apos;s Angle setting
          levels it. Rotating leaves transparent corners too.
        </p>
        <p>
          Click <strong>OK</strong> when the room looks right.
        </p>
        <h2>How do I fix walls that lean inwards?</h2>
        <p>
          Lens Correction in Picstea has no perspective sliders, so this is a separate step. With
          the smart object still selected, choose <strong>Edit → Transform → Perspective</strong>.
          Drag one of the top corner handles outwards; the other top corner moves the mirror way, so
          the top of the picture widens evenly. Stop when the door frame and the bookshelf are
          upright, then press Enter (Esc cancels).
        </p>
        <p>
          The smart object keeps the perspective as a setting, so choosing the command again starts
          from where you left off, and Picstea applies the smart filters first and the perspective
          after them. Widening the top also pushes part of the ceiling out of the frame. The{" "}
          <Link href="/docs/transform-warp-and-crop">transform and crop docs</Link> list the other
          options, including Skew and Distort.
        </p>
        <h2>How do I finish and export?</h2>
        <ol>
          <li>
            Press C for the <strong>Crop</strong> tool, drag a frame inside the transparent edges
            and press Enter.
          </li>
          <li>
            Choose <strong>Image → Auto Contrast</strong>. It stretches all three colour channels
            together, so the colour balance stays the same, and ignores the darkest and lightest
            0.1% of pixels. It is added as a Levels adjustment layer named &quot;Auto
            Contrast&quot;, which you can lower in opacity or delete.
          </li>
          <li>
            Choose <strong>File → Export As…</strong> and save a JPEG for the listing.
          </li>
        </ol>
        <h2>How do Photoshop and GIMP do this?</h2>
        <p>
          Photoshop&apos;s <strong>Filter → Lens Correction</strong> has an Auto Correction tab that
          picks a lens profile from the photo&apos;s metadata and corrects geometric distortion,
          chromatic aberration and vignetting from it. That needs EXIF data naming the camera and
          lens, and a matching profile. Its Custom tab has the same kind of manual controls: Remove
          Distortion, Fix Red/Cyan Fringe, Fix Blue/Yellow Fringe, Vignette Amount and Midpoint,
          plus Vertical and Horizontal Perspective sliders, which Picstea leaves to Edit →
          Transform. Photoshop can also fill the blank edges through its Edge menu or scale the
          image to hide them.
        </p>
        <p>
          GIMP&apos;s <strong>Filters → Distorts → Lens Distortion…</strong> simulates a lens, with{" "}
          <strong>Main</strong> and <strong>Edge</strong> amounts for the curve,{" "}
          <strong>Zoom</strong>, <strong>Shift X</strong> and <strong>Shift Y</strong> for an
          off-centre lens, <strong>Brighten</strong> for vignetting, and a background colour for the
          area outside the image. Its documentation doesn&apos;t mention a fringe fix or lens
          profiles. For corners on their own, GIMP has{" "}
          <strong>Filters → Light and Shadow → Vignette…</strong>.
        </p>
        <p>
          If your camera and lens are in Photoshop&apos;s profile list, its automatic correction is
          quicker than setting sliders by eye. For a phone photo you need to fix on a computer where
          you can&apos;t install anything, Picstea does the job for free, and the settings stay
          editable. The <Link href="/photoshop-alternative">Picstea vs Photoshop</Link> and{" "}
          <Link href="/gimp-alternative">Picstea vs GIMP</Link> pages compare the editors more
          broadly.
        </p>
        <h2>Questions people ask</h2>
        <h3>Does Picstea read my lens from the photo?</h3>
        <p>
          No. Lens Correction has no lens profiles and no automatic mode. You set every slider by
          eye, and the settings stay editable on a smart object.
        </p>
        <h3>Why are the edges transparent after the correction?</h3>
        <p>
          A Scale below 100%, an Angle other than 0° or a negative Remove distortion leaves parts of
          the frame with nothing to show, and Picstea makes them transparent. Crop them away, or put
          a layer underneath if you want a colour there.
        </p>
        <h3>Can I fix several photos from the same phone the same way?</h3>
        <p>
          Filters can be recorded in actions, and an action can run over up to 200 files in a batch.
          See the <Link href="/docs/actions-batch-colours-and-history">actions and batch docs</Link>
          .
        </p>
        <h3>Will the correction stay editable in the file I save?</h3>
        <p>
          In a <code>.picstea</code> project, yes. JPEG, PNG and WebP exports are flat. The{" "}
          <Link href="/docs/file-formats">file formats docs</Link> say what a PSD export keeps.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and try Lens Correction on one of your own
          wide-angle photos.
        </p>
      </>
    ),
  },
  {
    slug: "make-a-zoom-burst-effect-with-radial-blur",
    title: "Make a zoom burst effect with Radial Blur",
    description:
      "Make a zoom burst photo in Picstea: Radial Blur in Zoom mode as an editable smart filter, a sharp subject through a feathered mask, and Chromatic Aberration.",
    published: "2026-12-06",
    draft: false,
    body: () => (
      <>
        <p>
          To make a zoom burst in Picstea, duplicate the photo layer, turn the copy into a smart
          object and choose <strong>Filter → Blur → Radial Blur…</strong> with{" "}
          <strong>Blur method</strong> set to <strong>Zoom</strong>. Move <strong>Center X</strong>{" "}
          and <strong>Center Y</strong> onto your subject and raise <strong>Amount</strong> until
          the streaks look right. Then give the blurred copy a layer mask with a soft hole over the
          subject, so the sharp original shows through underneath. A little{" "}
          <strong>Chromatic Aberration</strong> on top adds coloured fringes towards the edges. The
          blur is a smart filter, so you can go back and change its settings later.
        </p>
        <p>
          The example here is a photo of a cyclist riding straight at the camera, frozen by a normal
          shutter speed. The goal is the look of zooming the lens during a long exposure: streaks
          pointing out from the rider, with the rider still sharp. It all runs in your browser tab,
          and the photo stays on your device. Nothing is uploaded.
        </p>
        <h2>How do I set up the layers?</h2>
        <ol>
          <li>
            Open <EditorLink>the Picstea editor</EditorLink> and choose{" "}
            <strong>File → Open Image…</strong> (Cmd/Ctrl+O), or drop the photo onto the window.
          </li>
          <li>
            Choose <strong>Layer → Duplicate Layer</strong> (Cmd/Ctrl+J). The bottom layer stays
            sharp and the copy gets the blur.
          </li>
          <li>
            With the copy selected, choose{" "}
            <strong>Layer → Smart Object → Convert to Smart Object</strong>.
          </li>
        </ol>
        <p>
          On a plain pixel layer the blur is fixed once you press <strong>OK</strong>. On a smart
          object, every filter becomes a smart filter that you can open again, hide or delete. The{" "}
          <Link href="/docs/smart-objects-and-smart-filters">smart objects docs</Link> explain how
          they work.
        </p>
        <h2>What do the Radial Blur settings do?</h2>
        <p>
          Choose <strong>Filter → Blur → Radial Blur…</strong>. On a smart object the dialog says
          &quot;Smart filter: you can change or remove it later&quot;, and the canvas updates as you
          move the sliders. The settings are:
        </p>
        <ul>
          <li>
            <strong>Blur method</strong>: <strong>Spin</strong> or <strong>Zoom</strong>. Spin blurs
            along circles around the centre, like a spinning wheel. Zoom blurs along lines that run
            out from the centre. Pick Zoom for this effect.
          </li>
          <li>
            <strong>Amount</strong>, from 1 to 100 (default 10). In Zoom mode it is a percentage of
            each pixel&apos;s distance from the centre: at 10, a pixel 1,000 px from the centre is
            smeared over the 100 px towards it. Pixels near the centre barely move and the corners
            get the longest streaks. In Spin mode, Amount is the angle of the arc in degrees.
          </li>
          <li>
            <strong>Quality</strong>: <strong>Draft</strong>, <strong>Good</strong> (the default) or{" "}
            <strong>Best</strong>. It sets how many samples each pixel can average along its streak:
            up to 8, 24 or 64. Long streaks at Draft look stepped, like several copies of the photo
            laid over each other. Best gives smooth streaks and takes longer.
          </li>
          <li>
            <strong>Center X</strong> and <strong>Center Y</strong>, from 0 to 100% of the
            layer&apos;s width and height (50% and 50% by default). This is the point the streaks
            come out from.
          </li>
        </ul>
        <p>
          For the cyclist, I&apos;d set the centre on the rider&apos;s chest, start Amount at 20 and
          leave Quality on Good while trying things. Higher values quickly turn the background into
          pure streaks, which can look good for sport and is too much for a portrait. When you like
          it, set Quality to Best and press <strong>OK</strong>.
        </p>
        <h2>How do I find the right centre?</h2>
        <p>
          There is no point to drag on the canvas, so you set the centre with the two sliders. Set
          Amount high for a moment so the streaks make the centre easy to see, nudge the sliders
          until the streaks point at the subject, then bring Amount back down.
        </p>
        <h2>How do I keep the subject sharp?</h2>
        <p>
          Near the centre the blur is weak, but it still softens the subject a little. Cut a soft
          hole in the blurred layer:
        </p>
        <ol>
          <li>
            Press M for the marquee tools and pick the <strong>Elliptical Marquee</strong>. Drag an
            oval around the rider.
          </li>
          <li>
            Choose <strong>Select → Modify → Feather…</strong> and enter a{" "}
            <strong>Feather radius (px)</strong>. Use something large, like 60 px on a photo 4000 px
            wide, so the change from sharp to blurred can&apos;t be seen.
          </li>
          <li>
            Choose <strong>Select → Inverse</strong> (Cmd/Ctrl+Shift+I), so everything except the
            rider is selected.
          </li>
          <li>
            With the smart object still active, choose{" "}
            <strong>Layer → Raster Mask → Add Layer Mask</strong>. With a selection, the new mask
            shows only the selected area, so the blur disappears from the rider and the sharp layer
            underneath shows through.
          </li>
        </ol>
        <p>
          Then press Cmd/Ctrl+D to deselect. If an arm or a wheel still looks blurred, the mask is
          now the edit target: press B for the Brush, pick a soft brush, set the colour to black and
          paint over it. White brings the blur back. The{" "}
          <Link href="/docs/selections">selections docs</Link> cover feathering, and the{" "}
          <Link href="/docs/layers-groups-and-masks">layers and masks docs</Link> cover painting on
          masks.
        </p>
        <h2>What does Chromatic Aberration add?</h2>
        <p>
          Lenses often show coloured edges, red on one side of a line and blue on the other, and I
          find a touch of that makes the effect look more like a real photo. With the smart object
          selected, choose <strong>Filter → Stylize → Chromatic Aberration…</strong>. It is added as
          a second smart filter on the same layer. The settings are:
        </p>
        <ul>
          <li>
            <strong>Amount</strong>, from 0 to 100 px in half-pixel steps (default 4). It is how far
            the red and blue channels are each shifted, in opposite directions. Green stays where it
            is.
          </li>
          <li>
            <strong>Mode</strong>: <strong>Radial</strong> or <strong>Linear</strong>. Radial pushes
            red and blue apart outwards from the middle of the layer, a little near the middle and
            the full Amount in the corners, as a lens does. Linear shifts them the same distance
            everywhere, in one direction.
          </li>
          <li>
            <strong>Angle</strong>, from −180° to 180°, sets that direction in Linear mode.
          </li>
        </ul>
        <p>
          Keep Radial mode and an Amount between 3 and 8 px for a full-size photo. Radial mode
          always works from the middle of the layer and doesn&apos;t use the Radial Blur centre, so
          if the rider is far off-centre the fringes won&apos;t line up exactly with the streaks,
          though at small amounts that is hard to see. The filter sits on the masked layer, so the
          rider stays free of fringes too.
        </p>
        <h2>How do I change the effect later?</h2>
        <p>
          Select the smart object and open the <strong>Properties</strong> panel. Under{" "}
          <strong>Smart filters</strong> you&apos;ll see Radial Blur and Chromatic Aberration in the
          order they run. Click a filter&apos;s name to open its settings again, untick it to hide
          it, use the arrows to change the order, or delete it.
        </p>
        <p>
          To save the result, choose <strong>File → Export As…</strong> and pick JPEG for a photo.
          To keep the layers, the mask and both filters editable, use{" "}
          <strong>File → Save Project As…</strong>, which writes a <code>.picstea</code> file. The{" "}
          <Link href="/docs/filters">filters docs</Link> list every filter in the menu, and the{" "}
          <Link href="/blur-background">blur background guide</Link> covers the opposite job, making
          the background soft and still.
        </p>
        <h2>How does this compare with Photoshop and GIMP?</h2>
        <p>
          Adobe&apos;s filter reference describes Photoshop&apos;s Radial Blur with the same two
          methods: Spin blurs along concentric circles and Zoom along radial lines. Picstea&apos;s
          filter uses the same names, so most Photoshop tutorials for a zoom burst carry over:
          duplicate the layer, blur the copy and mask the subject. The{" "}
          <Link href="/photoshop-alternative">Picstea vs Photoshop</Link> page compares the two in
          general.
        </p>
        <p>
          In GIMP the filter is <strong>Filters → Blur → Zoom Motion Blur…</strong>. The GIMP manual
          lists <strong>Center X</strong>, <strong>Center Y</strong> and a{" "}
          <strong>Blurring factor</strong>, and you can drag the centre and the amount on the canvas
          with its on-canvas controls, which is quicker than typing percentages. Spin has its own
          filter there, Circular Motion Blur. The{" "}
          <Link href="/gimp-alternative">Picstea vs GIMP</Link> page has the wider comparison.
        </p>
        <h2>Questions people ask</h2>
        <h3>Why do the streaks look like stepped copies?</h3>
        <p>
          Quality is on Draft, or on Good with a large Amount. Each pixel averages at most 8 or 24
          samples along its streak, which isn&apos;t enough for long streaks. Switch to Best, which
          allows up to 64.
        </p>
        <h3>Can I make a spin effect, like a turning wheel?</h3>
        <p>
          Yes. Set <strong>Blur method</strong> to <strong>Spin</strong> and put the centre on the
          wheel&apos;s hub. Amount is then the angle in degrees. Select the wheel with the
          Elliptical Marquee and add a mask from the selection so the rest of the photo stays still.
        </p>
        <h3>Does the effect work on a PSD?</h3>
        <p>
          Yes, Picstea opens PSD files with their layers and you can add the effect the same way. If
          you export back to PSD, smart filters are flattened into pixels and Picstea shows a
          notice. Keep the <code>.picstea</code> project if you want to change the blur later.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and try a zoom burst on one of your own action
          photos.
        </p>
      </>
    ),
  },
  {
    slug: "crystallize-pointillize-mezzotint-filters-explained",
    title: "Crystallize, Pointillize and Mezzotint explained",
    description:
      "What Picstea's Pixelate filters do: Crystallize, Pointillize, Mezzotint, Fragment and Shape Mosaic, what their settings do, and how Photoshop and GIMP compare.",
    published: "2026-12-07",
    draft: false,
    body: () => (
      <>
        <p>
          Crystallize, Pointillize and Mezzotint are three of the filters in Picstea&apos;s{" "}
          <strong>Filter → Pixelate</strong> submenu. Crystallize breaks a photo into irregular
          polygons of flat colour, Pointillize redraws it as round dots on a white, black or
          transparent background, and Mezzotint turns every pixel fully on or off against a random
          pattern of dots, lines or strokes. The same submenu also has Fragment, a fixed
          double-exposure blur, and Shape Mosaic, which fills a grid with circles, diamonds,
          triangles or rounded squares. All of them work on a pixel layer or a smart object, with a
          live preview.
        </p>
        <p>
          The example here is a close-up of sunflowers against a blue sky, which we&apos;ll turn
          into a poster-style print. Everything runs in your browser: the photo stays on your device
          and nothing is uploaded.
        </p>
        <h2>Where are the Pixelate filters, and why are they greyed out?</h2>
        <p>
          Open the photo in <EditorLink>the Picstea editor</EditorLink> and choose{" "}
          <strong>Filter → Pixelate</strong>. Mosaic, the square-block filter used for hiding text,
          has{" "}
          <Link href="/blog/pixelate-or-black-out-private-info-in-screenshots">its own post</Link>,
          and Color Halftone is covered in the{" "}
          <Link href="/blog/filter-gallery-and-oil-paint-explained">Filter Gallery post</Link>, so
          this one is about the other five.
        </p>
        <p>
          The filters are greyed out unless the active layer is a pixel layer or a smart object and
          isn&apos;t locked. A photo you just opened is a pixel layer, so they work straight away.
        </p>
        <h2>How do I keep the effect editable?</h2>
        <p>
          On a pixel layer a filter changes the pixels for good (one undo step). To be able to
          change the cell size later, choose{" "}
          <strong>Layer → Smart Object → Convert to Smart Object</strong> before you pick the
          filter. On a smart object, each filter is added as a smart filter. It is listed in the
          Properties panel, where you can hide it, click its name to change its settings, reorder it
          or delete it. The{" "}
          <Link href="/docs/smart-objects-and-smart-filters">smart objects page</Link> has the
          details.
        </p>
        <p>
          Crystallize, Pointillize and Mezzotint all use randomness. Picstea picks a new random seed
          each time you open the dialog, and the preview and the final result use the same one. A
          smart filter keeps its seed, so the pattern stays put when you come back to it. If you
          don&apos;t like where the cells landed, press Cancel and open the filter again for a new
          layout.
        </p>
        <h2>What does Crystallize do?</h2>
        <p>
          <strong>Filter → Pixelate → Crystallize…</strong> has one setting,{" "}
          <strong>Cell size</strong>, from 3 to 300 px (10 by default). Picstea drops one random
          point into each square of a grid that size, gives every pixel to its nearest point, and
          fills each resulting cell with the average colour of the pixels in it. You get polygons of
          slightly different sizes with straight edges, a bit like stained glass without the lead
          lines.
        </p>
        <p>
          Bigger cells make the photo more abstract, and small cells under 10 px mostly look like a
          rough texture. On a large layer the preview is calculated at a reduced size, and the
          full-resolution version is made when you press OK, so zoom in afterwards to judge fine
          detail.
        </p>
        <h2>What does Pointillize do?</h2>
        <p>
          <strong>Filter → Pixelate → Pointillize…</strong> places one dot per cell, in the same
          kind of random layout as Crystallize. Each dot takes the colour of the pixel under its
          centre, nudged a little lighter or darker at random, and there is always some background
          between the dots. The settings are:
        </p>
        <ul>
          <li>
            <strong>Cell size</strong>: 3 to 300 px, 8 by default.
          </li>
          <li>
            <strong>Background</strong>: White, Black or Transparent. Transparent lets you put your
            own background layer underneath.
          </li>
        </ul>
        <p>
          For the poster, Transparent is the most flexible. Set the foreground colour to a warm
          cream, choose <strong>Layer → New → New Fill Layer</strong> and drag that layer below the
          photo in the Layers panel. The sunflowers then sit on cream instead of plain white.
        </p>
        <h2>What does Mezzotint do?</h2>
        <p>
          <strong>Filter → Pixelate → Mezzotint…</strong> compares each colour channel of each pixel
          with a random threshold and sets it to either full or nothing. The result only contains
          eight colours: black, white, red, green, blue, cyan, magenta and yellow. The{" "}
          <strong>Type</strong> menu decides what the random pattern looks like:
        </p>
        <ul>
          <li>
            <strong>Fine dots</strong>, <strong>Medium dots</strong> and{" "}
            <strong>Coarse dots</strong> use specks of 1, 2 and 3 px. <strong>Grainy dots</strong>{" "}
            are 1 px with a narrower threshold range.
          </li>
          <li>
            <strong>Short lines</strong>, <strong>Medium lines</strong> and{" "}
            <strong>Long lines</strong> stretch the pattern into horizontal dashes, each channel
            with its own dashes.
          </li>
          <li>
            <strong>Short strokes</strong>, <strong>Medium strokes</strong> and{" "}
            <strong>Long strokes</strong> are horizontal dashes too, but red, green and blue share
            the same threshold.
          </li>
        </ul>
        <p>
          For a black and white mezzotint, pick one of the stroke types. On a grey photo the dot and
          line types still produce coloured specks, because each channel gets its own random
          pattern, while with strokes all three channels flip together and you get pure black and
          white.
        </p>
        <p>
          A filter only sees the layer&apos;s own pixels, so an adjustment layer above it
          doesn&apos;t count. To mezzotint a grey version, add{" "}
          <strong>Layer → New Adjustment Layer → Black &amp; White</strong> above the photo,
          Shift-click both layers, choose <strong>Layer → Group Layers</strong> (Cmd/Ctrl+G), then{" "}
          <strong>Layer → Smart Object → Convert to Smart Object</strong>. Mezzotint on that smart
          object works on the grey image. At full strength Mezzotint is harsh. I usually duplicate
          the photo first and lower the filtered layer&apos;s opacity so the clean copy shows
          through.
        </p>
        <h2>What do Fragment and Shape Mosaic do?</h2>
        <p>
          <strong>Filter → Pixelate → Fragment</strong> has no dialog and is applied as soon as you
          click it. It averages four copies of the layer, each shifted 4 px diagonally, which looks
          like a shaky double exposure. The offset is fixed, so it is strong on a small web image
          and faint on a large photo. Use <strong>Filter → Last Filter</strong> (Cmd/Ctrl+Alt+F) to
          run it again and make it stronger.
        </p>
        <p>
          <strong>Filter → Pixelate → Shape Mosaic…</strong> works like Mosaic, a regular grid where
          each cell takes its average colour, but draws that colour as a shape. The settings are{" "}
          <strong>Cell size</strong> (4 to 300 px, 16 by default), <strong>Shape</strong> (Circle,
          Diamond, Triangle or Rounded square) and <strong>Gaps</strong> (Black, White or
          Transparent). Circles with black gaps look like an LED sign.
        </p>
        <h2>How do I use the filters on only part of the photo?</h2>
        <p>
          On a pixel layer, make a selection first and the filter only changes the selected area.
          Feathered edges blend smoothly into the rest. A smart filter always covers the whole smart
          object, so do this part on a pixel layer. For the poster, select the sky with{" "}
          <strong>Select → Color Range…</strong> and run Crystallize on it at a large cell size,
          then choose <strong>Select → Inverse</strong> and use Pointillize on the flowers. The{" "}
          <Link href="/docs/selections">selections page</Link> explains each selection tool, and the{" "}
          <Link href="/docs/filters">filters page</Link> lists every filter in the menu.
        </p>
        <p>
          When you&apos;re done, <strong>File → Export As…</strong> (Cmd/Ctrl+Shift+E) saves a PNG,
          JPEG or WebP. <strong>File → Save Project As…</strong> keeps the smart filters editable.
        </p>
        <h2>How do Photoshop and GIMP compare?</h2>
        <p>
          Adobe&apos;s help for Photoshop Elements lists Color Halftone, Crystallize, Facet,
          Fragment, Mezzotint, Mosaic and Pointillize under its Pixelate filters. Picstea has all of
          those except Facet. Adobe describes Pointillize as using the background colour from the
          toolbox between the dots; Picstea gives you a choice of white, black or transparent
          instead. Shape Mosaic is an extra that isn&apos;t in Adobe&apos;s list.
        </p>
        <p>
          GIMP organises these effects differently. Its 3.0 manual puts Mosaic, which cuts the image
          into raised tiles, under <strong>Filters → Distorts → Mosaic…</strong>, next to a halftone
          filter called Newsprint. The manual has no filters called Crystallize or Pointillize. If
          you are choosing between editors more generally, see the{" "}
          <Link href="/photoshop-alternative">Photoshop comparison</Link> and the{" "}
          <Link href="/gimp-alternative">GIMP comparison</Link>.
        </p>
        <h2>Questions people ask</h2>
        <h3>Why does Crystallize look different every time?</h3>
        <p>
          The cell layout is random, with a new seed each time you open the dialog. A smart filter
          keeps its layout when you edit its settings.
        </p>
        <h3>Can I make a black and white mezzotint?</h3>
        <p>
          Yes. Make the image grey first, as described above, and choose one of the stroke types.
        </p>
        <h3>Do these filters work on PSD files?</h3>
        <p>
          Yes, on any pixel layer or smart object in them. If you export back to PSD, smart filters
          are flattened into pixels, so keep the <code>.picstea</code> project for later changes.
        </p>
        <h3>Is the photo uploaded anywhere?</h3>
        <p>
          No. Picstea opens, filters and exports the image in your browser and has no server for
          images.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and try Crystallize on one of your own photos.
        </p>
      </>
    ),
  },
  {
    slug: "give-a-photo-a-vintage-film-look",
    title: "Give a photo a vintage film look",
    description:
      "Make a phone photo look like an old film print in Picstea: faded blacks with Levels, a warm Photo Filter, Gradient Map split toning, grain and a vignette.",
    published: "2026-12-08",
    draft: false,
    body: () => (
      <>
        <p>
          To make a digital photo look like an old film print, you lift the blacks so they fade to
          grey, warm the colours, tint the shadows and highlights in different directions, take some
          saturation out, and add grain and darker corners. In Picstea each of those is one
          adjustment layer or one smart filter: <strong>Levels</strong>,{" "}
          <strong>Photo Filter</strong>, <strong>Gradient Map</strong>,{" "}
          <strong>Hue/Saturation</strong>, <strong>Add Noise</strong> and{" "}
          <strong>Lens Correction</strong>. None of them changes the photo itself, so you can adjust
          or remove any step later.
        </p>
        <p>
          The example here is a phone photo of a seaside street on a sunny afternoon: blue sky,
          white walls, a red door and deep shadows under the balconies. The goal is something that
          looks like a print from a shoebox. Everything runs in your browser and the photo stays on
          your device; nothing is uploaded.
        </p>
        <h2>How should I set up the layers?</h2>
        <ol>
          <li>
            Open the photo in <EditorLink>the Picstea editor</EditorLink>.
          </li>
          <li>
            With the photo layer selected, choose{" "}
            <strong>Layer → Smart Object → Convert to Smart Object</strong>. Filters you run on a
            smart object become smart filters, which you can change or delete later. The{" "}
            <Link href="/docs/smart-objects-and-smart-filters">smart objects docs</Link> explain how
            they work.
          </li>
          <li>
            Add the colour steps below as adjustment layers. Each one sits above the photo and
            affects everything under it. <strong>Layer → New Adjustment Layer</strong> and{" "}
            <strong>Image → Adjustments</strong> list the same items, and both add an adjustment
            layer.
          </li>
        </ol>
        <h2>How do I fade the blacks?</h2>
        <p>
          Of all the steps, this one does the most. A faded print has no true black, so its darkest
          shadows sit at a soft charcoal.
        </p>
        <ol>
          <li>
            Choose <strong>Layer → New Adjustment Layer → Levels…</strong>.
          </li>
          <li>
            In the Properties panel, raise <strong>Output black</strong> to around 30. Shadows that
            were at 0 now come out at 30.
          </li>
          <li>
            Lower <strong>Output white</strong> to about 240 so the white walls lose a little of
            their glare.
          </li>
        </ol>
        <p>
          If the photo looks flat after this, add a <strong>Curves</strong> layer above it with a
          gentle S shape: click on the curve to add a point, drag a point near the shadows down a
          little and one near the highlights up a little. Drag a point off the graph to remove it.
          The <Link href="/blog/levels-and-curves-explained">Levels and Curves post</Link> covers
          both in more depth.
        </p>
        <h2>How do I warm the colours?</h2>
        <p>
          Choose <strong>Layer → New Adjustment Layer → Photo Filter…</strong>. A new Photo Filter
          starts with an orange <strong>Filter colour</strong> (#ec8a00) at a{" "}
          <strong>Density</strong> of 25% with <strong>Preserve luminosity</strong> on, which is
          already a warming filter. For this street, 20 to 30% is plenty; at higher values the blue
          sky turns grey-green.
        </p>
        <p>
          Keep Preserve luminosity on so the photo doesn&apos;t get darker as you add colour. Click
          the colour swatch to pick another tint. A dusty yellow gives a 1970s snapshot feel, and a
          pale cyan gives a cooler, overcast look.
        </p>
        <h2>How do I tint shadows and highlights differently?</h2>
        <p>
          A lot of old colour film shows bluish or teal shadows and yellowish, creamy highlights.
          You can get that with a single Gradient Map layer.
        </p>
        <ol>
          <li>
            Choose <strong>Layer → New Adjustment Layer → Gradient Map…</strong>. The new gradient
            runs from your foreground colour to your background colour, so with the default colours
            the photo turns black and white.
          </li>
          <li>
            In the Properties panel, click the first stop&apos;s swatch and pick a dark teal such as
            #1f3a4a. Click the second stop&apos;s swatch and pick a warm cream such as #f2e2c4.
            Shadows take the left colour and highlights the right; <strong>Reverse</strong> swaps
            them.
          </li>
          <li>
            Set the layer&apos;s <strong>Blend</strong> to <strong>Soft Light</strong> and its{" "}
            <strong>Opacity</strong> to 20 to 35%. The photo keeps its own colours with a tint laid
            over them, cooler in the shade under the balconies and warmer on the sunlit walls.
          </li>
        </ol>
        <p>
          <strong>Add stop</strong> puts a new stop halfway along the widest gap, up to 16 stops,
          and each stop has a position slider. A muted orange in the middle at around 50% gives a
          stronger, more colourful grade. Try <strong>Color</strong> as the blend mode instead of
          Soft Light if you want the tint without the extra contrast.
        </p>
        <h2>How much should I lower the saturation?</h2>
        <p>
          Add <strong>Layer → New Adjustment Layer → Hue/Saturation…</strong> and set{" "}
          <strong>Saturation</strong> to somewhere between -10 and -25. The red door should still
          read as red, just a little faded. A <strong>Vibrance</strong> layer with a negative
          Vibrance value is the other option; the{" "}
          <Link href="/blog/vibrance-color-balance-gradient-map-and-more">post on Vibrance</Link>{" "}
          explains how it differs from Saturation.
        </p>
        <h2>How do I add film grain?</h2>
        <ol>
          <li>Select the smart object (the photo layer), not one of the adjustment layers.</li>
          <li>
            Choose <strong>Filter → Noise → Add Noise…</strong>. The dialog notes that it is a smart
            filter you can change or remove later.
          </li>
          <li>
            Set <strong>Amount</strong> to 4 to 8% and turn on both{" "}
            <strong>Gaussian distribution</strong> and <strong>Monochromatic</strong>. Monochromatic
            adds the same amount to red, green and blue, so the grain has no coloured speckles.
            Gaussian spreads the values on a bell curve, so most pixels change a little and a few
            change more.
          </li>
        </ol>
        <p>
          Check the grain at 100% zoom, since a zoomed-out view hides it. A small image for social
          media needs less than a full-size phone photo.
        </p>
        <h2>How do I darken the corners?</h2>
        <p>
          With the smart object still selected, choose <strong>Filter → Lens Correction…</strong>.
          Move <strong>Vignette amount</strong> to the left, to around -40, to darken the corners;
          positive values lighten them. <strong>Vignette midpoint</strong> (0 to 100, default 50)
          controls how far in the darkening reaches; lower values start it closer to the centre.
          Leave the other sliders at 0 and Scale at 100% so the image doesn&apos;t shift.
        </p>
        <p>
          Both filters are listed under <strong>Smart filters</strong> in the Properties panel.
          Click a name to change its settings, hide one to compare, or change the order. The
          adjustment layers sit above the smart object, so the grain and the vignette get the same
          fade and tint as the rest of the photo.
        </p>
        <h2>How do I compare before and after, and save the result?</h2>
        <p>
          Select the adjustment layers (Cmd/Ctrl-click them in the Layers panel) and press{" "}
          <strong>Cmd/Ctrl+G</strong> or choose <strong>Layer → Group Layers</strong>. Hiding the
          group shows the original colours, and you can lower the group&apos;s opacity to make the
          whole grade weaker. The <Link href="/docs/layers-groups-and-masks">layers docs</Link>{" "}
          cover groups and blend modes.
        </p>
        <p>
          When it looks right, use <strong>File → Export As…</strong> and pick JPEG for sharing. To
          keep every layer editable, use <strong>File → Save Project As…</strong> to save a{" "}
          <code>.picstea</code> file, or export a PSD; in a PSD the smart filters are rasterised
          with a notice, so the <code>.picstea</code> file is the one to keep for later changes.
        </p>
        <h2>Questions people ask</h2>
        <h3>Is there a one-click vintage preset?</h3>
        <p>
          No. Picstea has no preset filter looks. You build the look from the layers above, which
          takes a few minutes the first time, and then you can reuse it as an action.
        </p>
        <h3>Can I apply the same look to a folder of photos?</h3>
        <p>
          Yes. Adjustment layers and filters can be recorded in an action, and{" "}
          <strong>File → Automate → Batch…</strong> runs an action over up to 200 files and gives
          you a ZIP. Record the filters on the photo layer itself, because Convert to Smart Object
          is not one of the steps an action records. The{" "}
          <Link href="/docs/actions-batch-colours-and-history">actions and batch docs</Link> show
          how.
        </p>
        <h3>Why does my grain look coloured?</h3>
        <p>
          Monochromatic is off. Click <strong>Add Noise</strong> under Smart filters in the
          Properties panel and turn it on.
        </p>
        <h3>Can I fade only part of the photo?</h3>
        <p>
          Yes. Select the area, then with an adjustment layer active choose{" "}
          <strong>Layer → Raster Mask → Add Layer Mask</strong>. The mask is made from the
          selection, and you can paint on it in black and white to refine it.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and try the look on one of your own photos.
        </p>
      </>
    ),
  },
  {
    slug: "undo-history-panel-and-autosave-explained",
    title: "Undo, the History panel and autosave explained",
    description:
      "How undo works in Picstea: up to 200 steps per document, jumping back in the History panel, autosave in your browser, and what to do so you never lose an edit.",
    published: "2026-12-09",
    draft: false,
    body: () => (
      <>
        <p>
          Picstea keeps up to 200 undo steps for each open document. Press{" "}
          <strong>Cmd/Ctrl+Z</strong> to undo and <strong>Cmd/Ctrl+Shift+Z</strong> (or{" "}
          <strong>Cmd/Ctrl+Y</strong>) to redo, or open <strong>Window → History</strong> and click
          any step to jump straight to it. Your work is also saved on its own: about a second and a
          half after you stop editing, Picstea stores the document in your browser, and it saves
          again before a tab closes. The undo history itself is not saved, though, so it is gone
          once you close the document or reload the page.
        </p>
        <p>
          The example here is a café menu photo I was editing for a flyer: a crop, a Curves layer,
          some text, three filters I wasn&apos;t sure about, and a lot of small nudges. Everything
          happens in your browser, so the photo and its history stay on your device and nothing is
          uploaded.
        </p>
        <h2>What counts as one undo step?</h2>
        <p>
          Each change to the document is one step, and the <strong>Edit</strong> menu names it:{" "}
          <strong>Undo</strong> and <strong>Redo</strong> show the name of the step they will take
          back or bring back. A brush stroke is one step from the moment you press until you let go.
          Dragging a layer with the Move tool, a free transform, a warp, a whole typing session in a
          text layer and a filter applied with <strong>OK</strong> are each one step too.
        </p>
        <p>
          Some changes merge to keep the list short. If you change the same thing again within one
          second, such as a layer&apos;s opacity, the settings of one adjustment layer, one layer
          effect or the position of one guide, Picstea folds it into the step before. Nudging pixels
          with the arrow keys works the same way, so tapping the right arrow ten times in a row
          becomes one step. Wait more than a second and the next change starts a new step. A played
          action is always a single step, however many operations it contains.
        </p>
        <p>
          Selections are part of the history, so <strong>Select → Deselect</strong> can be undone.
          Tool settings, the foreground and background colours, zoom and panning are not, so undo
          leaves your brush size and your view alone.
        </p>
        <h2>How do I go back several steps at once?</h2>
        <p>
          Choose <strong>Window → History</strong>. The History panel shares its tabs with Swatches
          and Actions on the right. The first row is &ldquo;Opened&rdquo; followed by the document
          name, the state when you opened it, and every row after it is one step, oldest at the top.
        </p>
        <p>
          On the menu photo I had tried Oil Paint, then Posterize, then a Gaussian Blur, and none of
          them worked. Clicking the row just above Oil Paint took the photo back to how it was
          before all three. The later rows stay in the list, dimmed, so you can click one of them to
          go forward again. They stay until you make a new change: at that point the dimmed steps
          are dropped and your new edit becomes the latest step.
        </p>
        <p>
          The panel works from the keyboard too. Click into the list, then use the up and down
          arrows to move one step, <strong>Home</strong> to go back to the opened state and{" "}
          <strong>End</strong> to go to the newest step. The{" "}
          <Link href="/docs/actions-batch-colours-and-history">history docs</Link> cover the panel
          next to actions and swatches.
        </p>
        <h2>Why did my oldest undo steps disappear?</h2>
        <p>
          There are two limits. The first is the count: each document keeps its newest 200 steps,
          and once there are more, the oldest one is dropped. The second is memory. Undo steps that
          changed pixels keep a copy of those pixels, and large images add up fast. Picstea gives
          the open documents and their undo history a memory budget of a quarter of the
          device&apos;s memory, between 256 MB and 1.5 GB, when the browser reports how much memory
          the device has. When it doesn&apos;t, the budget is 768 MB.
        </p>
        <p>
          When the budget is exceeded, Picstea drops old undo steps, one at a time, from the open
          document with the longest history, until it fits again. The current state of every
          document is always kept, so you only lose the ability to go back that far. If you work on
          a 24-megapixel photo with many brush strokes, expect the history to reach back fewer steps
          than on a small graphic. Closing documents you&apos;re not using frees memory for the
          others.
        </p>
        <h2>Is my work saved if I close the tab?</h2>
        <p>
          Yes, in this browser. Picstea autosaves every open document 1.5 seconds after your last
          edit, into the browser&apos;s own storage (IndexedDB) on your device. The status bar at
          the bottom tells you where you stand: <strong>Not saved yet</strong>,{" "}
          <strong>Unsaved changes</strong> or <strong>Saved in this browser</strong>. You can save
          by hand at any time with <strong>File → Save to Browser</strong> (
          <strong>Cmd/Ctrl+S</strong>).
        </p>
        <p>
          Closing a document tab with <strong>File → Close</strong> saves it first. If you try to
          leave the page with changes that haven&apos;t been stored yet, Picstea starts saving them
          and the browser asks whether you really want to leave. If the editor itself runs into an
          error, it tries to store every open document before it shows the error screen.
        </p>
        <p>
          To come back to a project, open the editor: <strong>Recent in this browser</strong> on the
          start screen lists your saved projects with their size, layer count and when they were
          last changed. Click one to open it. The trash icon next to it deletes it from this
          browser, after asking, and that cannot be undone.
        </p>
        <h2>When should I save a .picstea file as well?</h2>
        <p>
          Browser storage belongs to one browser on one device. It doesn&apos;t sync, and the
          browser can clear it, for example in a private window or when the disk is nearly full. If
          the browser doesn&apos;t allow storage at all, as some private windows don&apos;t, Picstea
          warns you on the start screen and the status bar says{" "}
          <strong>Saved for this session only</strong>: the work will be gone when the tab closes.
        </p>
        <p>
          For anything you care about, choose <strong>File → Save Project As…</strong> (
          <strong>Cmd/Ctrl+Shift+S</strong>). It saves a <code>.picstea</code> file with every
          layer, mask, adjustment and smart object, which you can keep with your other files, back
          up or open in another browser. It doesn&apos;t include the undo history, so if you might
          want an earlier version later, duplicate the layer or the document before a big change.
          The <Link href="/docs/privacy-and-storage">storage docs</Link> explain where projects
          live.
        </p>
        <h2>How does this compare with Photoshop and GIMP?</h2>
        <p>
          Photoshop keeps 50 history states by default. You can raise that to as many as 1,000 in{" "}
          <strong>Preferences → Performance</strong>, under History States, and Adobe suggests lower
          numbers to save memory. Its History panel can also take snapshots, saved states you can
          return to even after the steps that led there have been dropped. Picstea has no snapshots
          yet and no setting for the number of steps; it keeps up to 200 and trims by memory.
        </p>
        <p>
          GIMP&apos;s approach is closer to Picstea&apos;s. Each image has its own undo history with
          a memory cap set in <strong>Preferences → System Resources</strong>, and when the history
          goes over it the oldest steps are dropped, though GIMP always keeps a minimum number of
          recent steps that you choose. If you are coming from either program, the{" "}
          <Link href="/photoshop-alternative">Photoshop alternative</Link> and{" "}
          <Link href="/gimp-alternative">GIMP alternative</Link> pages compare the rest.
        </p>
        <h2>Questions people ask</h2>
        <h3>Can I undo after reopening a project?</h3>
        <p>
          No. The history lives with the open document. When you open a project again from Recent in
          this browser or from a <code>.picstea</code> file, its History panel starts fresh at
          &ldquo;Opened&rdquo;.
        </p>
        <h3>Does each tab have its own history?</h3>
        <p>
          Yes. Every open document keeps its own undo steps, and switching tabs doesn&apos;t touch
          them. The History panel always shows the document in the active tab.
        </p>
        <h3>Why is Undo greyed out?</h3>
        <p>
          Either nothing has changed since the document was opened, or you are already at the oldest
          step left. Changing a tool option or a colour doesn&apos;t create a step, so it can&apos;t
          be undone.
        </p>
        <h3>Is anything sent to a server when Picstea autosaves?</h3>
        <p>
          No. Autosave writes to storage inside your browser on your device. Picstea has no server
          that receives your images or projects.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and keep the History panel open while you try things
          out.
        </p>
      </>
    ),
  },
  {
    slug: "make-a-sale-badge-with-star-and-custom-shapes",
    title: "Make a sale badge with Star and Custom Shapes",
    description:
      "Build a starburst sale badge in Picstea: a Polygon star, a Banner custom shape, text, Stroke, Satin and Drop Shadow styles, then a transparent PNG to reuse.",
    published: "2026-12-10",
    draft: false,
    body: () => (
      <>
        <p>
          To make a sale badge in Picstea, pick the Shape tool (U), switch it to{" "}
          <strong>Polygon</strong>, set <strong>Sides</strong> to about 16 and <strong>Star</strong>{" "}
          to around 15%, and drag out a starburst. Add a <strong>Banner</strong> from the{" "}
          <strong>Custom Shape</strong> list for a ribbon, type the offer on top, give the pieces a
          Stroke, Satin and Drop Shadow in the Layer Style dialog, and export a PNG with a
          transparent background. The shapes stay editable vectors and the text stays live, so
          changing the discount next week means retyping one number.
        </p>
        <p>
          The example here is a round &ldquo;&minus;30%&rdquo; badge for a small shop&apos;s product
          photos, with a red ribbon across it that says &ldquo;WINTER SALE&rdquo;. It runs in your
          browser, so the badge and the photos you put it on stay on your device and nothing is
          uploaded.
        </p>

        <h2>How do I start a badge with a transparent background?</h2>
        <p>
          Open <EditorLink>the editor</EditorLink> and choose <strong>File → New…</strong>. Type
          1000 in both <strong>Width (px)</strong> and <strong>Height (px)</strong>, set{" "}
          <strong>Background</strong> to <strong>Transparent</strong> and click{" "}
          <strong>Create</strong>. A square canvas leaves room for the starburst&apos;s points and
          for a shadow, and the transparent background means the exported PNG drops onto any photo
          without a white box around it. You can trim the empty edges at the end.
        </p>

        <h2>How do I draw a starburst shape?</h2>
        <p>
          Press <strong>U</strong> for the Shape tool. The options bar along the top has five
          buttons: <strong>Rectangle</strong>, <strong>Ellipse</strong>, <strong>Polygon</strong>,{" "}
          <strong>Line</strong> and <strong>Custom Shape</strong>. Click <strong>Polygon</strong>{" "}
          and two extra fields appear:
        </p>
        <ul>
          <li>
            <strong>Sides</strong> sets how many corners the shape has, from 3 to 64. With a star
            setting above zero, each side becomes a point, so 16 gives you 16 spikes.
          </li>
          <li>
            <strong>Star</strong> sets how far the inner corners are pulled towards the middle, from
            0% (a plain polygon) to 95% (thin needles). For a price-tag burst, 10 to 20% looks
            right; around 50% gives you a classic five-pointed star when Sides is 5.
          </li>
        </ul>
        <p>
          Tick <strong>Fill</strong> and pick a colour (I used a bright yellow), and leave{" "}
          <strong>Stroke</strong> off for now. Hold <strong>Shift</strong> while you drag to keep
          the burst even, and <strong>Alt</strong> to draw it out from the centre. The Layers panel
          names the new layer &ldquo;Star&rdquo;.
        </p>
        <p>
          The result is a path shape layer, not pixels. Select it and the Properties panel shows its
          Fill, Stroke and Width, so you can recolour it later without redrawing. If you want to
          tweak a single point, the Direct Selection tool moves its anchors; the{" "}
          <Link href="/docs/paths-and-the-pen-tool">paths and Pen tool docs</Link> cover that.
        </p>

        <h2>Which custom shapes does Picstea have?</h2>
        <p>
          The <strong>Custom Shape</strong> button in the same options bar adds a{" "}
          <strong>Shape</strong> list with 17 built-in shapes: Arrow right, Arrow left, Arrow up,
          Arrow down, Curved arrow, Speech bubble, Thought bubble, Star, Heart, Check mark, Cross,
          Plus, Location pin, Cloud, Lightning, Tag and Banner. The list is fixed; Photoshop{" "}
          <code>.csh</code> shape files can&apos;t be imported yet.
        </p>
        <p>
          For the ribbon, choose <strong>Banner</strong>, set the fill to a deep red and drag a
          wide, flat box across the middle of the star. The Banner has notched ends, so it reads as
          a ribbon even without shading. The <strong>Tag</strong> shape, with its punched hole, is a
          good alternative if you want a swing-tag look, and <strong>Speech bubble</strong> works
          for &ldquo;New!&rdquo; call-outs. Like the polygon, every custom shape is an editable path
          shape layer, named after the shape.
        </p>

        <h2>How do I add the price text?</h2>
        <p>
          Press <strong>T</strong> for the Type tool, set the font, size and bold in the options
          bar, and click on the star to type &ldquo;&minus;30%&rdquo;. Text takes the foreground
          colour, so set that first; dark red on yellow is easy to read at small sizes. Click again
          on the ribbon for a second text layer with &ldquo;WINTER SALE&rdquo; in white. Both layers
          stay editable, and the <Link href="/add-text-to-photo">add text to a photo</Link> guide
          covers fonts and spacing.
        </p>
        <p>
          To line things up, Cmd/Ctrl-click the star and both text layers in the Layers panel, then
          choose <strong>Layer → Align → Align Horizontal Centers</strong>. With several layers
          selected, Picstea aligns them to each other, using the box around all of them. Snapping to
          other layers&apos; centres also helps while you drag with the Move tool (V).
        </p>

        <h2>How do I style the badge with layer effects?</h2>
        <p>
          Double-click the star layer in the Layers panel, or choose{" "}
          <strong>Layer → Layer Style → Blending Options…</strong>. The dialog lists all ten effects
          on the left; tick one to turn it on and click its name to see its settings. The preview
          updates on the canvas while you work, and <strong>OK</strong> keeps the whole set as one
          undo step. For the badge I used three:
        </p>
        <ol>
          <li>
            <strong>Stroke</strong> with a white colour and a size of about 8 px, position{" "}
            <strong>Outside</strong>. The white edge keeps the burst readable on a busy product
            photo.
          </li>
          <li>
            <strong>Satin</strong>, which shades the inside of the shape with soft bands that follow
            its outline. The default is black in Multiply at 50% opacity, which looks muddy on
            yellow; drop the opacity to about 20% and raise <strong>Size</strong> until the bands
            blur into a gentle sheen. On a star the bands follow every point.
          </li>
          <li>
            <strong>Drop Shadow</strong> with the default Multiply blend, a larger{" "}
            <strong>Size</strong> and a little more distance, so the badge lifts off the photo.
          </li>
        </ol>
        <p>
          Give the ribbon its own Drop Shadow so it seems to sit on top of the star. If you like the
          star&apos;s look, click <strong>New Style…</strong> in the dialog to save it; saved styles
          stay in this browser and apply to any layer later. The{" "}
          <Link href="/blog/layer-styles-blend-if-and-the-image-menu">
            layer styles and Blend If post
          </Link>{" "}
          goes through every effect in more depth.
        </p>

        <h2>How do I tilt the badge and export it?</h2>
        <p>
          Select all the badge layers and press <strong>Cmd/Ctrl+G</strong> to group them. With the
          group selected, press <strong>Cmd/Ctrl+T</strong> for Free Transform and drag outside a
          corner to rotate, or type an angle such as &minus;12 in the &deg; field of the Properties
          panel&apos;s Transform section. Shapes and text stay sharp because Picstea redraws them
          from their paths.
        </p>
        <p>
          Then choose <strong>Image → Trim…</strong> to cut away the empty transparent border, and{" "}
          <strong>File → Export As…</strong> (Cmd/Ctrl+Shift+E), pick <strong>PNG</strong> and click{" "}
          <strong>Export</strong>. PNG keeps the transparent background. To use the badge on a
          product photo, open the photo and choose{" "}
          <strong>File → Place → Place Image as Layer…</strong> with the PNG, or use{" "}
          <strong>Place Embedded…</strong> to bring it in as a smart object you can resize without
          losing quality. Save the badge itself with <strong>File → Save Project As…</strong> as a{" "}
          <code>.picstea</code> file so the shapes and text stay editable for the next sale.
        </p>

        <h2>How does this compare with Photoshop?</h2>
        <p>
          Recent Photoshop versions have a separate Star tool with a number of points plus inner and
          outer radius settings, in the options and on the canvas. Picstea folds the star into the
          Polygon option with one Star percentage, which covers the same range of starbursts with
          fewer controls but without on-canvas handles for the points. Photoshop also ships a much
          larger custom shape library and lets you load more; Picstea has its 17 shapes and the Pen
          tool for anything else. The Layer Style dialog has the same ten effects with
          Photoshop&apos;s options, though Picstea&apos;s Satin and Bevel are approximations, and a
          badge saved as PSD keeps its shapes and styles as editable Photoshop data. The{" "}
          <Link href="/photoshop-alternative">Photoshop alternative</Link> page compares the rest.
        </p>

        <h2>Questions people ask</h2>
        <h3>Can I change the number of points after drawing the star?</h3>
        <p>
          Not with a field. Sides and Star apply when you drag a new shape, so draw a new one with
          the settings you want and delete the old layer. Colours and stroke width can be changed on
          the existing layer in the Properties panel.
        </p>
        <h3>Why does my star look like a plain polygon?</h3>
        <p>
          The <strong>Star</strong> field is at 0%. Any value above zero pulls the inner corners in;
          try 15% for a sale burst or 50% for a classic star.
        </p>
        <h3>Can I export the badge as SVG?</h3>
        <p>
          Yes, <strong>SVG</strong> is one of the formats in the Export dialog, and shapes and text
          without effects are written as vectors. A layer with effects, like the styled star, goes
          into the SVG as an embedded PNG image of that layer, so for a styled badge a plain PNG
          export is usually simpler.
        </p>
        <h3>Do I need an account?</h3>
        <p>
          No. Picstea runs in your browser without sign-up, and projects are stored on your device.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and draw your first starburst.
        </p>
      </>
    ),
  },
  {
    slug: "expand-contract-and-transform-a-selection",
    title: "Expand, Contract and Transform a Selection",
    description:
      "Change a selection after you draw it in Picstea: Expand, Contract, Feather, Transform Selection, Reselect, Edit → Stroke and Crop to Selection, step by step.",
    published: "2026-12-11",
    draft: false,
    body: () => (
      <>
        <p>
          In Picstea you change a selection after drawing it from the <strong>Select</strong> menu.{" "}
          <strong>Select → Modify → Expand…</strong> and <strong>Contract…</strong> move the edge
          out or in by a number of pixels, <strong>Feather…</strong> softens it, and{" "}
          <strong>Select → Transform Selection</strong> gives the outline handles so you can move,
          scale and rotate it without touching any pixels. If you deselect by accident,{" "}
          <strong>Select → Reselect</strong> (<strong>Cmd/Ctrl+Shift+D</strong>) brings the last
          outline back. Once the selection is right, <strong>Edit → Stroke…</strong> paints a line
          along its edge and <strong>Image → Crop to Selection</strong> crops the canvas to it.
        </p>
        <p>
          My example is a set of photos for selling a used camera online. One photo needs a red ring
          around a scratch on the top plate so buyers can see it, and another needs a tight crop of
          the lens. All of it happens in your browser: the photos stay on your device and nothing is
          uploaded.
        </p>
        <h2>How do I fit an oval selection to something that&apos;s tilted?</h2>
        <p>
          The scratch runs diagonally, and the Elliptical Marquee only draws ovals that are level.
          Press <strong>M</strong> for the marquee (<strong>Shift+M</strong> switches between
          rectangle and ellipse) and drag an oval roughly the size of the scratch. Hold Alt to draw
          from the centre if that&apos;s easier.
        </p>
        <p>
          Then choose <strong>Select → Transform Selection</strong>. A box with handles appears
          around the selection, the same handles Free Transform uses. Drag inside the box to move
          the outline, drag a handle to scale it, and drag just outside a corner to rotate it. Hold
          Shift while scaling to keep the proportions, Alt to scale from the centre, and Shift while
          rotating to step in 15° increments. Press <strong>Enter</strong> to apply or{" "}
          <strong>Esc</strong> to cancel. Only the marching ants move, and the whole transform is
          one undo step.
        </p>
        <h2>How do I make a selection bigger or smaller by an exact amount?</h2>
        <p>
          I wanted a small gap between the ring and the scratch. With the oval still active, choose{" "}
          <strong>Select → Modify → Expand…</strong> and type a value in <strong>By (px)</strong>. I
          used 15. <strong>Contract…</strong> works the other way and pulls the edge in. Both accept
          1 to 250 pixels.
        </p>
        <p>
          Picstea grows and shrinks the edge with a square radius. On a straight-sided selection
          that makes no visible difference; on a large expand around a small round shape, the result
          leans slightly towards a rounded square. For a big change to an oval, drawing a new oval
          or using Transform Selection keeps the shape cleaner.
        </p>
        <p>
          Contract has one behaviour worth knowing: the canvas edge doesn&apos;t count as an edge.
          After <strong>Select → All</strong>, Contract leaves the selection the same size. If
          Contract eats the whole selection, Picstea tells you that nothing is left selected.
        </p>
        <h2>How do I draw a ring around a selection?</h2>
        <p>
          Edit → Stroke paints pixels, so it needs a pixel layer. Choose{" "}
          <strong>Layer → New → New Layer</strong> (<strong>Cmd/Ctrl+Shift+N</strong>) so the ring
          sits on its own layer above the photo. Keep that layer active and choose{" "}
          <strong>Edit → Stroke…</strong>. The dialog has three settings:
        </p>
        <ul>
          <li>
            <strong>Width (px)</strong>: a whole number from 1 to 250. The default is 3.
          </li>
          <li>
            <strong>Colour</strong>: the foreground colour to start with. I picked a bright red.
          </li>
          <li>
            <strong>Location</strong>: <strong>Inside</strong>, <strong>Center</strong> or{" "}
            <strong>Outside</strong> the edge. Center is the default and splits the width across the
            edge.
          </li>
        </ul>
        <p>
          I used 8 px, Center. The stroke is ordinary pixels on the new layer, so you can lower the
          layer&apos;s opacity or erase part of it later. Because it lives on its own layer, hiding
          that layer gives you the clean photo back. If you&apos;d rather have an outline that stays
          editable, the Stroke effect in the Layer Style dialog works on a layer&apos;s content
          instead of a selection.
        </p>
        <h2>How do I get a selection back after deselecting?</h2>
        <p>
          I pressed <strong>Cmd/Ctrl+D</strong> too early and lost the oval. Choose{" "}
          <strong>Select → Reselect</strong> or press <strong>Cmd/Ctrl+Shift+D</strong>. Picstea
          remembers the last selection you deselected in each open document, and Reselect puts it
          back as an undoable step.
        </p>
        <p>
          Reselect is only available while nothing is selected, it brings back the outline from your
          last Deselect (not older ones), and it won&apos;t run if the canvas size has changed
          since, because the outline would no longer line up. Selections are also not saved with a
          project, so Reselect doesn&apos;t survive a reload. To keep a selection longer, choose{" "}
          <strong>Layer → Raster Mask → Add Layer Mask</strong> while it&apos;s active, or turn it
          into a path with <strong>Select → Make Work Path from Selection…</strong>.
        </p>
        <h2>How do I select exactly what&apos;s on a layer?</h2>
        <p>
          For the lens close-up I had already cut the lens onto its own layer. Choose{" "}
          <strong>Select → Select Pixels</strong>, or right-click the layer in the Layers panel and
          pick <strong>Select Pixels</strong>. Picstea selects the layer&apos;s pixels by their
          transparency: solid pixels are fully selected and semi-transparent ones partly. The
          layer&apos;s opacity, blend mode and effects are ignored, so a faded layer still gives a
          solid selection.
        </p>
        <p>
          From there, Expand and Contract are useful in both directions. A 2 px Contract before a
          Hue/Saturation adjustment keeps the change off the soft fringe of a cut-out. An Expand
          followed by <strong>Edit → Fill with Foreground</strong> (Shift+F5) on a layer underneath
          gives a solid backing shape that follows the subject.
        </p>
        <h2>How do I crop the canvas to a selection?</h2>
        <p>
          For the lens shot I drew a rectangle around the lens, used{" "}
          <strong>Select → Modify → Expand…</strong> by 40 px to leave some breathing room, and
          chose <strong>Image → Crop to Selection</strong>. The canvas is cropped to the rectangle
          that encloses the selection, so an oval or a lasso shape gives a rectangular crop. The
          selection is cleared afterwards.
        </p>
        <p>
          Cropping this way moves the layers instead of cutting them, so the parts outside the new
          canvas are still there. <strong>Image → Reveal All</strong> grows the canvas back until
          every layer fits. Crop to Selection and the Modify commands can also be recorded as action
          steps, which is handy for cropping a series of photos the same way; the{" "}
          <Link href="/docs/actions-batch-colours-and-history">actions docs</Link> explain how to
          record and batch them.
        </p>
        <h2>What do Grow and Similar do?</h2>
        <p>
          These two select by colour. <strong>Select → Grow</strong> adds neighbouring pixels whose
          colour matches colours already in the selection; <strong>Select → Similar</strong> adds
          matching pixels anywhere in the image. Both use the Magic Wand&apos;s{" "}
          <strong>Tolerance</strong> and sample-all-layers setting from its options bar, so set
          those first.
        </p>
        <p>
          If you&apos;re coming from GIMP, the names are easy to mix up. GIMP&apos;s{" "}
          <strong>Select → Grow</strong> and <strong>Shrink</strong> change the edge by a number of
          pixels, which is what Expand and Contract do in Picstea. The{" "}
          <Link href="/gimp-alternative">Picstea vs GIMP</Link> page covers other differences.
        </p>
        <h2>What&apos;s missing compared with Photoshop?</h2>
        <p>
          Photoshop&apos;s Select → Modify menu also has <strong>Border</strong>, which turns a
          selection into a band along its edge, and <strong>Smooth</strong>. Picstea&apos;s Modify
          submenu has Feather, Expand and Contract only. For a visible band, Edit → Stroke on an
          empty layer gets you the same pixels in one step. Quick Mask and Refine Edge are planned
          but not in Picstea yet, and selections aren&apos;t saved in project files. The{" "}
          <Link href="/docs/selections">selections docs</Link> list every selection tool, and the{" "}
          <Link href="/photoshop-alternative">Photoshop comparison</Link> covers what else differs.
        </p>
        <h2>Questions people ask</h2>
        <h3>Does Transform Selection move the pixels too?</h3>
        <p>
          No, only the outline. To move or scale the selected pixels, use{" "}
          <strong>Edit → Free Transform</strong> (<strong>Cmd/Ctrl+T</strong>) on a pixel layer
          while the selection is active.
        </p>
        <h3>Why is Edit → Stroke greyed out?</h3>
        <p>
          It needs an active selection and an unlocked pixel layer. Text, shape, smart object and
          adjustment layers can&apos;t take a stroke, so add a new layer first.
        </p>
        <h3>What&apos;s the difference between Feather and Expand?</h3>
        <p>
          Feather softens the edge so it fades over the radius you set (Shift+F6 opens it). Expand
          keeps the edge as it is and moves it outward. You can use both, Expand first.
        </p>
        <h3>Is there a keyboard shortcut for Expand or Contract?</h3>
        <p>
          Not yet. Feather has Shift+F6 and Reselect has Cmd/Ctrl+Shift+D; Expand, Contract and
          Transform Selection are in the Select menu.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and try it on your next selection.
        </p>
      </>
    ),
  },
  {
    slug: "emboss-solarize-and-wind-filters-explained",
    title: "Emboss, Solarize and Wind filters explained",
    description:
      "What Picstea's Stylize filters do to a photo: Emboss, Solarize, Trace Contour, Wind and Diffuse, what each setting changes, and how to keep the colour.",
    published: "2026-12-13",
    draft: false,
    body: () => (
      <>
        <p>
          The Stylize filters in Picstea live under <strong>Filter → Stylize</strong>. Emboss turns
          a photo into grey relief, as if it were pressed into metal. Solarize flips every colour
          above mid-grey into its negative, which gives the look of film that was flashed with light
          while it developed. Trace Contour draws thin lines where the brightness crosses a level
          you pick, a bit like the lines on a hiking map. Wind drags bright pixels sideways into
          streaks, and Diffuse shuffles pixels by a couple of pixels so edges look grainy or
          frosted. Each one works on a pixel layer or a smart object, and the ones with settings
          show a live preview before you commit.
        </p>
        <p>
          The example in this post is a photo of an old carved wooden door with an iron handle. It
          has deep grooves, strong shadows and a bright sky reflected in the metal, which gives
          every filter something to work with. Picstea runs in your browser, so the photo stays on
          your device and nothing is uploaded.
        </p>
        <h2>Where is the Stylize menu, and why is it greyed out?</h2>
        <p>
          Open the photo in <EditorLink>the Picstea editor</EditorLink>, select its layer in the
          Layers panel and choose <strong>Filter → Stylize</strong>. The submenu has eight entries:
          Diffuse, Emboss, Find Edges, Oil Paint, Solarize, Trace Contour, Wind and Chromatic
          Aberration. This post covers the five that the blog hasn&apos;t explained yet. Find Edges
          and Oil Paint are in the{" "}
          <Link href="/blog/filter-gallery-and-oil-paint-explained">Filter Gallery post</Link>, and
          Chromatic Aberration shows up in the{" "}
          <Link href="/blog/make-a-zoom-burst-effect-with-radial-blur">zoom burst post</Link>.
        </p>
        <p>
          Filters only run on a pixel layer or a smart object that isn&apos;t locked, so the menu
          items are greyed out when a text, shape or adjustment layer is selected. If you have an
          active selection, the filter changes only the selected area. Every filter you apply is one
          undo step.
        </p>
        <p>
          Entries with three dots open a dialog: <strong>Diffuse…</strong>, <strong>Emboss…</strong>
          , <strong>Trace Contour…</strong> and <strong>Wind…</strong>. <strong>Solarize</strong>{" "}
          has no settings, so it runs as soon as you click it.
        </p>
        <h2>Should I filter a copy or a smart object?</h2>
        <p>
          On a plain pixel layer, a filter rewrites the pixels. Before trying these, press{" "}
          <strong>Layer → Duplicate Layer</strong> (Cmd/Ctrl+J) so the original stays underneath.
          You&apos;ll need that copy for the Emboss trick below anyway.
        </p>
        <p>
          If you&apos;d rather change your mind later, choose{" "}
          <strong>Layer → Smart Object → Convert to Smart Object</strong> first. Filters then go on
          as smart filters and appear in the <strong>Smart filters</strong> list in the Properties
          panel, where you can hide one, open its settings again, move it up or down, or delete it.
          The <Link href="/docs/smart-objects-and-smart-filters">smart objects docs page</Link> has
          the details.
        </p>
        <h2>How does Emboss work, and how do I keep the colour?</h2>
        <p>
          <strong>Filter → Stylize → Emboss…</strong> compares the brightness of each pixel&apos;s
          neighbours on either side, along the light direction, and writes the difference onto a
          mid-grey base. Flat areas come out plain grey. Edges that face the light turn lighter and
          edges that face away turn darker, so the door&apos;s carvings look raised. The dialog has
          three settings:
        </p>
        <ul>
          <li>
            <strong>Angle</strong> (−180° to 180°, default 135°) is the direction the light comes
            from. Turning it by 180° swaps raised and sunken.
          </li>
          <li>
            <strong>Height</strong> (1 to 10 px, default 3) is how far apart the compared pixels
            are. Low values pick out fine wood grain; high values give thick, soft ridges.
          </li>
          <li>
            <strong>Amount</strong> (1% to 500%, default 100%) scales the contrast of the relief.
          </li>
        </ul>
        <p>
          Emboss keeps only grey, though transparent areas stay transparent. To get carved relief on
          top of the original colours, run Emboss on the duplicate layer, then set that layer&apos;s{" "}
          <strong>Blend</strong> mode in the Properties panel to <strong>Overlay</strong> or{" "}
          <strong>Hard Light</strong>. Both modes leave mid-grey alone, so only the ridges show, as
          light and dark edges over the colour below. Lower the layer&apos;s opacity if the effect
          is too strong. The{" "}
          <Link href="/blog/layers-and-masks-explained">layers and masks post</Link> explains blend
          modes if they&apos;re new to you.
        </p>
        <h2>What does Solarize do to a photo?</h2>
        <p>
          <strong>Filter → Stylize → Solarize</strong> looks at the red, green and blue values of
          every pixel separately. Any channel brighter than mid-grey is inverted and the rest are
          left alone. On the door, the dark wood barely changes, while the bright sky in the handle
          turns dark and its blue shifts toward orange. Because a channel can&apos;t end up above
          mid-grey after the filter, solarized images look dark and flat.
        </p>
        <p>
          <strong>Image → Auto Contrast</strong> stretches the result back over the full range. It
          adds a Levels adjustment layer, so you can open it in the Properties panel and tune it
          further, as the{" "}
          <Link href="/blog/levels-and-curves-explained">levels and curves post</Link> describes.
        </p>
        <h2>How do I draw contour lines with Trace Contour?</h2>
        <p>
          <strong>Filter → Stylize → Trace Contour…</strong> turns the layer white and draws a
          one-pixel line wherever a channel crosses the <strong>Level</strong> you set (0 to 255,
          default 128). <strong>Edge</strong> chooses which side of the crossing gets the line:{" "}
          <strong>Upper</strong> (the default) outlines the side brighter than the level,{" "}
          <strong>Lower</strong> the side darker than it.
        </p>
        <p>
          The filter checks each colour channel on its own, so lines come out coloured where only
          one or two channels cross the level. A line where only red crosses is cyan, for example.
          On the door, a level below the default leaves the mid-tone panels empty and outlines only
          the darker grooves. For black lines only, add{" "}
          <strong>Layer → New Adjustment Layer → Black &amp; White</strong> above the traced layer.
          Try a few levels with the preview on: moving it by 20 or 30 can change the drawing a lot.
        </p>
        <h2>How do I add streaks with Wind?</h2>
        <p>
          <strong>Filter → Stylize → Wind…</strong> finds bright pixels and pulls streaks of their
          colour across the darker pixels next to them. It only ever lightens, so dark areas stay
          clean behind the trails. <strong>Method</strong> picks the style:
        </p>
        <ul>
          <li>
            <strong>Wind</strong> makes short streaks from almost every bright edge.
          </li>
          <li>
            <strong>Blast</strong> makes longer, stronger streaks.
          </li>
          <li>
            <strong>Stagger</strong> starts streaks from only a few bright pixels, so they come out
            sparse and uneven.
          </li>
        </ul>
        <p>
          <strong>Direction</strong> is <strong>From the right</strong> or{" "}
          <strong>From the left</strong>. Wind only blows sideways. For vertical streaks, such as
          light dripping down the door, choose{" "}
          <strong>Image → Image Rotation → 90° Clockwise</strong>, run Wind, then turn the image
          back with <strong>90° Counter-Clockwise</strong>. The streaks are random, but the result
          you get on <strong>OK</strong> matches the preview you saw in the dialog.
        </p>
        <h2>What is Diffuse for?</h2>
        <p>
          <strong>Filter → Stylize → Diffuse…</strong> gives each pixel the colour of a random
          neighbour up to 2 pixels away. On a large photo it is subtle: edges get a rough, sandy
          look, a bit like seeing the door through frosted glass. <strong>Mode</strong> has four
          options:
        </p>
        <ul>
          <li>
            <strong>Normal</strong> accepts any neighbour.
          </li>
          <li>
            <strong>Darken only</strong> keeps the change only when the neighbour is darker, so dark
            edges spread.
          </li>
          <li>
            <strong>Lighten only</strong> does the opposite and spreads bright edges.
          </li>
          <li>
            <strong>Anisotropic</strong> tries four neighbours and takes the one closest in
            brightness, which roughens edges less and keeps them readable.
          </li>
        </ul>
        <p>
          To make it stronger, repeat it. <strong>Filter → Last Filter</strong>{" "}
          (Cmd/Ctrl+Option/Alt+F) runs Diffuse again with the same mode on a pixel layer, and each
          run scatters the pixels a little further.
        </p>
        <h2>Can I apply the same Stylize look to many photos?</h2>
        <p>
          Yes. Filters are recorded in actions, so you can record Duplicate Layer, Emboss and the
          blend mode change once and play them on other images, or run the action over a folder of
          files with Batch. The{" "}
          <Link href="/blog/record-actions-and-batch-process-images">actions and batch post</Link>{" "}
          walks through it, and the <Link href="/docs/filters">filters docs page</Link> lists every
          filter in each submenu.
        </p>
        <h2>Questions people ask</h2>
        <h3>Does Picstea have Extrude or Tiles in the Stylize menu?</h3>
        <p>
          No. Picstea&apos;s Stylize submenu has Diffuse, Emboss, Find Edges, Oil Paint, Solarize,
          Trace Contour, Wind and Chromatic Aberration. Glowing Edges is in the Filter Gallery
          instead.
        </p>
        <h3>Why is my embossed photo grey?</h3>
        <p>
          Emboss always outputs grey relief. Run it on a copy of the layer and set the copy&apos;s
          blend mode to Overlay or Hard Light to see the relief over the original colours.
        </p>
        <h3>Can I change a Stylize filter after applying it?</h3>
        <p>
          Only on a smart object. Convert the layer first, and the filter appears in the Smart
          filters list in the Properties panel, where you can edit, hide, reorder or delete it. On a
          pixel layer, use undo.
        </p>
        <h3>Is my photo uploaded when I use these filters?</h3>
        <p>
          No. The filters run in your browser, in a background worker, and Picstea has no server
          that receives images.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and try Emboss on a photo with some texture in it.
        </p>
      </>
    ),
  },
  {
    slug: "blur-sharpen-and-smudge-tools-explained",
    title: "Blur, Sharpen and Smudge tools explained",
    description:
      "How Picstea's Blur, Sharpen and Smudge brushes work, what Strength and Size change, when a filter is the better choice, and how Photoshop and GIMP compare.",
    published: "2026-12-14",
    draft: false,
    body: () => (
      <>
        <p>
          The Blur tool softens the pixels you paint over, the Sharpen tool makes their edges
          crisper, and the Smudge tool drags colour along the direction of your stroke. In Picstea
          they are one tool: press R, then choose <strong>Blur</strong>, <strong>Sharpen</strong> or{" "}
          <strong>Smudge</strong> in the options bar, or press Shift+R to cycle through them. Each
          has a <strong>Size</strong>, a <strong>Hardness</strong> and a <strong>Strength</strong>.
          They suit small, local fixes. For the whole photo, a filter from the Filter menu is
          quicker and easier to control.
        </p>
        <p>
          My example is a photo of a bowl of ramen for a small restaurant&apos;s menu. The
          chopsticks and the egg in front are a little soft, a bottle of soy sauce at the back edge
          is sharper than I&apos;d like, and there is a hard line where I patched the tablecloth
          earlier. The photo stays on your device the whole time, because Picstea runs in the
          browser and nothing is uploaded.
        </p>

        <h2>Where is the tool and what are its options?</h2>
        <p>
          Press R, or right-click or hold the toolbar button to open the flyout with Blur, Sharpen
          and Smudge. The options bar shows:
        </p>
        <ul>
          <li>
            <strong>Focus mode</strong>: <strong>Blur</strong>, <strong>Sharpen</strong> or{" "}
            <strong>Smudge</strong>. Blur is the default.
          </li>
          <li>
            <strong>Size</strong>, from 1 to 1000 px, starting at 40 px. [ and ] change it while you
            work.
          </li>
          <li>
            <strong>Hardness</strong>, from 0 to 100%, starting at 0, a fully soft edge.
          </li>
          <li>
            <strong>Strength</strong>, from 1 to 100%, starting at 50%.
          </li>
        </ul>
        <p>
          The tool paints on the active pixel layer. If a selection is active, only the selected
          area changes, which is handy when the brush is bigger than the thing you want to touch.
        </p>

        <h2>How strong is the Blur tool?</h2>
        <p>
          Picstea makes a blurred copy of the layer close to a Gaussian blur and mixes it in where
          you paint. Strength sets the mix: at 100% the painted pixels take on the blurred copy
          fully, and at 50% they move halfway. The blur radius grows with the brush. It is about a
          twelfth of the Size, at least 1 px and at most 8 px, so the default 40 px brush blurs by
          about 3 px, and any brush of roughly 90 px or more reaches the 8 px limit.
        </p>
        <p>
          Within one stroke the effect never goes past the Strength you set, so scrubbing back and
          forth without letting go adds nothing. Release the mouse and paint again to blur the
          result further. For the soy sauce bottle I used a 120 px brush at 100% and painted four or
          five separate strokes until its label stopped catching the eye. Blur softens transparency
          too, so on a cut-out it also feathers the edge.
        </p>
        <p>
          If you want the whole background out of focus, the brush is slow work. Select the
          background and use <strong>Filter → Blur → Gaussian Blur…</strong> instead, or follow the{" "}
          <Link href="/blur-background">blur background guide</Link>.
        </p>

        <h2>What does the Sharpen tool do?</h2>
        <p>
          Sharpen works like a small unsharp mask painted by hand. It compares each pixel with the
          same blurred copy the Blur tool uses and pushes it away from that copy, which raises the
          contrast along edges. The radius follows the brush size in the same way. Strength sets how
          much of the sharpened result you get, and again one stroke never goes past it.
        </p>
        <p>
          On the ramen I sharpened the tips of the chopsticks and the edge of the egg with a 30 px
          brush at about 30%. Sharpening goes wrong fast: light halos appear along dark edges and
          any noise turns gritty. Low Strength and a second stroke are easier to judge than one
          strong pass. Sharpen changes colour only and leaves transparency alone, so painting along
          the border of a cut-out doesn&apos;t add a bright fringe.
        </p>
        <p>
          For a whole photo, <strong>Filter → Sharpen → Unsharp Mask…</strong> gives you Amount,
          Radius and Threshold with a live preview. The{" "}
          <Link href="/sharpen-image">sharpen image guide</Link> covers that route.
        </p>

        <h2>How does Smudge move colour?</h2>
        <p>
          When you press down, Smudge picks up the colours under the tip. As you drag, it lays them
          down along the path and slowly takes on the colours it passes over, like a finger in wet
          paint. Strength sets how far the colour travels. At 100% the starting colour is dragged
          all the way along the stroke; at lower values it fades sooner and the smear is shorter.
          Smudge moves transparency as well as colour, so dragging from an empty area into a shape
          pulls a gap into it.
        </p>
        <p>
          The patched tablecloth had a straight seam between two slightly different whites. A 60 px
          soft brush at 40%, dragged across the seam in short strokes, blended it so it no longer
          reads as a line. Smudge is also good for pulling a stray hair back into a hairline, or for
          blending painted colours in a sky. It smears texture, so on a detailed area such as skin
          or fabric the clone or healing tools usually give a cleaner result.
        </p>

        <h2>How do I keep the original safe?</h2>
        <p>
          All three modes paint directly into the pixels. Before you start, press Cmd/Ctrl+J (
          <strong>Layer → Duplicate Layer</strong>) and work on the copy. Click the eye on the copy
          in the Layers panel to compare, lower its opacity if you went too far, or delete it and
          start over. Each stroke is one undo step, so Cmd/Ctrl+Z takes back exactly one stroke, and
          the History panel lets you jump back several at once.
        </p>

        <h2>How does this compare with Photoshop and GIMP?</h2>
        <p>
          In Photoshop, Blur, Sharpen and Smudge are three separate tools with a blend Mode,
          Strength and a <strong>Sample All Layers</strong> option. Adobe&apos;s help says the
          Sharpen effect builds with each stroke, and the tool has a <strong>Protect Detail</strong>{" "}
          option to reduce artifacts. Its Smudge tool has <strong>Finger Painting</strong>, which
          starts each stroke with the foreground colour instead of the colour under the pointer.
          Picstea has no blend mode, no Protect Detail and no Finger Painting, and it only reads the
          active layer. To blur or smudge what several layers show together, merge them first or
          work on a merged copy.
        </p>
        <p>
          GIMP has a Blur / Sharpen tool under <strong>Tools → Paint Tools → Blur / Sharpen</strong>{" "}
          (Shift+U) with a <strong>Convolve Type</strong> option and a <strong>Rate</strong> that
          builds up with repeated passes; holding Ctrl switches between blur and sharpen. Its Smudge
          tool (S) has Rate, <strong>Flow</strong>, which mixes in the foreground colour, and{" "}
          <strong>No erasing effect</strong>, and GIMP 3 adds <strong>Sample merged</strong>.
          Picstea has no modifier key to flip modes; press Shift+R or click the mode. The{" "}
          <Link href="/photoshop-alternative">Photoshop alternative</Link> and{" "}
          <Link href="/gimp-alternative">GIMP alternative</Link> pages compare the editors more
          broadly.
        </p>

        <h2>What are the limits?</h2>
        <ul>
          <li>
            The tool works on pixel layers only. On a text, shape or smart object layer Picstea
            tells you so; choose <strong>Layer → Rasterize Layer</strong> first or paint on a
            duplicate. Locked and hidden layers can&apos;t be painted.
          </li>
          <li>There is no pen pressure, so the only controls are Strength and repeated strokes.</li>
          <li>
            Retouching strokes aren&apos;t recorded in actions, so they can&apos;t be batched.
          </li>
        </ul>
        <p>
          The <Link href="/docs/retouching">retouching guide</Link> lists the other tools in the
          group, and the{" "}
          <Link href="/blog/dodge-burn-and-sponge-tools-explained">
            Dodge, Burn and Sponge explainer
          </Link>{" "}
          covers the tool next to this one.
        </p>

        <h2>Questions people ask</h2>
        <h3>Why doesn&apos;t painting over the same spot blur it more?</h3>
        <p>
          Within one stroke the effect stops at the Strength you set. Let go of the mouse and paint
          another stroke to blur or sharpen further.
        </p>
        <h3>Can the Sharpen tool fix a blurry photo?</h3>
        <p>
          It can make slightly soft edges look crisper, but it can&apos;t bring back detail the
          camera never recorded. On a badly out-of-focus photo it mostly adds harshness.
        </p>
        <h3>Should I use the Blur tool or the Gaussian Blur filter?</h3>
        <p>
          Use the brush for small spots such as a distracting highlight or a busy corner. For a
          large area, a selection and <strong>Filter → Blur → Gaussian Blur…</strong> is faster and
          gives an even result. On a smart object the filter stays editable as a smart filter.
        </p>
        <h3>Does Smudge work on an empty layer?</h3>
        <p>
          Smudge only moves pixels that are already on the layer, so on a fully transparent layer
          there is nothing to drag. Paint some colour first or work on the photo layer.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink>, press R and try a few soft strokes on your next
          photo.
        </p>
      </>
    ),
  },
  {
    slug: "product-photo-on-a-white-background",
    title: "Put a product photo on a pure white background",
    description:
      "How to cut a product out of a grey backdrop in Picstea and set it on pure white, using Auto Color, the Magic Wand, Polygonal Lasso and Background Eraser.",
    published: "2026-12-15",
    draft: false,
    body: () => (
      <>
        <p>
          To put a product on a pure white background in Picstea, select the backdrop with the Magic
          Wand and the Polygonal Lasso, copy the product to its own layer with{" "}
          <strong>Layer → New → Layer via Copy</strong>, clean the leftover edge with the Background
          Eraser, and put a white fill layer underneath. Fix the colour first with{" "}
          <strong>Image → Auto Color</strong>, square the canvas with{" "}
          <strong>Image → Canvas Size…</strong>, and export a JPEG. Picstea has no one-click AI
          background remover, so you make the cut-out yourself, which on a plain backdrop takes a
          few minutes.
        </p>
        <p>
          My example is a handmade ceramic mug for a small online shop. I shot it by a window on a
          sheet of light grey card, and the photo came out slightly blue. The mug has a straight
          base, a round body and a handle with grey showing through the gap. The photo stays on your
          device the whole time, because Picstea runs in the browser and nothing is uploaded.
        </p>

        <h2>How do I fix the colour cast first?</h2>
        <p>
          Open the photo in the <EditorLink>editor</EditorLink> and choose{" "}
          <strong>Image → Auto Color</strong>. Picstea reads the histogram, ignores the darkest and
          lightest 0.1% of pixels, stretches each colour channel and sets each channel&apos;s
          midtone so the average colour becomes neutral grey. You get a Levels adjustment layer
          called &quot;Auto Color&quot; at the top of the Layers panel, which you can change in the
          Properties panel or hide later. If the photo already uses the full range, Picstea says so
          and adds nothing.
        </p>
        <p>
          On my mug the blue cast went and the glaze looked right again. Auto Color only moves the
          input points and midtones of Levels and leaves the output points alone, so pure white
          stays pure white once the white background goes in under it.
        </p>

        <h2>How do I select the backdrop?</h2>
        <p>
          Click the photo layer in the Layers panel first. The selection tools read the active
          layer, and right now that is the Auto Color layer.
        </p>
        <p>
          Press W for the <strong>Magic Wand</strong>. It starts at a <strong>Tolerance</strong> of
          32 (0 to 255) with <strong>Contiguous</strong> on and <strong>Sample all layers</strong>{" "}
          off. Click the grey card and the wand selects connected pixels close to that colour. Hold
          Shift and click any parts it missed.
        </p>
        <p>
          <strong>Select → Grow</strong> adds neighbouring pixels close in colour to the selection,
          using the wand&apos;s Tolerance and Sample all layers settings.{" "}
          <strong>Select → Similar</strong> does the same across the whole image, connected or not,
          which picked up the grey inside the handle for me. If Grow spills onto the product, undo,
          lower the wand&apos;s Tolerance and try again.
        </p>

        <h2>When is the Polygonal Lasso better?</h2>
        <p>
          The base of the mug sits in a soft shadow, and the wand either stops short of it or eats
          into the base. Press Shift+L until the <strong>Polygonal Lasso</strong> is active, or
          right-click the lasso button and pick it from the flyout.
        </p>
        <p>
          Hold Shift for the first click so the shape adds to the selection (Alt subtracts), then
          click once at each corner along the base. Close the shape by clicking the first point,
          double-clicking or pressing Enter. Backspace removes the last point and Escape cancels the
          shape.
        </p>
        <p>
          Then choose <strong>Select → Inverse</strong> (Cmd/Ctrl+Shift+I) so the selection covers
          the mug. The <Link href="/docs/selections">selections guide</Link> lists every selection
          tool, and{" "}
          <Link href="/blog/expand-contract-and-transform-a-selection">
            Expand, Contract and Transform a Selection
          </Link>{" "}
          shows how to pull the edge in by a pixel or two before you copy.
        </p>

        <h2>How do I lift the product onto its own layer?</h2>
        <p>
          Choose <strong>Layer → New → Layer via Copy</strong>, or press Cmd/Ctrl+J while the
          selection is active. Picstea copies the selected pixels to a new layer in the same place,
          named after the photo layer with &quot;copy&quot; on the end. Click the eye on the
          original to hide it. The original stays there if you need to select again.
        </p>

        <h2>How do I clean up the leftover edge?</h2>
        <p>
          A thin grey rim usually survives along the body and in the corners of the handle. Switch
          to the <strong>Background Eraser</strong> with Shift+E, or right-click the eraser button
          and pick it from the flyout, and make sure the copy layer is active. Its options are:
        </p>
        <ul>
          <li>
            <strong>Size</strong>, from 1 to 1000 px, starting at 40 px.
          </li>
          <li>
            <strong>Hardness</strong>, from 0 to 100%, starting at 80%.
          </li>
          <li>
            <strong>Tolerance</strong>, from 0 to 255, starting at 40.
          </li>
        </ul>
        <p>
          When you press down, the tool takes the colour under that first spot. For the rest of the
          stroke it makes pixels close to that colour transparent and leaves everything else under
          the brush alone. Tolerance is the largest difference allowed in any one channel, and
          colours just past it fade out partly instead of leaving a hard fringe.
        </p>
        <p>
          Start each stroke on the grey and run the brush along the edge; the glaze is far enough
          from grey to stay. The sample is taken once per stroke, so lift the mouse and start again
          where the leftover colour changes. I used a 25 px brush at the default Tolerance for the
          rim and about 60 for the darker grey in the handle. The tool works on pixel layers only,
          and each stroke is one undo step.
        </p>

        <h2>How do I add the pure white background?</h2>
        <p>
          Press D to reset the colours to black and white, then X to swap them so white is the
          foreground colour. Choose <strong>Layer → New → New Fill Layer</strong>. Picstea adds it
          above the active layer, so drag it below the copy in the Layers panel. A fill layer always
          covers the whole canvas, including space you add later.
        </p>
        <p>
          If the mug looks pasted on, double-click its layer to open the Layer Style dialog and add
          a soft <strong>Drop Shadow</strong>.
        </p>

        <h2>How do I make it square and export it?</h2>
        <p>
          My photo was 3000 × 2000 px. <strong>Image → Canvas Size…</strong> with Width and Height
          set to 3000 and the centre <strong>Anchor</strong> gives a square with the mug in the
          middle, and the fill layer grows with it. Tick{" "}
          <strong>Relative (add to the current size)</strong> to type how much to add instead.{" "}
          <strong>Image → Image Size…</strong> scales the document down afterwards if you need a
          smaller file.
        </p>
        <p>
          Then use <strong>File → Export As…</strong> and pick JPEG. Quality starts at 90%. JPEG has
          no transparency, so the white is part of the file. For a cut-out you can reuse, hide the
          fill layer and export a PNG too; the{" "}
          <Link href="/make-background-transparent">transparent background guide</Link> covers that
          version.
        </p>

        <h2>How does this compare with remove.bg, Canva and Photoshop?</h2>
        <p>
          Canva&apos;s help centre says that as of 1 December 2026 remove.bg&apos;s background
          removal moved to Canva, and its self-serve API stopped taking requests that day. It now
          lives on as Canva&apos;s Background Remover, which Canva says is included with paid plans
          and which works on images in your Canva account. Picstea has nothing like it. The{" "}
          <Link href="/canva-alternative">Canva alternative</Link> page compares the two editors
          more broadly.
        </p>
        <p>
          Photoshop&apos;s Background Eraser has Sampling, Limits and Tolerance settings and a{" "}
          <strong>Protect Foreground Color</strong> option, according to Adobe&apos;s help.
          Picstea&apos;s always samples at the start of the stroke, has only Tolerance, and has no
          Protect Foreground Color, so with a product close in colour to its backdrop you will rely
          on the lasso more. The <Link href="/photoshop-alternative">Photoshop alternative</Link>{" "}
          page has the wider comparison.
        </p>

        <h2>Questions people ask</h2>
        <h3>Does Picstea have a one-click background remover?</h3>
        <p>
          No. There is no AI subject detection, and Object Selection is still planned. You have the
          Magic Wand, Color Range, the lassos and the Background Eraser, which work best on a plain
          backdrop.
        </p>
        <h3>Will the Auto Color layer tint my white background?</h3>
        <p>
          No, pure white stays pure white under it. To limit it to the product, move it directly
          above the product layer and choose <strong>Layer → Create Clipping Mask</strong>.
        </p>
        <h3>Why did the Background Eraser remove part of my product?</h3>
        <p>
          Either the stroke started on the product or the Tolerance is too high for a product close
          in colour to the backdrop. Undo, lower the Tolerance and start the next stroke on the
          backdrop.
        </p>
        <h3>Should I save the JPEG or a project?</h3>
        <p>
          Both, if you might come back to it. <strong>File → Save Project As…</strong> keeps every
          layer in a .picstea file, so you can change the shadow or canvas size and export again.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and try it on your next product shot.
        </p>
      </>
    ),
  },
  {
    slug: "maximum-minimum-dither-and-hsb-hsl-filters",
    title: "Maximum, Minimum, Dither and HSB/HSL explained",
    description:
      "What Picstea's Maximum, Minimum, Dither and HSB/HSL filters do, with settings for thickening thin lines in a scan, removing specks and a retro dithered look.",
    published: "2026-12-16",
    draft: false,
    body: () => (
      <>
        <p>
          Maximum, Minimum, Dither and HSB/HSL sit in Picstea&apos;s <strong>Filter → Other</strong>{" "}
          submenu. <strong>Maximum</strong> makes every pixel take the lightest value around it,
          which spreads light areas and thins dark lines. <strong>Minimum</strong> takes the darkest
          value, which thickens dark lines. <strong>Dither</strong> cuts the image down to a few
          levels per channel and fakes the missing tones with dot patterns. <strong>HSB/HSL</strong>{" "}
          stores hue, saturation and brightness in the red, green and blue channels, and converts
          back. Below I use the first three on one scanned ink drawing with thin lines and dust
          specks, headed for a two-tone flyer.
        </p>

        <h2>Where are these filters and how do they apply?</h2>
        <p>
          Open the scan in the <EditorLink>editor</EditorLink>, select its layer and choose{" "}
          <strong>Filter → Other</strong>. The <Link href="/docs/filters">filters guide</Link> lists
          the rest of the menu. Each of the four opens a dialog with a <strong>Preview</strong>{" "}
          checkbox, then <strong>Cancel</strong> and <strong>OK</strong>.
        </p>
        <p>
          Filters work on pixel layers. On a pixel layer the result replaces the pixels, as one undo
          step, and only inside the selection if there is one. Text and shape layers can&apos;t be
          filtered. On a smart object the filter becomes a smart filter you can change or remove
          later, so if you want to experiment, choose{" "}
          <strong>Layer → Smart Object → Convert to Smart Object</strong> first. The{" "}
          <Link href="/docs/smart-objects-and-smart-filters">smart objects guide</Link> explains how
          those work. Like the rest of Picstea, all of this runs in your browser and the scan is
          never uploaded.
        </p>

        <h2>How do I make thin lines in a scan thicker?</h2>
        <p>
          Choose <strong>Filter → Other → Minimum…</strong>. It has two settings:
        </p>
        <ul>
          <li>
            <strong>Radius</strong>, from 1 to 100 px, starting at 1 px.
          </li>
          <li>
            <strong>Preserve</strong>: <strong>Squareness</strong> (the default) or{" "}
            <strong>Roundness</strong>.
          </li>
        </ul>
        <p>
          For each pixel, Minimum looks at the pixels within the radius and keeps the darkest value
          it finds, separately for red, green and blue. On dark ink over white paper every line
          grows by the radius on each side, so a radius of 1 adds about 2 px to a line&apos;s width.
          Try 1 first and check the preview at 100% before going higher; past 2 or 3, small gaps
          between lines and the insides of letters start to close up.
        </p>
        <p>
          Squareness looks at a square around each pixel and is the faster option, but line ends and
          curves pick up square corners at larger radii. Roundness uses a disc, so the grown lines
          keep round ends. For ink drawings I&apos;d pick Roundness whenever the radius is above 1.
        </p>
        <p>
          <strong>Filter → Other → Maximum…</strong> has the same two settings and does the
          opposite: it keeps the lightest value, so light areas grow and dark lines get thinner. Use
          it when a scan is too heavy, or on white lines over a dark background, where it thickens
          them.
        </p>

        <h2>How do I remove small specks without losing the lines?</h2>
        <p>
          Run the two filters one after the other. First <strong>Maximum</strong> with a radius of
          1: any dark speck or line up to about 2 px wide disappears, and everything thicker gets
          thinner. Then <strong>Minimum</strong> with the same radius and the same Preserve option:
          the lines that survived grow back to roughly their old width, and the specks don&apos;t
          return because nothing is left of them to grow.
        </p>
        <p>
          This also deletes real detail as fine as the specks, such as hairline hatching, so keep
          the radius at 1 or 2. I work on a duplicate (Cmd/Ctrl+J) and toggle its eye in the Layers
          panel to compare. Running the pair the other way round, Minimum and then Maximum, fills
          small light holes in dark areas instead. After a Maximum,{" "}
          <strong>Filter → Last Filter</strong> (Cmd/Ctrl+Option/Alt+F) repeats the previous filter
          with the same settings, which helps when you have several pages to clean.
        </p>
        <p>
          Both filters change only the colour channels and leave transparency as it was, so use them
          on an opaque layer such as a scan, not on a cut-out. They also can&apos;t run on a layer
          mask, because masks aren&apos;t pixel layers. To grow or shrink a selection by a few
          pixels, see{" "}
          <Link href="/blog/expand-contract-and-transform-a-selection">
            Expand, Contract and Transform a Selection
          </Link>
          .
        </p>

        <h2>How do I give the drawing a retro dithered look?</h2>
        <p>
          Choose <strong>Filter → Other → Dither…</strong>. Its settings are:
        </p>
        <ul>
          <li>
            <strong>Levels per channel</strong>, from 2 to 64, starting at 4.
          </li>
          <li>
            <strong>Pattern</strong>: <strong>Diffusion (Floyd–Steinberg)</strong>,{" "}
            <strong>Ordered (Bayer)</strong> or <strong>Noise</strong>.
          </li>
        </ul>
        <p>
          Levels applies to red, green and blue separately. At 2 each channel is either fully on or
          off, which leaves eight colours: black, white, red, green, blue, cyan, magenta and yellow.
          At 4 you get 64 colours. Diffusion pushes the rounding error of each pixel onto its
          neighbours and gives an even, grainy scatter. Ordered uses a repeating 4 × 4 grid and
          gives the crosshatch look of old computer graphics. Noise adds random variation before
          rounding.
        </p>
        <p>
          For a true black-and-white result, the layer needs to be grey first. Dither reads the
          layer&apos;s own pixels and ignores adjustment layers above it, so add{" "}
          <strong>Image → Adjustments → Black &amp; White…</strong>, then select that adjustment
          layer and choose <strong>Layer → Merge Down</strong> (Cmd/Ctrl+E) to bake it into the
          drawing. Now Dither at 2 levels with Diffusion or Ordered gives pure black and white
          pixels. Noise is the exception: it picks a random value for each channel separately, so
          even a grey layer comes out with coloured specks.
        </p>
        <p>
          The Noise pattern keeps the same random seed while the dialog is open, so the result
          matches the preview. Open the dialog again and Noise starts from a new random pattern. If
          you want hard black and white with no dot pattern at all, Threshold is the tool; see{" "}
          <Link href="/blog/turn-a-photo-into-a-stencil-with-threshold">
            Turn a photo into a stencil with Threshold
          </Link>
          .
        </p>
        <p>
          Picstea has no GIF export, so save a dithered image as PNG. JPEG compression smears the
          single-pixel dots.
        </p>

        <h2>What does HSB/HSL do?</h2>
        <p>
          <strong>Filter → Other → HSB/HSL…</strong> has one setting, <strong>Conversion</strong>,
          with four choices: <strong>RGB to HSB</strong>, <strong>RGB to HSL</strong>,{" "}
          <strong>HSB to RGB</strong> and <strong>HSL to RGB</strong>. RGB to HSB writes each
          pixel&apos;s hue into the red channel, its saturation into green and its brightness into
          blue. The image turns into false colours: greys become shades of blue, and the red channel
          jumps wherever the hue changes.
        </p>
        <p>
          The idea is to run another filter while the image is in that form, then convert back with
          the matching choice. A blur at that point softens hue, saturation and brightness rather
          than red, green and blue. Few people will need it. Picstea has no Channels panel yet, so
          you can&apos;t filter one of those channels on its own, and the round trip isn&apos;t
          exact: hue is stored in 256 steps instead of 360 degrees, so colours can shift slightly.
          Convert back with the same model you converted to; HSB to RGB on an HSL image gives wrong
          colours.
        </p>

        <h2>How do these compare with Photoshop and GIMP?</h2>
        <p>
          Adobe&apos;s Photoshop Elements help describes Maximum and Minimum the same way: each
          replaces a pixel&apos;s brightness with the highest or lowest value of the pixels within
          the radius. The <Link href="/photoshop-alternative">Photoshop alternative</Link> page
          covers the wider differences.
        </p>
        <p>
          GIMP keeps its Dither filter under <strong>Colors → Dither…</strong>. It has separate
          level sliders for red, green, blue and alpha and more methods, among them Floyd–Steinberg,
          Bayer, random, arithmetic and blue noise, plus a seed you can change. Picstea&apos;s
          Dither has one level setting for all three colour channels, three patterns, and leaves
          alpha alone. The <Link href="/gimp-alternative">GIMP alternative</Link> page compares the
          two editors more broadly.
        </p>

        <h2>Questions people ask</h2>
        <h3>Which one thickens black lines, Maximum or Minimum?</h3>
        <p>
          Minimum. It keeps the darkest value within the radius, so dark lines spread. Maximum keeps
          the lightest value and thins them.
        </p>
        <h3>Can I undo a filter or change it later?</h3>
        <p>
          Each filter is one undo step (Cmd/Ctrl+Z). To change the settings later, convert the layer
          to a smart object before filtering, and the filter is added as a smart filter.
        </p>
        <h3>Why does my dithered image have coloured dots?</h3>
        <p>
          Either the layer still has colour, or you chose the Noise pattern, which varies each
          channel on its own. Merge a Black &amp; White adjustment into the layer and use Diffusion
          or Ordered at 2 levels.
        </p>
        <h3>Can I use these filters in an action or batch?</h3>
        <p>
          Yes. Filters are recorded in actions with their settings, so you can record a Maximum and
          Minimum pair once and play it over up to 200 scans with Batch. The{" "}
          <Link href="/docs/actions-batch-colours-and-history">actions guide</Link> shows how.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and try the Maximum and Minimum pair on your next
          scan.
        </p>
      </>
    ),
  },
  {
    slug: "restore-an-old-photo-picstea-vs-photoshop-gimp",
    title: "Restore an old photo: Picstea vs Photoshop, GIMP",
    description:
      "Clean dust, scratches and faded colour from a scanned family photo in your browser, and how the same job goes in Photoshop and GIMP.",
    published: "2026-12-17",
    draft: false,
    body: () => (
      <>
        <p>
          To restore an old scanned photo in Picstea, duplicate the scan layer, run{" "}
          <strong>Filter → Noise → Dust &amp; Scratches…</strong> on the background and other quiet
          areas, paint over the larger scratches and cracks with the{" "}
          <strong>Spot Healing Brush</strong>, and add <strong>Image → Auto Color</strong> to bring
          back the faded colour. Photoshop has the same filter and brush, plus an AI Photo
          Restoration neural filter. GIMP has Despeckle and a Heal tool.
        </p>
        <p>
          The example in this post is a 1970s colour print of two people at a lake, scanned at 600
          ppi. It has white dust specks everywhere, a long scratch across the sky, a crease near one
          corner and the orange-pink cast that old colour prints often get.
        </p>

        <h2>Which scan files can I open?</h2>
        <p>
          Scanners usually save JPEG, PNG or TIFF, and Picstea opens all three in{" "}
          <EditorLink>the editor</EditorLink>. TIFF files can be 1, 8 or 16 bits per channel, grey,
          RGB or palette, and 16-bit scans are brought down to 8 bits per channel when they open.
          CMYK, floating-point and BigTIFF files are refused with a message saying so. The{" "}
          <Link href="/docs/file-formats">file formats guide</Link> has the full list.
        </p>
        <p>
          A document can be up to 12,000 px on a side and 36 megapixels. A 6 × 4 inch print at 600
          ppi is 3600 × 2400 px, well inside that. The scan is read by your browser and nothing is
          uploaded. If the photo went in a little crooked, straighten it first with the Crop tool,
          as the{" "}
          <Link href="/blog/straighten-document-photo-picstea-vs-photoshop-gimp">
            straightening post
          </Link>{" "}
          shows.
        </p>

        <h2>How do I remove dust specks without blurring faces?</h2>
        <p>
          Press <strong>Cmd/Ctrl+J</strong> to duplicate the layer and work on the copy, so you can
          compare with the original by hiding it. Then choose{" "}
          <strong>Filter → Noise → Dust &amp; Scratches…</strong>. It has two settings:
        </p>
        <ul>
          <li>
            <strong>Radius</strong> (1 to 100 px, default 1): how far around each pixel the filter
            looks. It works out the median colour of that area.
          </li>
          <li>
            <strong>Threshold</strong> (0 to 255 levels, default 0): how far a pixel has to be from
            that median before it gets replaced. At 0, every pixel that differs is replaced, and the
            filter acts like a plain Median filter.
          </li>
        </ul>
        <p>
          Dust specks are much lighter or darker than their surroundings, so they cross the
          threshold, while film grain and fine detail usually stay below it. With{" "}
          <strong>Preview</strong> on, set Radius a little wider than the largest specks (2 to 4 px
          is a good start at 600 ppi), raise Threshold until the grain in the water comes back, then
          lower it a few levels until the specks are gone again.
        </p>
        <p>
          The filter still softens eyelashes, catchlights and small lettering, so keep it off faces
          by selecting first. Draw around the sky, water and grass with the Lasso, soften the edge
          with <strong>Select → Modify → Feather…</strong> (8 px is a good start), and the filter
          only changes the selected area, fading out at the feathered edge. The faces can get a
          gentler second pass with Radius 1, or be cleaned by hand.
        </p>
        <p>
          The <Link href="/blog/reduce-noise-and-grain-in-a-night-photo">noise post</Link> compares
          Dust &amp; Scratches with Despeckle, Median and Reduce Noise for scans that are grainy all
          over.
        </p>

        <h2>How do I fix scratches and creases?</h2>
        <p>
          The filter can&apos;t remove a long scratch without wiping out the detail around it. Pick
          the <strong>Spot Healing Brush</strong> (press Shift+J until it is active, or hold the
          healing group in the toolbar). It has only <strong>Size</strong> and{" "}
          <strong>Hardness</strong>; [ and ] change the size. Make the brush slightly wider than the
          scratch and drag along it.
        </p>
        <p>
          When you press, the brush looks at eight patches around the spot, about one and a half
          brush widths away, and picks the one whose average colour best matches the ring right
          around the brush. It copies texture from there for the whole stroke and adjusts the tone
          to fit the surroundings. The source is chosen once per stroke, so use short strokes: a
          long drag that crosses from sky into trees keeps copying sky.
        </p>
        <p>
          The crease near the corner ran through a tree line, and the Spot Healing Brush kept
          picking sky. For that I switched to the <strong>Healing Brush</strong>, Alt-clicked
          (Option-clicked on a Mac) on a clean stretch of the same trees to set the source, and
          painted over the crease. With <strong>Aligned</strong> on, the source moves with your
          brush from stroke to stroke. <strong>Sample</strong> can be <strong>Current layer</strong>{" "}
          or <strong>All layers</strong>. Where a piece of the print was missing entirely, the{" "}
          <strong>Clone Stamp</strong> (S) copies pixels exactly, without the tone matching. The{" "}
          <Link href="/docs/retouching">retouching guide</Link> covers all three tools.
        </p>
        <p>
          The healing and clone tools paint on pixel layers only. Each stroke is one undo step, so
          if one picks the wrong texture, press Cmd/Ctrl+Z and try a shorter one.
        </p>

        <h2>How do I bring back faded colour?</h2>
        <p>
          Choose <strong>Image → Auto Color</strong>. Picstea measures the image&apos;s red, green
          and blue histograms, ignoring the darkest and lightest 0.1% of pixels so a few stray
          specks don&apos;t throw it off. It stretches each channel to the full range, then sets
          each channel&apos;s midtone so the average colour comes out neutral grey. On a print with
          an even orange cast, that pulls the colours back toward neutral.
        </p>
        <p>
          The result is added as a Levels adjustment layer named Auto Color, so the pixels
          underneath stay as they are. Hide it to compare, and edit its per-channel settings in the
          Properties panel if skin tones go too cool. If the photo was meant to look warm,{" "}
          <strong>Image → Auto Tone</strong> (Cmd/Ctrl+Shift+L) stretches each channel without the
          grey balancing, and <strong>Image → Auto Contrast</strong> stretches all channels together
          so the colour balance stays. If the image already uses the full range, Picstea says so and
          adds nothing. The{" "}
          <Link href="/blog/levels-and-curves-explained">Levels and Curves post</Link> explains the
          sliders.
        </p>
        <p>
          When you&apos;re done, <strong>File → Export As…</strong> (Cmd/Ctrl+Shift+E) saves a JPEG
          or PNG for sharing or printing. Save a .picstea project as well if you want to come back
          to the layers later.
        </p>

        <h2>How does Photoshop do it?</h2>
        <p>
          Photoshop has the same filter at <strong>Filter → Noise → Dust &amp; Scratches</strong>,
          with Radius and Threshold, and Adobe describes it as reducing noise by changing dissimilar
          pixels. Its Spot Healing Brush has a choice of types: Adobe recommends Content-Aware for
          areas with a repeating pattern and Proximity Match for areas with more uniform detail and
          colour. Picstea&apos;s Spot Healing Brush has one mode, closer to Proximity Match.
        </p>
        <p>
          The bigger difference is <strong>Filter → Neural Filters → Photo Restoration</strong>, an
          AI filter Adobe made for fixing old family photos and restoring prints. Most neural
          filters have to be downloaded before first use, and Adobe says an internet connection is
          needed to get the full benefit from them. Picstea has nothing like it. Each step above is
          a filter or brush you set yourself. The{" "}
          <Link href="/photoshop-alternative">Photoshop alternative</Link> page compares the two
          more broadly.
        </p>

        <h2>How does GIMP do it?</h2>
        <p>
          GIMP&apos;s closest filter is <strong>Filters → Enhance → Despeckle…</strong>. Its manual
          says it is meant for dust and scratches on scans and replaces each pixel with the median
          of its neighbours, with Median and Adaptive types and a Recursive option. The manual also
          advises selecting the defects first, the same reason I selected around the faces above.
          For scratches, GIMP&apos;s Heal tool takes its source from a Ctrl-click, much like
          Picstea&apos;s Healing Brush with Alt-click. Picstea&apos;s Despeckle, by contrast, has no
          settings at all, so for scans Dust &amp; Scratches is the one to use. More in the{" "}
          <Link href="/gimp-alternative">GIMP alternative</Link> comparison.
        </p>

        <h2>Questions people ask</h2>
        <h3>Can Picstea restore an old photo automatically?</h3>
        <p>
          No. There is no AI restoration filter. Auto Color handles the colour in one click, but
          dust, scratches and creases are fixed with Dust &amp; Scratches and the healing brushes.
        </p>
        <h3>Why does Dust &amp; Scratches make my photo blurry?</h3>
        <p>
          The Threshold is too low or the Radius too high. Raise Threshold until grain comes back,
          keep Radius just above the size of the specks, and select around faces before you run it.
        </p>
        <h3>Can I undo the Auto Color change later?</h3>
        <p>
          Yes. It is a Levels adjustment layer, so you can hide it, delete it or change its levels
          at any time, also after reopening a .picstea project.
        </p>
        <h3>Can I restore a black-and-white photo the same way?</h3>
        <p>
          Yes, the dust and scratch steps are the same. Skip Auto Color and use Auto Contrast or
          Levels for a faded print. The{" "}
          <Link href="/black-and-white-photo">black and white photo</Link> guide covers tone control
          and a sepia look with Gradient Map.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and start with Dust &amp; Scratches on your own
          scan.
        </p>
      </>
    ),
  },
  {
    slug: "edit-anchor-points-on-a-path",
    title: "Add, delete and convert anchor points",
    description:
      "How Picstea's Add Anchor Point, Delete Anchor Point, Convert Point and Path Selection tools fix a path, using a traced product cut-out as the example.",
    published: "2026-12-18",
    draft: false,
    body: () => (
      <>
        <p>
          To change the shape of a path in Picstea after it is drawn, use the four tools that share
          the Pen and Direct Selection slots in the toolbar. <strong>Add Anchor Point</strong> puts
          a new point on a segment where you click. <strong>Delete Anchor Point</strong> removes the
          point you click. <strong>Convert Point</strong> turns a corner into a smooth curve, or
          back. <strong>Path Selection</strong> moves a whole path. I&apos;ll use them on one job: a
          phone photographed on a plain grey table, where a path traced from a quick selection needs
          tidying before it becomes a clean cut-out.
        </p>

        <h2>Where are the anchor point tools?</h2>
        <p>
          In the <EditorLink>editor</EditorLink>, the Pen slot holds <strong>Pen</strong>,{" "}
          <strong>Add Anchor Point</strong>, <strong>Delete Anchor Point</strong> and{" "}
          <strong>Convert Point</strong>. The slot below it holds <strong>Path Selection</strong>{" "}
          and <strong>Direct Selection</strong>. Right-click a slot, or hold the mouse button on it,
          to open the flyout with the other tools. Each slot shows the tool you used last. From the
          keyboard, P picks the Pen slot and Shift+P steps through its four tools; A picks the other
          slot and Shift+A switches between Path Selection and Direct Selection.
        </p>
        <p>
          Each tool shows a short hint in the options bar, next to four buttons for the work path:{" "}
          <strong>Selection</strong>, <strong>Mask</strong>, <strong>Shape</strong> and{" "}
          <strong>Delete Path</strong>. The tools work on three kinds of path: the work path, a path
          shape layer and a layer&apos;s vector mask. For a shape or a mask, the layer has to be the
          active one and unlocked. Drawing paths from scratch is covered in{" "}
          <Link href="/blog/how-to-use-the-pen-tool">How to use the Pen tool</Link>. Like the rest
          of Picstea, all of this runs in your browser and the photo is never uploaded.
        </p>

        <h2>How do I turn a selection into a path?</h2>
        <p>
          For the phone, tracing a selection is quicker than drawing every point by hand. Press W
          for the Magic Wand and click the grey table. With its default Tolerance of 32 and
          Contiguous on, it picks up the even background. Choose <strong>Select → Inverse</strong>{" "}
          so the phone is selected instead.
        </p>
        <p>
          Then choose <strong>Select → Make Work Path from Selection…</strong>. The dialog asks for
          a <strong>Tolerance (px)</strong> between 0.5 and 10, starting at 1. Lower values follow
          the selection more closely and give you more points. For a product with smooth edges, 2 or
          3 is a good start, because you will clean up the outline anyway. Click <strong>OK</strong>{" "}
          and the selection turns into the work path, an outline that is not a layer but is saved
          with the project.
        </p>
        <p>
          Every traced point is a corner point, so the rounded corners of the phone come out as
          short straight steps. If the selection is very detailed, Picstea refuses with &quot;The
          selection is too detailed for a path. Try a larger tolerance.&quot; A path holds up to
          4,096 points in total.
        </p>

        <h2>How do I delete extra points?</h2>
        <p>
          A traced path usually has a few points along edges that should be straight, and each one
          adds a small kink. Pick <strong>Delete Anchor Point</strong> and click those points. The
          neighbours on either side join up, so a long side of the phone with three stray points
          becomes one clean line once you remove them.
        </p>
        <p>
          A part of the path left with fewer than two points disappears. If that would leave a path
          shape layer with no path at all, Picstea stops and shows &quot;A shape needs at least one
          point. Delete the layer instead.&quot; With <strong>Direct Selection</strong> you can do
          the same by clicking a point and pressing Delete or Backspace, which is handy when you are
          already moving points around.
        </p>

        <h2>How do I make a sharp corner smooth?</h2>
        <p>
          Use <strong>Convert Point</strong>. Click a corner point and Picstea gives it two handles
          pointing along the line between its neighbours, each a quarter of that distance long, so
          the path bends smoothly through it. Click a smooth point and it goes back to a sharp
          corner with no handles.
        </p>
        <p>
          On the phone, delete the extra steps on each rounded corner first, leaving one point near
          the middle of the curve, then click that point with Convert Point. If the curve is too
          tight or too loose, drag out of the point instead of clicking: the handles follow the
          pointer, both the same length and pointing in opposite directions. Drag a single handle
          with Convert Point to move it on its own and give the point an uneven curve, for example
          where a rounded corner meets a straight side.
        </p>
        <p>
          With <strong>Direct Selection</strong> you can do this without switching tools: Alt-click
          a point to switch it between corner and smooth, and Alt-drag a handle to move it without
          its partner.
        </p>

        <h2>When should I add an anchor point?</h2>
        <p>
          Add a point when one segment has to follow a shape it can&apos;t make on its own, such as
          the camera bump on the back of the phone. Pick <strong>Add Anchor Point</strong> and click
          a segment. The new point lands where you click, and the curve keeps its exact shape: on a
          curved segment it becomes a smooth point, on a straight one it is a corner. Then drag it
          into place with Direct Selection. Two or three well-placed points usually work better than
          many close together.
        </p>

        <h2>How do I move the whole path?</h2>
        <p>
          Pick <strong>Path Selection</strong> and drag anywhere on the path. Every part of it moves
          together, which helps if the outline sits a pixel or two off the edge. Each drag is one
          undo step. Clicking a path and then pressing the arrow keys nudges the part you clicked by
          1 px, or 10 px with Shift. Direct Selection works the other way round: dragging a line
          between two points moves just that part of the path.
        </p>

        <h2>How do I turn the path into a cut-out?</h2>
        <p>
          With the photo layer active, click <strong>Mask</strong> in the options bar, or choose{" "}
          <strong>Layer → Vector Mask → Add Vector Mask from Path</strong>. The table disappears and
          the phone stays, with edges as smooth as the path. Nothing is deleted, and the mask moves,
          scales and rotates with the layer.
        </p>
        <p>
          The mask takes a copy of the path, so the work path is still there afterwards. Click{" "}
          <strong>Delete Path</strong> to remove it, so that the anchor point tools only show the
          mask&apos;s points and you edit the right outline. You can switch the mask off and on in{" "}
          <strong>Layer → Vector Mask</strong> to compare. For a PNG with a transparent background,
          choose <strong>File → Export As…</strong> and pick PNG. The{" "}
          <Link href="/docs/paths-and-the-pen-tool">paths and the Pen tool</Link> guide lists the
          other path commands, including <strong>Shape from Path</strong>.
        </p>

        <h2>How does this compare with Photoshop and GIMP?</h2>
        <p>
          Photoshop has the same three tools in its Pen group, and its help pages describe them in
          the same terms: Add Anchor Point adds points to an existing path, Delete Anchor Point
          removes them, and Convert Point switches a point between straight and curved. The{" "}
          <Link href="/photoshop-alternative">Photoshop alternative</Link> page covers the wider
          differences.
        </p>
        <p>
          GIMP has a single Paths tool with three modes, Design, Edit and Move, and you switch
          between them with modifier keys or the tool options. Move mode is the closest match to
          Path Selection. See the <Link href="/gimp-alternative">GIMP alternative</Link> comparison
          for more.
        </p>

        <h2>Questions people ask</h2>
        <h3>Is there a Paths panel?</h3>
        <p>
          Not yet. Each document keeps one work path. To keep an outline, turn it into a vector mask
          or a shape layer before you draw or trace a new one.
        </p>
        <h3>Can I edit the points of a rectangle or ellipse shape?</h3>
        <p>
          Not those two. Rectangles, rounded rectangles, ellipses and lines are their own kind of
          shape layer. Polygons, stars and custom shapes are drawn as path shapes, like Pen shapes
          and <strong>Shape from Path</strong>, so their points can be edited.
        </p>
        <h3>Why don&apos;t the anchor point tools show my vector mask?</h3>
        <p>
          The mask&apos;s layer has to be the active layer, and it can&apos;t be locked. Select it
          in the Layers panel, or unlock it, and its points appear.
        </p>
        <h3>Can I undo an anchor point change?</h3>
        <p>
          Yes. Every add, delete, convert or drag is one undo step, and you can go back further in
          the History panel.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and try Convert Point on a traced path of your own.
        </p>
      </>
    ),
  },
  {
    slug: "make-a-normal-map-from-a-photo",
    title: "Make a normal map from a photo",
    description:
      "Turn a brick or stone texture into a normal map in your browser with Picstea: Strength, Blur and Invert height, maps that still tile, and flipping green.",
    published: "2026-12-19",
    draft: false,
    body: () => (
      <>
        <p>
          To make a normal map from a photo in Picstea, open the texture, duplicate its layer and
          choose <strong>Filter → 3D → Normal Map…</strong>. Set <strong>Strength</strong> for the
          depth, raise <strong>Blur</strong> until the photo&apos;s noise disappears, tick{" "}
          <strong>Invert height</strong> if the dark parts should stick out, and export a PNG. The
          green channel points up (OpenGL style), which is what Blender, Godot and Unity expect.
        </p>
        <p>
          The example is a 1024 × 1024 px photo texture of a wall, red bricks with pale mortar, that
          already tiles. If yours doesn&apos;t tile yet, start with{" "}
          <Link href="/blog/make-a-seamless-texture-picstea-vs-photoshop-gimp">
            the seamless texture post
          </Link>
          . Everything runs in your browser, so the photo stays on your device and nothing is
          uploaded.
        </p>

        <h2>What does the filter read from the photo?</h2>
        <p>
          A normal map tells a 3D program which way each point of a surface faces, so a flat wall
          can catch light as if it had depth. Picstea&apos;s filter treats brightness as height:
          bright pixels are high, dark pixels are low. For each pixel it compares the neighbours to
          the left and right and the ones above and below, and writes the slope into the red and
          green channels. A flat area comes out as RGB 128, 128, 255, the light blue you see in most
          normal maps.
        </p>
        <p>
          The guess is wrong wherever brightness and height disagree. A dark stain becomes a dent
          and a painted white line becomes a ridge. A slow change in light across the wall does
          little harm, because the difference between neighbouring pixels is tiny. Hard shadows do
          show up, so a photo taken on an overcast day works better than one in low sun.
        </p>

        <h2>Which settings work for a brick wall?</h2>
        <p>
          Open the texture in <EditorLink>the editor</EditorLink>, press Cmd/Ctrl+J to duplicate the
          layer, and run <strong>Filter → 3D → Normal Map…</strong> on the copy. The dialog has
          three settings and a <strong>Preview</strong> box:
        </p>
        <ul>
          <li>
            <strong>Strength</strong> (0.1 to 50, default 4): how steep the slopes get. Red and
            green move further from 128 as it goes up.
          </li>
          <li>
            <strong>Blur</strong> (0 to 50 px, default 1): smooths the height before the slopes are
            measured. At 0, camera noise and JPEG blocks turn into grit on the surface.
          </li>
          <li>
            <strong>Invert height</strong> (off by default): makes dark pixels high and bright
            pixels low.
          </li>
        </ul>
        <p>
          On this wall the mortar is paler than the bricks, so with the default settings the mortar
          stands out and the bricks sink in. Tick <strong>Invert height</strong> and the bricks come
          forward. Then try Blur at 2 px and raise Strength until the brick edges read clearly. More
          Blur also makes the slopes gentler, so the two usually go up together.
        </p>
        <p>
          The size of the texture matters too. The filter compares pixels that sit next to each
          other, and in a larger version of the same photo those pixels are more alike. A 2048 px
          texture therefore needs a higher Strength than a 1024 px one for the same look. The same
          thing affects the preview: layers above 2 megapixels are previewed at a reduced size, and
          the preview can look stronger than the final map. Press <strong>OK</strong>, check the
          result at 100%, and undo with Cmd/Ctrl+Z if you want another go.
        </p>
        <p>
          The filter reads the layer&apos;s own pixels and ignores adjustment layers above it. If
          you want to darken a stain with Levels or Curves first, choose{" "}
          <strong>Layer → Merge Down</strong> (Cmd/Ctrl+E) on the adjustment before you run Normal
          Map.
        </p>

        <h2>How do I keep the normal map tileable?</h2>
        <p>
          The filter doesn&apos;t wrap around. At the border it repeats the edge pixel instead of
          looking at the opposite side, so a texture that tiles perfectly can give a normal map with
          a thin line at every join. A higher Blur makes that line wider. The fix is to let the
          filter see the neighbouring tiles:
        </p>
        <ol>
          <li>
            Choose <strong>Image → Canvas Size…</strong>, enter 2048 × 2048 and set the{" "}
            <strong>Anchor</strong> to the top left.
          </li>
          <li>
            Press Cmd/Ctrl+J and choose <strong>Layer → Align → Align Right Edges</strong>. Press
            Cmd/Ctrl+J again and choose <strong>Align Bottom Edges</strong>. Press it a third time
            and choose <strong>Align Left Edges</strong>. The four copies now fill the canvas.
          </li>
          <li>
            Choose <strong>Layer → Flatten Image</strong>, duplicate the result and run Normal Map
            on the copy.
          </li>
          <li>
            Choose <strong>Image → Canvas Size…</strong> again, enter 1024 × 1024 and set the Anchor
            to the centre.
          </li>
        </ol>
        <p>
          The canvas now shows the middle of the four tiles, where every pixel had real neighbours.
          The picture is shifted by half a tile compared with the file you started from, so export
          the colour texture from this document as well. The two layers line up with each other, and
          both tile.
        </p>
        <p>
          A document can have at most 36 megapixels, so the largest square texture you can double
          this way is 3000 × 3000 px. The layer also has to be exactly as big as the canvas before
          you start. If you cropped the photo earlier without <strong>Delete cropped pixels</strong>
          , the hidden part is still there and the copies won&apos;t meet.
        </p>

        <h2>How do I export it, and do I need to flip green?</h2>
        <p>
          With the normal map layer on top, choose <strong>File → Export As…</strong> and pick PNG.
          JPEG compression changes pixel values, which would tilt the directions stored in the map.
          Then hide that layer and export the colour texture. Picstea works in 8 bits per channel,
          so very smooth, shallow curves can show faint steps; bricks, stone and fabric hide them.
        </p>
        <p>
          Whether you need to flip green depends on the program. Picstea writes OpenGL style, where
          green points up. DirectX style has it pointing down.
        </p>
        <ul>
          <li>
            <strong>Blender</strong> uses OpenGL style by default. Set the image texture to
            Non-Color, as its manual says, or the shading comes out wrong.
          </li>
          <li>
            <strong>Godot</strong> and <strong>Unity</strong> both ask for Y+ maps, another name for
            OpenGL style.
          </li>
          <li>
            <strong>Unreal Engine</strong> has a <strong>Flip Green Channel</strong> setting in its
            texture editor, for maps that arrive the other way round.
          </li>
        </ul>
        <p>
          To make a DirectX-style file yourself, select the normal map layer and add{" "}
          <strong>Image → Adjustments → Channel Mixer…</strong>. In the Properties panel set the
          output channel to <strong>Green</strong>, move the <strong>Green</strong> slider to −100%
          and <strong>Constant</strong> to 100%. <strong>Invert height</strong> won&apos;t do this,
          because it flips red as well as green and turns bumps into dents. The{" "}
          <Link href="/blog/channel-mixer-explained">Channel Mixer post</Link> covers the other
          sliders.
        </p>

        <h2>What is Texture Dilation for?</h2>
        <p>
          The other filter in the 3D menu helps with texture sheets, where separate pieces sit on a
          transparent background. When a 3D program draws the model from far away it shrinks the
          texture, and the empty gaps can bleed into the edges of the pieces as dark lines.{" "}
          <strong>Filter → 3D → Texture Dilation…</strong> spreads each piece&apos;s edge colours
          outward by <strong>Distance</strong> (1 to 256 px, default 16) to fill the gaps.
        </p>
        <p>
          Run it before Normal Map. Otherwise the empty pixels count as black, which the filter
          reads as a deep drop around every piece. The filled pixels are fully opaque, so keep a
          copy of the original layer if your material also needs the transparency. The{" "}
          <Link href="/docs/filters">filters guide</Link> lists the rest of the menu.
        </p>

        <h2>Questions people ask</h2>
        <h3>Why do my bricks look sunken?</h3>
        <p>
          Either the mortar is brighter than the bricks, which <strong>Invert height</strong> fixes,
          or the program expects the other green direction. If only the light from above and below
          looks wrong, it&apos;s the green channel.
        </p>
        <h3>Can GIMP make a normal map too?</h3>
        <p>
          Yes, with <strong>Filters → Generic → Normal Map…</strong>. It works from a height map and
          has a Scale setting and Flip X and Flip Y options, so you can turn green around in the
          filter itself. The <Link href="/gimp-alternative">GIMP alternative</Link> page compares
          the two editors.
        </p>
        <h3>Can I convert a whole folder of textures?</h3>
        <p>
          Yes. Normal Map is recorded in actions with its settings, and Batch can play the action
          over up to 200 files. See the{" "}
          <Link href="/docs/actions-batch-colours-and-history">actions guide</Link>.
        </p>
        <h3>Is this as good as a map baked from a 3D model?</h3>
        <p>
          No. A baked map measures real geometry, and this one estimates it from brightness. It
          suits walls, floors, bark and fabric that need some surface detail.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and try Normal Map on a photo of a wall near you.
        </p>
      </>
    ),
  },
  {
    slug: "edit-photos-offline-picstea-vs-photopea-canva",
    title: "Edit photos offline: Picstea vs Photopea, Canva",
    description:
      "How to edit photos without internet in Picstea, which features to open once before you go, and how offline work compares in Photopea, Canva and Photoshop.",
    published: "2026-12-20",
    draft: false,
    body: () => (
      <>
        <p>
          Yes, you can edit photos offline in a browser. Open Picstea once while you are online and
          it opens again without a connection, with your saved projects. Some parts, such as the
          Type tool and PSD support, are only downloaded the first time you use them, so use each
          one once before you leave. Photopea also works offline after it has loaded. Canva can edit
          designs you marked for offline use beforehand, but it can&apos;t create or export them
          without internet.
        </p>
        <p>
          The example here is a long train ride with patchy signal and a folder of holiday photos on
          the laptop: crop them, fix the brightness, put a caption on one and save JPEGs to send
          later.
        </p>

        <h2>How do I set up Picstea for offline use?</h2>
        <p>
          Open <EditorLink>the editor</EditorLink> at home and give it a few seconds to finish
          loading. The browser then keeps a copy of the app&apos;s own files: code, styles, icons
          and fonts it has loaded. That copy never contains your photos. Those are read from your
          disk, and your projects are kept in separate browser storage on the same device. Nothing
          is uploaded, online or offline.
        </p>
        <p>
          Installing is optional, but it gives Picstea its own window and icon. Choose{" "}
          <strong>Help → Install Picstea…</strong>, or click <strong>Install Picstea</strong> on the
          start screen if your browser shows it. The steps depend on the browser:
        </p>
        <ul>
          <li>
            <strong>Chrome or Edge:</strong> the install icon at the right of the address bar, or
            the browser menu.
          </li>
          <li>
            <strong>Safari on a Mac:</strong> File → Add to Dock.
          </li>
          <li>
            <strong>iPhone or iPad:</strong> Share → Add to Home Screen.
          </li>
          <li>
            <strong>Firefox:</strong> there is no install option, but Picstea still opens offline in
            a normal tab once you have visited it.
          </li>
        </ul>

        <h2>Which features should I open before I go offline?</h2>
        <p>
          In a test of version 0.50.35 in Chromium, with the editor opened once and the connection
          then cut, these worked straight away:
        </p>
        <ul>
          <li>creating a document and opening PNG files</li>
          <li>
            adding a Levels adjustment layer and opening the Gaussian Blur filter with its preview
          </li>
          <li>exporting PNG and JPEG</li>
          <li>
            saving a <code>.picstea</code> file with <strong>File → Save Project As…</strong>
          </li>
        </ul>
        <p>These need files that only arrive the first time you use them with a connection:</p>
        <ul>
          <li>
            the Type tool, the <strong>Character</strong> panel, <strong>Image Size…</strong> and{" "}
            <strong>Canvas Size…</strong>
          </li>
          <li>opening PSD, PDF and HEIC files</li>
          <li>exporting PDF and PSD</li>
          <li>
            <strong>Edit → Transform → Warp</strong>
          </li>
        </ul>
        <p>
          Be careful with the first four. Opening any of them offline for the first time stops the
          editor with the message &ldquo;The editor ran into a problem&rdquo;. It saves your open
          documents in the browser before it shows that screen, and <strong>Reload editor</strong>{" "}
          brings you back, but the feature stays unavailable until you are online again. After one
          use online, everything on both lists worked offline.
        </p>

        <h2>A five-minute check before the trip</h2>
        <p>Do this the evening before, while you still have a connection:</p>
        <ol>
          <li>
            Open Picstea the way you will open it on the train. If you installed it, use the
            installed window.
          </li>
          <li>
            Open one photo of each type you are taking. iPhone photos are often HEIC, and the HEIC
            decoder is one of the parts that loads on first use.
          </li>
          <li>
            Click with the Type tool, type a word and pick the font you want for the caption. The
            bundled Google Fonts are downloaded one style at a time, when a layer uses them, so
            choose bold or italic now if you need it.
          </li>
          <li>
            Open <strong>Image → Image Size…</strong> and <strong>Image → Canvas Size…</strong>,
            then cancel.
          </li>
          <li>
            Export once with <strong>File → Export As…</strong> in each format you plan to use.
          </li>
          <li>
            Turn off Wi-Fi, reload and repeat the steps. Anything that fails now can be fixed by
            going back online and using it once.
          </li>
        </ol>
        <p>
          Don&apos;t do it weeks ahead. An update to Picstea can replace some of these files, and
          the new ones have to be downloaded again. Clearing the browser&apos;s site data removes
          them too, along with your saved projects.
        </p>

        <h2>Where does my work go while I am offline?</h2>
        <p>
          Picstea saves each open document in your browser shortly after you stop editing, and{" "}
          <strong>Recent in this browser</strong> on the start screen lists them, also without a
          connection. There is nothing to sync when you are back online, which also means the
          project won&apos;t appear on your other computer by itself.
        </p>
        <p>
          To move or back up a project, use <strong>File → Save Project As…</strong> and keep the{" "}
          <code>.picstea</code> file. Avoid private windows for this kind of work, because the
          browser can clear their storage. The{" "}
          <Link href="/docs/privacy-and-storage">privacy and storage guide</Link> has the details,
          and the{" "}
          <Link href="/blog/undo-history-panel-and-autosave-explained">undo and autosave post</Link>{" "}
          explains what is and isn&apos;t kept.
        </p>

        <h2>How does Photopea work offline?</h2>
        <p>
          Photopea also edits on your own device. Its site says you can load Photopea.com,
          disconnect from the internet and keep using it completely offline, including opening and
          saving files. You can install it with <strong>More → Install Photopea</strong>, and the
          installed version still runs through the browser you installed it from.
        </p>
        <p>
          Photopea&apos;s help also warns that work is lost if you close it without saving, so save
          often on a train. The <Link href="/photopea-alternative">Photopea alternative</Link> page
          compares the two editors beyond offline use.
        </p>

        <h2>How does Canva work offline?</h2>
        <p>
          Canva keeps designs in your account, so offline work has to be prepared design by design.
          While online, you choose <strong>Make available offline</strong>. After that you can edit
          text, move elements, change colours and add your own images, and the changes sync when you
          reconnect.
        </p>
        <p>
          According to Canva&apos;s help pages, you can&apos;t start a new design offline, and
          exporting, AI features and the template library need a connection. Offline editing covers
          Chrome, Edge and Safari on a computer, the desktop app and the Android app, but not the
          iPhone and iPad apps. Offline access also runs out after a set number of days without
          connecting. Canva is the better fit if several people work on one design, since the edits
          end up in the shared copy. See also the{" "}
          <Link href="/canva-alternative">Canva alternative</Link> comparison.
        </p>

        <h2>What about Photoshop?</h2>
        <p>
          Desktop Photoshop is installed on your computer, so you need internet to install it and
          then for licence checks. Adobe says the apps try to validate the licence every 30 days,
          with an offline grace period of 99 days for annual members and 30 days for month-to-month
          members. If you already subscribe, it is the most complete editor of the four to have
          offline. Picstea has no account or licence to check. The{" "}
          <Link href="/photoshop-alternative">Photoshop alternative</Link> page lists what it
          doesn&apos;t have.
        </p>

        <h2>Questions people ask</h2>
        <h3>Do I have to install Picstea to use it offline?</h3>
        <p>
          No. One online visit is enough for the editor to open offline in a normal tab. Installing
          adds a separate window and an icon.
        </p>
        <h3>Can I open iPhone HEIC photos offline?</h3>
        <p>
          Yes, if you have opened at least one HEIC photo in Picstea while online. The{" "}
          <Link href="/blog/convert-heic-to-jpg-without-uploading">HEIC to JPG post</Link> covers
          the conversion itself.
        </p>
        <h3>Why do I see a &ldquo;You&apos;re offline&rdquo; page?</h3>
        <p>
          You opened a page of the site, such as a guide, that you hadn&apos;t visited before. The
          page links to the editor, which opens if you have used it online. To read a guide on the
          train, open it once before you leave.
        </p>
        <h3>Can I use my own fonts offline?</h3>
        <p>
          Yes. A font file you upload is stored with the project on your device. Open the project
          once online first so the Type tool is available. The{" "}
          <Link href="/blog/paragraph-text-and-custom-fonts">fonts post</Link> shows how to add one.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> while you have a connection, run through the check
          above, and it will be ready for the train.
        </p>
      </>
    ),
  },
  {
    slug: "make-a-youtube-thumbnail",
    title: "How to make a YouTube thumbnail in your browser",
    description:
      "Make a YouTube thumbnail in Picstea: start from the 1280 × 720 preset, clip a screenshot into a rounded frame, add outlined text and export a JPEG.",
    published: "2026-12-21",
    draft: false,
    body: () => (
      <>
        <p>
          To make a YouTube thumbnail in Picstea, choose <strong>File → New…</strong>, search the
          size presets for <strong>YouTube thumbnail</strong> (1280 × 720 px) and click{" "}
          <strong>Create</strong>. Place a photo as the background, clip a screenshot into a rounded
          rectangle with <strong>Layer → Create Clipping Mask</strong>, type a short title with a
          Stroke layer style so it stays readable at small sizes, and export a JPEG with{" "}
          <strong>File → Export As…</strong>. Save the project as well, and the next thumbnail is a
          copy with a new photo and new words.
        </p>
        <p>
          The example here is a thumbnail for a tutorial called &ldquo;Fix a slow laptop&rdquo;: a
          darkened photo of a laptop, a framed screenshot of the settings screen on the right, and
          three big words on the left. The photo and screenshot stay on your device while you work;
          nothing is uploaded until you send the finished file to YouTube yourself.
        </p>

        <h2>What size should a YouTube thumbnail be?</h2>
        <p>
          YouTube&apos;s help page asks for a 16:9 image in a format such as JPG or PNG, at least
          640 pixels wide. At the time of writing it recommends 3840 × 2160 pixels for videos and
          allows files up to 50 MB. Picstea&apos;s preset is the older standard size, 1280 × 720,
          which has the right shape, is twice the minimum width and keeps the file small.
        </p>
        <p>
          Open <EditorLink>the editor</EditorLink> and choose <strong>File → New…</strong>{" "}
          (Ctrl+Alt+N, or Cmd+Alt+N on a Mac). Type &ldquo;youtube&rdquo; into{" "}
          <strong>Search sizes</strong>, or open the <strong>Social</strong> category, and click{" "}
          <strong>YouTube thumbnail</strong>. The dialog fills in 1280 and 720 for{" "}
          <strong>Width (px)</strong> and <strong>Height (px)</strong> at 72 ppi. If your photos are
          large and you want the size YouTube recommends, type 3840 and 2160 into those two fields
          instead; the steps below are the same, with every pixel value multiplied by three. Leave{" "}
          <strong>Background</strong> on <strong>White</strong> and click <strong>Create</strong>.
          The sizes you create show up under <strong>Recent</strong> the next time.
        </p>

        <h2>How do I add and darken the background photo?</h2>
        <p>
          Choose <strong>File → Place → Place Image as Layer…</strong> and pick the photo. It
          arrives centred at its original pixel size, so a phone photo will be much larger than the
          canvas. Press <strong>Cmd/Ctrl+T</strong> for Free Transform, hold <strong>Shift</strong>{" "}
          to keep the proportions and drag a corner handle until the photo just covers the canvas.
          Drag inside the frame to choose which part shows.
        </p>
        <p>
          White text on a bright photo is hard to read, so darken the photo first. Choose{" "}
          <strong>Layer → New Adjustment Layer → Brightness/Contrast…</strong> and pull{" "}
          <strong>Brightness</strong> (−100 to 100) down to about −40 in the Properties panel. An
          adjustment layer changes everything below it and nothing above, so the screenshot and text
          you add next keep their full brightness.
        </p>

        <h2>How do I put a screenshot in a rounded frame?</h2>
        <p>
          The frame is two rounded rectangles and a clipping mask. Right-click the Shape tool in the
          toolbar (or press <strong>Shift+U</strong> until it comes up) and choose{" "}
          <strong>Rounded Rectangle</strong>. In the options bar, tick <strong>Fill</strong>, set
          the colour to white and set <strong>Radius</strong> to 24 px; the field starts at 16 and
          goes up to 5000.
        </p>
        <ol>
          <li>
            Drag a box on the right half of the canvas, about 560 × 330 px. This white shape is the
            border.
          </li>
          <li>
            Change the fill to any other colour and drag a second box inside the first, leaving
            about 8 px of white showing on every side. Snapping pulls the new box towards the first
            one&apos;s centre and edges as you drag.
          </li>
          <li>
            Choose <strong>File → Place → Place Image as Layer…</strong> again and pick the
            screenshot. It lands above the second shape in the Layers panel. Scale it with{" "}
            <strong>Cmd/Ctrl+T</strong> until it covers the inner box.
          </li>
          <li>
            With the screenshot layer selected, choose <strong>Layer → Create Clipping Mask</strong>{" "}
            (Cmd/Ctrl+Alt+G).
          </li>
        </ol>
        <p>
          A clipped layer only shows where the layer directly below it has pixels, so the screenshot
          now has the inner box&apos;s rounded corners. The Layers panel indents it with ↳ and
          underlines the shape it is clipped to. The screenshot itself isn&apos;t cropped: pick the
          Move tool (V) and drag it to show a different part, or choose{" "}
          <strong>Layer → Release Clipping Mask</strong> to get the whole image back. A clipping
          mask needs a layer below it in the same group, so keep the screenshot right above its
          shape. The{" "}
          <Link href="/docs/layers-groups-and-masks">layers, groups and masks guide</Link> covers
          the other kinds of mask.
        </p>

        <h2>How do I add a title that reads at small sizes?</h2>
        <p>
          Thumbnails are shown much smaller than 1280 pixels wide in search results and sidebars, so
          use three or four words in a heavy font. Press <strong>T</strong> for the Type tool and
          choose a font in the options bar; <strong>Anton</strong> and <strong>Bebas Neue</strong>{" "}
          are two condensed display faces among the 27 bundled fonts. Set <strong>Size</strong> to
          about 150, click on the left side of the canvas and type &ldquo;FIX A SLOW LAPTOP&rdquo;,
          pressing Enter where you want a line break. New text takes the foreground colour, so set
          that to white or a bright yellow first.
        </p>
        <p>
          Then give the text an outline. Double-click the text layer in the Layers panel, or choose{" "}
          <strong>Layer → Layer Style → Blending Options…</strong>, tick <strong>Stroke</strong>,
          set the colour to black, the size to about 6 px and the position to{" "}
          <strong>Outside</strong>. Add a <strong>Drop Shadow</strong> if the photo behind is busy.
          The text stays editable, and the{" "}
          <Link href="/add-text-to-photo">add text to a photo</Link> guide has more on fonts and
          spacing.
        </p>

        <h2>How do I keep the same colours for every thumbnail?</h2>
        <p>
          If you want every thumbnail to use the same two or three colours, save them as swatches.
          Click the foreground colour in the toolbar, type your colour into the <strong>Hex</strong>{" "}
          field of the colour picker and click <strong>OK</strong>. Then choose{" "}
          <strong>Window → Swatches</strong> and click <strong>Add Foreground</strong>. The colour
          joins the palette; clicking a swatch makes it the foreground colour and Alt-clicking makes
          it the background colour. Swatches are remembered in this browser, so they are there for
          next week&apos;s video, though not on another computer.
        </p>

        <h2>How do I export the thumbnail and reuse the layout?</h2>
        <p>
          Choose <strong>File → Export As…</strong> (Cmd/Ctrl+Shift+E), pick <strong>JPEG</strong>{" "}
          and leave <strong>Quality</strong> at 90%. The dialog shows the file name and the pixel
          size before you click <strong>Export</strong>. A 1280 × 720 JPEG is far below
          YouTube&apos;s limit. PNG is also accepted and is lossless, which suits thumbnails that
          are mostly flat colour and text; the{" "}
          <Link href="/blog/png-vs-jpeg-vs-webp">PNG vs JPEG vs WebP post</Link> explains the
          trade-off. YouTube only lets verified accounts upload a custom thumbnail.
        </p>
        <p>
          For the next video, choose <strong>File → Save Project As…</strong> to keep a{" "}
          <code>.picstea</code> file with every layer, or open the saved project and choose{" "}
          <strong>Image → Duplicate</strong>, which opens a copy in a new tab with
          &ldquo;copy&rdquo; added to its name. In the copy, place the new photo and screenshot,
          delete the old ones and double-click the text to retype it.
        </p>

        <h2>What does Picstea not do here?</h2>
        <p>
          Picstea has size presets but no ready-made thumbnail layouts to fill in, and the Export
          dialog doesn&apos;t estimate the file size before saving. If you would rather start from a
          template, the <Link href="/canva-alternative">Picstea vs Canva</Link> page compares the
          two approaches. Cutting a person out of their background takes a selection and a mask in
          Picstea; the <Link href="/make-background-transparent">transparent background guide</Link>{" "}
          shows how.
        </p>

        <h2>Questions people ask</h2>
        <h3>Should I make the thumbnail 1280 × 720 or 3840 × 2160?</h3>
        <p>
          Both are 16:9 and both are above YouTube&apos;s 640-pixel minimum width. Use 3840 × 2160
          if your photos and screenshots are large enough to fill it without being stretched;
          otherwise 1280 × 720 gives a smaller file from the same layout.
        </p>
        <h3>Can I clip a photo into text instead of a shape?</h3>
        <p>
          Yes. Put the photo directly above the text layer and choose{" "}
          <strong>Layer → Create Clipping Mask</strong>. The photo shows only inside the letters,
          and you can still retype the text.
        </p>
        <h3>Do I need an account to make a thumbnail?</h3>
        <p>
          Not for Picstea. It runs in your browser without sign-up, and projects are stored on your
          device.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and start from the YouTube thumbnail preset.
        </p>
      </>
    ),
  },
  {
    slug: "unsharp-mask-vs-smart-sharpen-vs-high-pass",
    title: "Unsharp Mask vs Smart Sharpen vs High Pass",
    description:
      "What Picstea's five Sharpen filters and High Pass do, which one to pick for a soft photo, and settings that keep halos and extra grain out of the result.",
    published: "2026-12-22",
    draft: false,
    body: () => (
      <>
        <p>
          Use <strong>Unsharp Mask</strong> for most photos, <strong>Smart Sharpen</strong> when the
          softness comes from a lens or from movement, and <strong>High Pass</strong> on a duplicate
          layer when you want to change the strength afterwards. Picstea also has three one-click
          filters, <strong>Sharpen</strong>, <strong>Sharpen Edges</strong> and{" "}
          <strong>Sharpen More</strong>, that apply fixed settings with no dialog. Below I run all
          of them on one photo: a portrait taken indoors that came out slightly soft, with some
          grain in the dark background.
        </p>

        <h2>Where are the sharpening filters?</h2>
        <p>
          Open the photo in the <EditorLink>editor</EditorLink> and select its layer. Five filters
          sit under <strong>Filter → Sharpen</strong>, and High Pass is under{" "}
          <strong>Filter → Other</strong>. Before opening any of them, choose{" "}
          <strong>View → 100%</strong> (Cmd/Ctrl+1) so one image pixel is one screen pixel. Zoomed
          out, sharpening looks weaker than it is and halos are easy to miss.
        </p>
        <p>
          Unsharp Mask, Smart Sharpen and High Pass open a dialog with sliders, a{" "}
          <strong>Preview</strong> checkbox, <strong>Cancel</strong> and <strong>OK</strong>. The
          preview is drawn on the canvas itself, so untick the box to see the photo as it was. On a
          pixel layer the result replaces the pixels as one undo step, and only inside the selection
          if there is one. For the portrait I draw a rough lasso around each eye first, so the eyes
          get sharpened and the skin is left alone. Everything runs in your browser, so the photo
          stays on your device and nothing is uploaded.
        </p>

        <h2>What do Amount, Radius and Threshold do in Unsharp Mask?</h2>
        <p>
          <strong>Filter → Sharpen → Unsharp Mask…</strong> blurs a hidden copy of the layer,
          measures how far each pixel is from that blurred copy, and pushes the pixel further in the
          same direction. Light sides of an edge get lighter and dark sides get darker. It has three
          settings:
        </p>
        <ul>
          <li>
            <strong>Amount</strong>, 1 to 500%, starting at 100%. How much of the difference is
            added back.
          </li>
          <li>
            <strong>Radius</strong>, 0.1 to 100 px, starting at 1.5 px. How strong the hidden blur
            is, which sets how wide the brightened and darkened band along each edge becomes.
          </li>
          <li>
            <strong>Threshold</strong>, 0 to 255 levels, starting at 0. Pixels that differ from the
            blurred copy by less than this are left untouched.
          </li>
        </ul>
        <p>
          On the portrait I leave Radius near 1.5 px and raise Amount to about 150%. A large radius
          is what produces the bright outline around hair and shoulders, so if you see halos, lower
          Radius before you lower Amount. The grain in the background gets sharper too, which is
          where Threshold comes in: at 4 to 8 levels the faint speckle falls under the limit and
          stays as it was, while eyelashes and hair, which differ by much more, are still sharpened.
          The filter works on red, green and blue separately and skips fully transparent pixels.
        </p>

        <h2>When is Smart Sharpen the better choice?</h2>
        <p>
          <strong>Filter → Sharpen → Smart Sharpen…</strong> does the same kind of correction, but
          lets you choose which blur it compares against. Its settings:
        </p>
        <ul>
          <li>
            <strong>Amount</strong>, 1 to 500%, starting at 200%.
          </li>
          <li>
            <strong>Radius</strong>, 0.1 to 64 px, starting at 1 px.
          </li>
          <li>
            <strong>Reduce noise</strong>, 0 to 100%, starting at 10%.
          </li>
          <li>
            <strong>Remove</strong>: <strong>Gaussian Blur</strong>, <strong>Lens Blur</strong> (the
            default) or <strong>Motion Blur</strong>.
          </li>
          <li>
            <strong>Motion angle</strong>, −180 to 180°, starting at 0°.
          </li>
        </ul>
        <p>
          Lens Blur compares each pixel with a disc-shaped blur, the shape a slightly missed focus
          makes, and it suits most camera softness. Its radius is rounded to whole pixels, with 1 px
          as the smallest. Motion Blur compares along a line twice as long as the radius, at the
          angle you set. Use it when the camera moved during the shot, and turn{" "}
          <strong>Motion angle</strong> until it follows the direction of the smear. The angle has
          no effect with the other two choices. Gaussian Blur is the same blur Unsharp Mask uses.
        </p>
        <p>
          Reduce noise plays the part of Threshold on a gentler scale: at 100% it ignores
          differences smaller than 24 levels, and the default 10% ignores those under about 2.4. For
          the portrait I use Lens Blur at 1 px, Amount 180% and Reduce noise around 30%, which keeps
          the background grain quiet. Picstea&apos;s Smart Sharpen has no separate shadow and
          highlight controls. It also can&apos;t rebuild detail that was never recorded, so a badly
          shaken or out-of-focus photo will stay that way. If the grain is the bigger problem, deal
          with it first; see{" "}
          <Link href="/blog/reduce-noise-and-grain-in-a-night-photo">
            Reduce noise and grain in a night photo
          </Link>
          .
        </p>

        <h2>What do Sharpen, Sharpen Edges and Sharpen More do?</h2>
        <p>
          These three have no settings and apply as soon as you pick them from the menu.{" "}
          <strong>Sharpen</strong> compares each pixel with the four pixels touching its sides and
          raises the difference. <strong>Sharpen More</strong> uses all eight neighbours and a
          stronger weight, so it is clearly harsher. <strong>Sharpen Edges</strong> is Unsharp Mask
          with fixed values: Amount 100%, Radius 1 px and Threshold 12, so flat areas such as sky or
          a plain wall are skipped.
        </p>
        <p>
          They are handy for a small image that only needs a touch. To apply the same one again,
          choose <strong>Filter → Last Filter</strong> (Cmd/Ctrl+Option/Alt+F), which repeats the
          previous filter with the same settings on a pixel layer. On the portrait, Sharpen Edges
          came close to what I got by hand, though it gave me nothing to adjust.
        </p>

        <h2>How do I sharpen with High Pass?</h2>
        <ol>
          <li>
            Select the photo layer and press Cmd/Ctrl+J (<strong>Layer → Duplicate Layer</strong>).
          </li>
          <li>
            With the copy selected, choose <strong>Filter → Other → High Pass…</strong>. Its one
            setting is <strong>Radius</strong>, 0.1 to 250 px, starting at 10 px. The copy turns
            mid-grey with only the edges showing.
          </li>
          <li>
            Lower Radius until you see thin outlines and no shading in the larger shapes. For
            sharpening that is usually 1 to 3 px. Press <strong>OK</strong>.
          </li>
          <li>
            In the Properties panel set <strong>Blend</strong> to <strong>Overlay</strong>. Mid-grey
            does nothing in Overlay, so only the edges change the photo below.
          </li>
          <li>
            Lower the copy&apos;s <strong>Opacity</strong> to tune the strength, or hide the layer
            to compare.
          </li>
        </ol>
        <p>
          <strong>Soft Light</strong> gives a milder result than Overlay and{" "}
          <strong>Hard Light</strong> a stronger one. Picstea&apos;s blend list has no Linear Light
          or Vivid Light. What you gain over the other filters is that the sharpening sits on its
          own layer. The original pixels are untouched, and you can change the opacity or delete the
          layer next week. The{" "}
          <Link href="/docs/layers-groups-and-masks">layers, groups and masks guide</Link> covers
          blend modes and opacity.
        </p>

        <h2>Can I change the sharpening later?</h2>
        <p>
          Yes, in two ways. The High Pass layer above is one. The other is to choose{" "}
          <strong>Layer → Smart Object → Convert to Smart Object</strong> before filtering. Any
          filter you then pick is added as a smart filter, listed in the Properties panel, where you
          can open it again and change its values or remove it. The{" "}
          <Link href="/docs/smart-objects-and-smart-filters">smart objects guide</Link> has the
          details. Filters can&apos;t run on text or shape layers. The{" "}
          <Link href="/docs/filters">filters guide</Link> lists the whole Filter menu, and the{" "}
          <Link href="/sharpen-image">sharpen image guide</Link> is the short version of this post.
        </p>
        <p>
          To sharpen small areas by hand, the Sharpen tool paints the effect with a brush; see{" "}
          <Link href="/blog/blur-sharpen-and-smudge-tools-explained">
            Blur, Sharpen and Smudge tools explained
          </Link>
          .
        </p>

        <h2>How does this compare with GIMP?</h2>
        <p>
          GIMP&apos;s manual lists the same filter under{" "}
          <strong>Filters → Enhance → Sharpen (Unsharp Mask)…</strong> with Radius, Amount and
          Threshold, and a High Pass filter under <strong>Filters → Enhance → High Pass…</strong>{" "}
          with Std. Dev. and Contrast settings. Its High Pass page describes the same
          duplicate-layer method with the Soft light or Hard light mode. The technique carries over.
          Picstea&apos;s High Pass has a single Radius and no Contrast setting. The{" "}
          <Link href="/gimp-alternative">GIMP alternative</Link> page compares the two more broadly.
        </p>

        <h2>Questions people ask</h2>
        <h3>Which sharpening filter should I start with?</h3>
        <p>
          Unsharp Mask at Amount 100%, Radius 1.5 px and Threshold 0, viewed at 100%. Move to Smart
          Sharpen if the softness looks like missed focus or camera movement.
        </p>
        <h3>Why do I get bright halos around edges?</h3>
        <p>
          The Radius is too large for the size of the detail, or the Amount is too high. Lower
          Radius first, then Amount.
        </p>
        <h3>Why did the photo get grainier?</h3>
        <p>
          Sharpening raises every small difference, and grain is one of them. Raise Threshold in
          Unsharp Mask or Reduce noise in Smart Sharpen, or sharpen only a selected area.
        </p>
        <h3>Can sharpening be part of an action?</h3>
        <p>
          Yes. Filters are recorded in actions with their settings, so one recorded Unsharp Mask can
          be played over up to 200 files with Batch. The{" "}
          <Link href="/docs/actions-batch-colours-and-history">actions guide</Link> shows how.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and try Unsharp Mask on a photo at 100% zoom.
        </p>
      </>
    ),
  },
  {
    slug: "liquify-a-photo-picstea-vs-photoshop-gimp",
    title: "Liquify a photo: Picstea vs Photoshop and GIMP",
    description:
      "Push, shrink and grow parts of a photo with Liquify in your browser, and how the same fix goes in Photoshop's Liquify and GIMP's Warp Transform.",
    published: "2026-12-23",
    draft: false,
    body: () => (
      <>
        <p>
          To reshape part of a photo in Picstea, select a pixel layer, choose{" "}
          <strong>Filter → Liquify…</strong>, pick <strong>Forward Warp</strong>,{" "}
          <strong>Pucker</strong> or <strong>Bloat</strong> and drag on the preview, then press{" "}
          <strong>OK</strong>. Photoshop&apos;s Liquify works the same way and adds freeze masks and
          Smart Object support. GIMP does the job with its Warp Transform tool, straight on the
          canvas.
        </p>
        <p>
          The example here is a head-and-shoulders portrait for a team page, 4000 × 6000 px. The
          jacket bunches up into a bump on one shoulder, one collar point sticks out sideways and
          the tie knot looks flat. A door frame runs right behind the shoulder.
        </p>

        <h2>How do I open Liquify in Picstea?</h2>
        <p>
          Open the photo in <EditorLink>the editor</EditorLink> and press{" "}
          <strong>Cmd/Ctrl+J</strong> to duplicate the layer, so the original stays underneath.
          Liquify changes pixels and can&apos;t be a smart filter, so the copy is how you get back
          to the original. Then choose <strong>Filter → Liquify…</strong>, near the top of the
          Filter menu. The item is greyed out unless the active layer is an unlocked pixel layer.
          For text, a shape or a smart object, use <strong>Layer → Rasterize Layer</strong> first.
        </p>
        <p>
          Liquify opens in its own dialog with the tools on the left and a preview of the layer on
          the right. The photo is read by your browser and nothing is uploaded. For a large photo
          the preview is a reduced copy of about 0.7 megapixels, so it stays smooth while you drag.
          When you press OK, the same distortion is applied to the layer at full size.
        </p>

        <h2>Which Liquify tool does what?</h2>
        <p>There are seven tools:</p>
        <ul>
          <li>
            <strong>Forward Warp</strong> pushes pixels the way you drag. It does nothing until you
            move the pointer.
          </li>
          <li>
            <strong>Pucker</strong> pulls pixels towards the middle of the brush, so the area gets
            smaller. <strong>Bloat</strong> pushes them outwards, so it gets bigger.
          </li>
          <li>
            <strong>Twirl Clockwise</strong> and <strong>Twirl Counterclockwise</strong> rotate the
            pixels under the brush.
          </li>
          <li>
            <strong>Reconstruct</strong> brings the original back a little at a time where you
            paint. <strong>Smooth</strong> evens out a bumpy distortion.
          </li>
        </ul>
        <p>
          Every tool except Forward Warp keeps working while you hold the mouse button down without
          moving, so a longer press gives a stronger effect. Two sliders set the brush:{" "}
          <strong>Brush size (px)</strong>, from 2 px up to the longer side of the preview, and{" "}
          <strong>Brush pressure (%)</strong>, from 1 to 100 with 50 as the default. The{" "}
          <strong>[</strong> and <strong>]</strong> keys shrink and grow the brush by about a tenth.
          The brush is strongest in the middle and fades to nothing at its edge.
        </p>
        <p>
          The size is measured on the preview. On my 24-megapixel portrait the preview is about 683
          × 1025 px, and the brush starts at 114 px, a sixth of the shorter side.
        </p>

        <h2>How do I fix the shoulder, the collar and the tie knot?</h2>
        <ol>
          <li>
            For the shoulder, keep <strong>Forward Warp</strong>, make the brush a little wider than
            the bump and lower the pressure to about 30. Start just outside the bump and drag
            inwards in several short strokes. One long hard stroke leaves a dent.
          </li>
          <li>
            For the collar, press <strong>[</strong> until the brush is about as wide as the collar
            point, then nudge the tip back towards the tie.
          </li>
          <li>
            For the knot, choose <strong>Bloat</strong>, centre a brush slightly larger than the
            knot on it and hold for a moment. Release as soon as it looks right. If it went too far,{" "}
            <strong>Pucker</strong> on the same spot takes it back.
          </li>
          <li>
            If an edge looks wobbly, a few passes with <strong>Smooth</strong> usually fix it.{" "}
            <strong>Reconstruct</strong> returns a spot to the original, and{" "}
            <strong>Restore All</strong> clears every change so you can start again.
          </li>
          <li>
            Press <strong>OK</strong>. The whole Liquify session is one undo step, so{" "}
            <strong>Cmd/Ctrl+Z</strong> takes all of it back. Hide and show the copy to compare with
            the original, then save with <strong>File → Export As…</strong>.
          </li>
        </ol>
        <p>
          Very fine edits have a limit. Picstea stores the distortion on a grid with 256 points
          along the longer side of the layer, which is fine enough for brushes down to about 1% of
          that side. That is plenty for a shoulder or a collar and too coarse for single eyelashes.
        </p>

        <h2>How do I keep the background from bending?</h2>
        <p>
          Pushing the shoulder in also pulls the door frame behind it, and a bent door frame is easy
          to spot. Picstea&apos;s Liquify has no freeze mask, but it respects a selection. Duplicate
          the layer first, because <strong>Cmd/Ctrl+J</strong> with a selection copies only the
          selected area. Then press <strong>L</strong> for the Lasso, draw around the shoulder and
          leave the door frame outside, and soften the edge with{" "}
          <strong>Select → Modify → Feather…</strong> (10 px is a reasonable start).
        </p>
        <p>
          The Liquify preview still shows the whole layer and doesn&apos;t draw the selection, so
          the door frame will seem to bend while you work. When you press OK, only the selected area
          changes, and the feathered edge blends it into the rest. The{" "}
          <Link href="/docs/selections">selections guide</Link> covers the other ways to make that
          selection.
        </p>

        <h2>How is Photoshop&apos;s Liquify different?</h2>
        <p>
          Photoshop on the desktop opens it from the same place, <strong>Filter → Liquify</strong>,
          and Adobe&apos;s help lists Forward Warp, Pucker, Bloat and Twirl with brush Size,
          Pressure and Density settings. Picstea has size and pressure but no density setting.
        </p>
        <p>
          Two things Photoshop has that Picstea doesn&apos;t: a <strong>Freeze Mask</strong> tool
          that paints a red overlay on areas you want to protect, with <strong>Thaw Mask</strong> to
          clear it, and Liquify on a Smart Object, which Adobe recommends for editing the distortion
          later. In Picstea the selection stands in for the freeze mask and the duplicated layer for
          the Smart Object. The <Link href="/photoshop-alternative">Photoshop alternative</Link>{" "}
          page compares the two editors more broadly.
        </p>

        <h2>How does GIMP do it?</h2>
        <p>
          GIMP does this with a tool on the canvas:{" "}
          <strong>Tools → Transform → Warp Transform</strong>, or the <strong>W</strong> key. Its
          manual describes it as a brush-like tool that works directly on the image, and you press
          Enter to apply the result. The Behavior list has Move pixels, Grow area, Shrink area,
          Swirl clockwise/counter-clockwise, Erase warping and Smooth warping, which cover the same
          ground as Picstea&apos;s tools. The options are Size, Hardness, Strength and Spacing.
        </p>
        <p>
          Because the tool works on the canvas, you see the warp in place in the image window.
          Picstea shows it in a separate preview. More in the{" "}
          <Link href="/gimp-alternative">GIMP alternative</Link> comparison.
        </p>

        <h2>Questions people ask</h2>
        <h3>Can I change a Liquify after pressing OK?</h3>
        <p>
          No. Undo removes it, and after that the pixels are changed for good. Keep the duplicated
          layer so you can go back to the original.
        </p>
        <h3>Does Picstea have face-aware Liquify?</h3>
        <p>
          No. Picstea has no face sliders or face detection, so you shape everything by hand with
          the seven brush tools.
        </p>
        <h3>Why is Liquify greyed out?</h3>
        <p>
          The active layer isn&apos;t a pixel layer, or it is locked. Unlock it, or choose{" "}
          <strong>Layer → Rasterize Layer</strong> for text, shapes and smart objects.
        </p>
        <h3>Why is the brush size different from my photo&apos;s pixels?</h3>
        <p>
          The slider measures the brush on the reduced preview. The result is still applied to the
          full-size layer when you press OK.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and try Forward Warp on a photo of your own. The{" "}
          <Link href="/liquify">Liquify guide</Link> has the short version of these steps.
        </p>
      </>
    ),
  },
  {
    slug: "make-a-photo-collage-in-your-browser",
    title: "How to make a photo collage in your browser",
    description:
      "Make a photo collage in Picstea: draw a frame for each photo on a 10 px grid, even out the gaps with Distribute, clip the photos in and export a JPEG.",
    published: "2026-12-24",
    draft: false,
    body: () => (
      <>
        <p>
          To make a photo collage in Picstea, create a canvas with <strong>File → New…</strong>,
          draw one rectangle for each photo, place a photo directly above each rectangle and choose{" "}
          <strong>Layer → Create Clipping Mask</strong> so the photo shows only inside its
          rectangle. A 10 px grid and <strong>Layer → Distribute</strong> keep the gaps equal, and
          locking the rectangles stops them from moving while you reframe the photos. When it looks
          right, <strong>File → Export As…</strong> saves the collage as a JPEG.
        </p>
        <p>
          The example here uses four photos from a weekend trip on a 1080 × 1080 square: one wide
          photo across the top and three square ones below, with 30 px of white between them and
          around the edge. Your browser reads the photos from your disk and they stay on your
          device; nothing is uploaded.
        </p>

        <h2>How do I set up the canvas and a grid?</h2>
        <p>
          Open <EditorLink>the editor</EditorLink> and choose <strong>File → New…</strong>{" "}
          (Ctrl+Alt+N, or Cmd+Alt+N on a Mac). Type &ldquo;instagram&rdquo; into{" "}
          <strong>Search sizes</strong> and click <strong>Instagram post</strong>, which is 1080 ×
          1080 px. Leave <strong>Background</strong> on <strong>White</strong> and click{" "}
          <strong>Create</strong>. The white background is what will show in the gaps. It arrives as
          a layer called Background that is already locked.
        </p>
        <p>
          Now choose <strong>View → Grid Size…</strong>, type 10 into{" "}
          <strong>Grid every (px)</strong> and click <strong>OK</strong>. The field accepts 2 to
          1000 and the dialog turns the grid on. <strong>View → Snap</strong> is ticked by default,
          so with a line every 10 px, each edge you draw or drag lands on a multiple of 10. The
          numbers for this layout are all multiples of 10: three squares of 320 px and four gaps of
          30 px add up to 1080.
        </p>

        <h2>How do I draw the frames?</h2>
        <p>
          Each photo gets a rectangle that acts as its frame. Press <strong>U</strong> for the Shape
          tool and click <strong>Rectangle</strong> in the options bar. Tick <strong>Fill</strong>{" "}
          and leave the colour as it is, since the photos will cover it. Untick{" "}
          <strong>Stroke</strong> and set <strong>Radius</strong> to 0.
        </p>
        <ol>
          <li>
            Drag a box across the top of the canvas. In the Properties panel, under{" "}
            <strong>Transform</strong>, type 1020 into <strong>W</strong> and 670 into{" "}
            <strong>H</strong>, then 30 into <strong>X</strong> and 30 into <strong>Y</strong>,
            pressing Enter after each. Set the size first: W and H resize the shape around its
            centre, which moves its corner.
          </li>
          <li>
            Drag a small box in the bottom-left corner, holding <strong>Shift</strong> to keep it
            square. Give it W 320, H 320, X 30 and Y 730.
          </li>
          <li>
            With that square selected, press Cmd/Ctrl+J twice (
            <strong>Layer → Duplicate Layer</strong>). Each copy sits exactly on top of the
            original. Select one copy and type 730 into X to send it to the right-hand side. Drag
            the other copy to somewhere near the middle.
          </li>
          <li>
            Cmd-click (Ctrl-click) the three squares in the Layers panel and choose{" "}
            <strong>Layer → Distribute → Distribute Horizontal Spacing</strong>. The two outer
            squares stay where they are and the middle one moves until both gaps are the same, which
            here is 30 px.
          </li>
        </ol>
        <p>
          With several layers selected, the Properties panel shows the same commands as buttons;
          this one is labelled <strong>H spacing</strong>. Double-click a layer&apos;s name, or
          press F2, to rename the four rectangles to something like &ldquo;Frame top&rdquo; and
          &ldquo;Frame left&rdquo;. The post on{" "}
          <Link href="/blog/select-align-and-distribute-several-layers">
            selecting, aligning and distributing several layers
          </Link>{" "}
          has more on multi-layer selections.
        </p>

        <h2>How do I stop the frames from moving?</h2>
        <p>
          Click the first frame in the Layers panel, Shift-click the last one to select all four,
          and choose <strong>Layer → Lock Layers</strong>. Clicking the padlock on any of the
          selected rows does the same thing for all of them. A locked layer can&apos;t be dragged.
          If you try, Picstea shows a message such as &ldquo;&quot;Frame top&quot; is locked. Unlock
          it to move it.&rdquo; and the layer&apos;s settings in the Properties panel are greyed out
          under the note <strong>Layer is locked.</strong> A photo can still be clipped to a locked
          frame.
        </p>

        <h2>How do I put a photo in each frame?</h2>
        <ol>
          <li>Click the top frame in the Layers panel.</li>
          <li>
            Choose <strong>File → Place → Place Image as Layer…</strong> and pick the photo. It
            arrives centred on the canvas at its original pixel size, directly above the layer you
            had selected.
          </li>
          <li>
            Choose <strong>Layer → Create Clipping Mask</strong> (Cmd/Ctrl+Alt+G). The photo now
            shows only inside the frame, and the Layers panel indents it with ↳.
          </li>
          <li>
            Press <strong>Cmd/Ctrl+T</strong> for Free Transform, hold <strong>Shift</strong> to
            keep the proportions and drag a corner handle until the photo just covers the frame.
            Drag inside the box to choose which part shows.
          </li>
        </ol>
        <p>
          Repeat this for the three squares. Each photo is larger than its frame, and the hidden
          part still counts when the Move tool&apos;s <strong>Auto-select layer</strong> option
          picks a layer under the pointer, so a click in one square can pick up the photo that
          belongs to its neighbour. If that happens, untick <strong>Auto-select layer</strong> in
          the options bar, select the photo you want in the Layers panel and drag again. The{" "}
          <Link href="/blog/make-a-youtube-thumbnail">YouTube thumbnail post</Link> uses the same
          clipping mask with a rounded frame and a border.
        </p>

        <h2>How do I keep track of eight layers?</h2>
        <p>
          Four frames and four photos are already a long list, and colour labels make it easier to
          read. Select a frame and its photo, then choose{" "}
          <strong>Layer → Colour Label → Blue</strong>. A blue bar appears at the left edge of both
          rows. The choices are Red, Orange, Yellow, Green, Blue, Violet and Gray, plus{" "}
          <strong>No Colour</strong> to remove the label, and the same list is under{" "}
          <strong>Color</strong> when you right-click a layer. I give each frame and photo pair its
          own colour. Labels don&apos;t change the image, and they are saved in projects and PSD
          files.
        </p>
        <p>
          You can also put each pair in a group. Select the frame and its photo and choose{" "}
          <strong>Layer → Group Layers</strong> (Cmd/Ctrl+G). The group is named Group 1, Group 2
          and so on, the layers keep their order inside it so the clipping mask still works, and the
          group can be collapsed to one row. The{" "}
          <Link href="/docs/layers-groups-and-masks">layers, groups and masks guide</Link> covers
          groups in more detail.
        </p>

        <h2>How do I change the corners or the background colour?</h2>
        <p>
          For rounded corners, unlock a frame, select it and type a value into{" "}
          <strong>Radius</strong> in the Properties panel. The clipped photo takes the new corners
          at once. The field belongs to the active layer, so the four frames are changed one at a
          time.
        </p>
        <p>
          For gaps in another colour, click the padlock on the Background layer to unlock it and
          pick a colour in the <strong>Color</strong> field of the Properties panel. To swap a
          photo, delete it, select its frame, then place and clip the new one as before.
        </p>

        <h2>How do I export the collage?</h2>
        <p>
          Choose <strong>File → Export As…</strong> (Cmd/Ctrl+Shift+E), pick <strong>JPEG</strong>{" "}
          and leave <strong>Quality</strong> at 90%. The grid is never part of the exported image.
          If you want to see the collage without it first, <strong>View → Show → Grid</strong>{" "}
          (Cmd/Ctrl+&apos;) turns it off. The{" "}
          <Link href="/docs/guides-grid-and-snapping">rulers, guides, grid and snapping guide</Link>{" "}
          explains what else snaps.
        </p>
        <p>
          Choose <strong>File → Save Project As…</strong> as well. The <code>.picstea</code> file
          keeps the frames, labels and locks, so next month&apos;s collage only needs new photos.
        </p>

        <h2>What does Picstea not do here?</h2>
        <p>
          Picstea has no ready-made collage layouts and no command that arranges photos for you. You
          draw the frames yourself, and changing the gap later means retyping the frame sizes. If
          you would rather pick a layout and drop photos into it, the{" "}
          <Link href="/canva-alternative">Picstea vs Canva</Link> page compares the two ways of
          working.
        </p>

        <h2>Questions people ask</h2>
        <h3>Can I make a collage with more than four photos?</h3>
        <p>
          Yes. Draw one rectangle per photo. For a 3 × 3 grid on the same canvas, use nine 320 px
          squares with rows at Y 30, 380 and 730. <strong>Distribute Vertical Spacing</strong> evens
          out a column the way the horizontal command evens out a row.
        </p>
        <h3>Why is Distribute greyed out?</h3>
        <p>
          It needs three or more layers selected. With two, type their positions into X and Y in the
          Properties panel instead.
        </p>
        <h3>Can the gaps be transparent?</h3>
        <p>
          Yes. Choose <strong>Transparent</strong> for <strong>Background</strong> in the New dialog
          and export a PNG, because JPEG has no transparency. The{" "}
          <Link href="/blog/png-vs-jpeg-vs-webp">PNG vs JPEG vs WebP post</Link> compares the
          formats.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and start from the Instagram post preset.
        </p>
      </>
    ),
  },
  {
    slug: "watermark-a-photo-picstea-vs-gimp",
    title: "Watermark a photo: Picstea vs GIMP",
    description:
      "Add a corner signature, an embossed mark or a repeated text watermark to a photo in Picstea, reuse it on other photos, and see how GIMP does the same.",
    published: "2026-12-25",
    draft: false,
    body: () => (
      <>
        <p>
          To watermark a photo in Picstea, open it, type your name with the Type tool, line the text
          up with a corner using <strong>Layer → Align</strong> and lower the layer&apos;s{" "}
          <strong>Opacity</strong> in the Properties panel. To cover the whole photo, merge the text
          into an empty layer and run <strong>Filter → Other → Repeat…</strong>, which tiles it in
          rows and columns. GIMP can do both too, with its Text tool and its Tile filter. For a
          folder of photos GIMP has the advantage, because it can be scripted and Picstea&apos;s
          Batch can&apos;t add text or a logo.
        </p>
        <p>
          The example is a 2400 × 1600 px photo that a photographer wants to send to a client as a
          proof, marked &ldquo;© Studio North&rdquo;. Both programs work on your own computer. In
          Picstea the photo is opened inside the browser and nothing is uploaded, so the unmarked
          version stays with you.
        </p>

        <h2>How do I put a small watermark in the corner?</h2>
        <ol>
          <li>
            Open the photo in <EditorLink>the editor</EditorLink> and press <strong>T</strong> for
            the Type tool. Click on the photo, type the text and press Cmd/Ctrl+Enter to finish.
            With a US keyboard, © is Option+G on a Mac; in Windows, hold Alt and type 0169 on the
            number pad.
          </li>
          <li>
            In the Properties panel, set <strong>Size</strong> and <strong>Color</strong>. On this
            photo I use 60 px and white.
          </li>
          <li>
            Choose <strong>Layer → Align → Align Right Edges</strong>, then{" "}
            <strong>Layer → Align → Align Bottom Edges</strong>. A single layer lines up with the
            canvas, so the text lands in the bottom right corner, touching both edges.
          </li>
          <li>
            Press <strong>V</strong> for the Move tool and nudge the text inwards. An arrow key
            moves it 1 px, and Shift with an arrow key moves it 10 px.
          </li>
          <li>
            Set <strong>Opacity</strong> to about 50%. If the corner is bright, tick{" "}
            <strong>Drop shadow</strong> under Effects so white text still shows.
          </li>
        </ol>
        <p>
          The text stays editable, so next year&apos;s date is a quick change. The{" "}
          <Link href="/add-text-to-photo">add text to a photo</Link> guide covers fonts and spacing.
          If your mark is a logo, use <strong>File → Place → Place Embedded…</strong> with a
          transparent PNG or an SVG and align it the same way.
        </p>

        <h2>How do I make an embossed, see-through watermark?</h2>
        <p>
          An embossed mark has no colour of its own. You see only the light and dark edges of the
          letters, with the photo showing through. Select the text layer and choose{" "}
          <strong>Layer → Layer Style → Blending Options…</strong>. Open the <strong>Styles</strong>{" "}
          page and click <strong>Embossed</strong>, one of the built-in styles. Then go back to the{" "}
          <strong>Blending Options</strong> page and drag <strong>Fill Opacity</strong> to 0.
        </p>
        <p>
          Fill Opacity fades the letters but leaves the bevel around them, while{" "}
          <strong>Opacity</strong> fades both. The Embossed style uses a 10 px bevel, which suits
          text around 200 px tall. For smaller text, open <strong>Bevel and Emboss</strong> and
          lower <strong>Size</strong>. To keep the look for other photos, click{" "}
          <strong>New Style…</strong> and give it a name. Saved styles stay in this browser, but the
          dialog applies them with one click, Fill Opacity included.
        </p>

        <h2>How do I repeat a watermark across the whole photo?</h2>
        <p>
          A corner mark can be cropped off. A repeated one is harder to remove, which is why proofs
          often carry it. Picstea&apos;s Repeat filter shrinks a layer and tiles it inside the same
          box, so the layer needs to be as large as the photo before you run it.
        </p>
        <ol>
          <li>
            Type the text and make it large, because it is about to shrink. I use 220 px. Set{" "}
            <strong>°</strong> under Transform to −30 to tilt it.
          </li>
          <li>
            Centre it with <strong>Layer → Align → Align Horizontal Centers</strong> and{" "}
            <strong>Align Vertical Centers</strong>.
          </li>
          <li>
            Choose <strong>Layer → New → New Layer</strong>, then{" "}
            <strong>Layer → Arrange → Send Backward</strong>. The empty layer now sits between the
            photo and the text.
          </li>
          <li>
            Select the text layer again and choose <strong>Layer → Merge Down</strong> (Cmd/Ctrl+E).
            The text is now pixels on a layer the size of the photo. Check that only the photo and{" "}
            <strong>Layer 1</strong> are left; if you merged into the photo by mistake, undo.
          </li>
          <li>
            Choose <strong>Filter → Other → Repeat…</strong>, set <strong>Columns</strong> and{" "}
            <strong>Rows</strong> to 4 and leave <strong>Mirror</strong> off, or half the tiles will
            read backwards. Click <strong>OK</strong>.
          </li>
          <li>
            Lower the layer&apos;s <strong>Opacity</strong> to about 25%.
          </li>
        </ol>
        <p>
          With 4 columns and 4 rows the 220 px text comes out at 55 px, sixteen times over. Both
          settings go from 1 to 50. Use the same number for each, since different numbers stretch
          the letters. The wording is fixed once you merge, so before step 4 duplicate the text
          layer and hide the copy if you expect to change it. The{" "}
          <Link href="/docs/filters">filters guide</Link> lists the other filters in that menu.
        </p>

        <h2>How do I use the same watermark on other photos?</h2>
        <p>
          Hide the photo layer by clicking its eye in the Layers panel, then choose{" "}
          <strong>File → Export As…</strong> and <strong>PNG</strong>. You get a transparent file
          with only the watermark in it. In the next photo, choose{" "}
          <strong>File → Place → Place Embedded…</strong> and pick that PNG. It arrives centred at
          its original size as a smart object. If the photo has other dimensions, drag a corner
          handle with the Move tool and hold <strong>Shift</strong> to keep the proportions.
        </p>
        <p>
          For several photos of the same size, one document is quicker. Select the photo layer and
          choose <strong>File → Place → Place Image as Layer…</strong>; you can pick more than one
          file. The new photos land above the first photo and below the watermark. Show one at a
          time and export each. Give every export its own name, because the suggested file name
          comes from the document.
        </p>

        <h2>Can Picstea watermark a whole folder at once?</h2>
        <p>
          No. <strong>File → Automate → Batch…</strong> plays a recorded action on up to 200 files,
          but actions don&apos;t record typed text or placed images, so an action can&apos;t bring
          in a watermark. Batch is still useful for steps that are recorded, such as filters and
          adjustment layers. The{" "}
          <Link href="/docs/actions-batch-colours-and-history">actions and batch guide</Link> has
          the full list.
        </p>

        <h2>How do you add a watermark in GIMP?</h2>
        <p>
          GIMP is a desktop program, so you install it first. According to its 3.0 manual, the Text
          tool (also <strong>T</strong>) puts text on a new layer that you can edit on the canvas,
          and the Layers dialog has an Opacity slider and a Mode menu. A corner watermark therefore
          takes about the same steps as in Picstea.
        </p>
        <p>
          The repeated version works differently. <strong>Filters → Map → Tile…</strong> makes
          copies of an image inside a new, bigger one. You make a small image holding one watermark,
          then enter the new width and height. The manual suggests multiples of the original size so
          no tile is cut off. After saving the result, <strong>File → Open as Layers…</strong> adds
          it on top of the photo. Tile keeps the mark at its original size, where Picstea&apos;s
          Repeat shrinks it to fit.
        </p>
        <p>
          For a large set, GIMP can be started from the command line with <code>--batch</code> to
          run a script, and with <code>--no-interface</code> to keep its window closed. You have to
          write or find that script. The <Link href="/gimp-alternative">GIMP alternative</Link> page
          compares the two programs more broadly.
        </p>

        <h2>Questions people ask</h2>
        <h3>How visible should a watermark be?</h3>
        <p>
          I start at 50% opacity for a corner mark and 25% for a repeated one, then check it over
          the lightest and darkest parts of the photo at <strong>View → 100%</strong>. White text
          disappears on a pale sky, and a drop shadow or the embossed version helps there.
        </p>
        <h3>Can someone remove my watermark?</h3>
        <p>
          Yes, with enough effort. A corner mark can be cropped or retouched away, and a repeated
          one takes longer. Sending a smaller copy also helps: <strong>Image → Image Size…</strong>{" "}
          reduces the pixels before you export.
        </p>
        <h3>Should I export the marked photo as JPEG or PNG?</h3>
        <p>
          JPEG for photos, since the file is smaller. Both formats flatten the layers, so the client
          can&apos;t switch the watermark off. Don&apos;t send a PSD or a <code>.picstea</code>{" "}
          project, because those keep it on a separate layer.
        </p>
        <h3>Does Picstea add its own watermark?</h3>
        <p>
          No. Exports contain only what is in your document, and you don&apos;t need an account to
          save them.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> with a photo you want to share and try the corner
          version first.
        </p>
      </>
    ),
  },
  {
    slug: "make-a-wood-texture-from-scratch",
    title: "Make a wood texture from scratch in your browser",
    description:
      "Draw a wood grain background without a photo: Fibers for the grain, Displace to bend it, Gradient Map for the colour, then Offset and Stroke for floorboards.",
    published: "2026-12-26",
    draft: false,
    body: () => (
      <>
        <p>
          To make a wood texture without a photo, fill a pixel layer and run{" "}
          <strong>Filter → Render → Fibers…</strong> to get straight grey grain, bend the grain with{" "}
          <strong>Filter → Distort → Displace…</strong>, and colour it with a{" "}
          <strong>Gradient Map</strong> adjustment layer that runs from dark brown to tan. That
          gives you one wide board. Offset and Stroke can then cut it into planks.
        </p>
        <p>
          The example is a 1600 × 1200 px floor of four planks, to go behind a menu or a product
          shot. It all runs in your browser, nothing is uploaded, and since no photo is involved you
          have no stock licence to check.
        </p>

        <h2>How do I set up the canvas?</h2>
        <ol>
          <li>
            Open the <EditorLink>editor</EditorLink>, choose <strong>File → New…</strong> and create
            a 1600 × 1200 px document.
          </li>
          <li>
            Choose <strong>Layer → New → New Layer</strong> (Cmd/Ctrl+Shift+N).
          </li>
          <li>
            Press Cmd/Ctrl+A, choose <strong>Edit → Fill with Foreground</strong>, then press
            Cmd/Ctrl+D to deselect.
          </li>
        </ol>
        <p>
          The colour of the fill makes no difference, because Fibers paints over it. The step is
          there because filters need a pixel layer with something on it, and on an empty layer
          Picstea shows a notice instead of opening the filter.
        </p>

        <h2>How do I draw the wood grain?</h2>
        <p>
          Choose <strong>Filter → Render → Fibers…</strong> and set <strong>Variance</strong> to 6
          and <strong>Strength</strong> to 64. The layer fills with vertical grey strands. Both
          sliders go from 1 to 64:
        </p>
        <ul>
          <li>
            <strong>Variance</strong> sets how fast the shade changes from left to right. Low values
            give broad, soft bands like pine. The default of 16 gives fine, tight lines, and past 33
            the slider has no further effect.
          </li>
          <li>
            <strong>Strength</strong> sets how long each strand is. The default of 4 looks more like
            cloth than wood, so I use the maximum.
          </li>
        </ul>
        <p>
          Fibers is random. The pattern stays the same while you move the sliders, and closing the
          dialog and opening it again gives you a different one. On layers above 2 megapixels the
          preview is calculated at a smaller size, so the strands you get after pressing{" "}
          <strong>OK</strong> won&apos;t match the preview line for line. The 1600 × 1200 px layer
          here is just under that limit.
        </p>

        <h2>How do I make the grain look less straight?</h2>
        <p>
          Real grain drifts sideways as it runs along the board. Choose{" "}
          <strong>Filter → Distort → Displace…</strong> and use these settings:
        </p>
        <ul>
          <li>
            <strong>Horizontal scale</strong> 50% and <strong>Vertical scale</strong> 0%, so the
            strands only move left and right.
          </li>
          <li>
            <strong>Displacement map</strong>: <strong>Clouds</strong>. This is soft random noise
            that Picstea generates; you don&apos;t load a file.
          </li>
          <li>
            <strong>Map size</strong> 500 px. A large map gives long, lazy bends. At 60 px, the
            default, the grain looks shaky.
          </li>
          <li>
            <strong>Undefined areas</strong>: <strong>Wrap around</strong>. The default,{" "}
            <strong>Repeat edge pixels</strong>, can leave a flat smear along the left or right
            edge.
          </li>
        </ul>
        <p>
          For calmer wood, lower the horizontal scale to about 25%. If you want the whole board to
          bow in one direction, add <strong>Filter → Distort → Shear…</strong> with{" "}
          <strong>Amount</strong> around 8%. It pushes the middle of the layer sideways and leaves
          the top and bottom edges where they are.
        </p>

        <h2>How do I turn the grey grain brown?</h2>
        <p>
          Choose <strong>Layer → New Adjustment Layer → Gradient Map…</strong>. In the Properties
          panel, click the first stop&apos;s swatch and set a dark brown such as #4a2a14, then set
          the second stop to a light tan such as #e0b07a. The dark strands take the first colour and
          the light strands the second.
        </p>
        <p>
          The grain underneath is still grey, so you can change the wood whenever you like by
          picking two other colours. Try #2b1a12 and #8a5a3a for something closer to walnut, or
          #6b6660 and #cfc8bd for weathered grey boards. <strong>Add stop</strong> puts in a third
          colour if two look too even. The{" "}
          <Link href="/blog/vibrance-color-balance-gradient-map-and-more">
            adjustment layers post
          </Link>{" "}
          has more on Gradient Map.
        </p>

        <h2>How do I split the board into planks?</h2>
        <p>
          Each plank needs grain that doesn&apos;t continue into its neighbour, and a dark gap. Both
          are done on the grain layer, so select it in the Layers panel first.
        </p>
        <ol>
          <li>
            Choose <strong>View → Grid Size…</strong> and enter 400. The grid switches on, and with{" "}
            <strong>View → Snap</strong> ticked the marquee sticks to it.
          </li>
          <li>
            Press <strong>M</strong> and drag a marquee over the second plank, from the top edge to
            the bottom. The status bar should read 400 × 1200.
          </li>
          <li>
            Choose <strong>Filter → Other → Offset…</strong>. Leave <strong>Horizontal</strong> at
            0, set <strong>Vertical</strong> to 850 and keep <strong>Undefined areas</strong> on{" "}
            <strong>Wrap around</strong>.
          </li>
          <li>
            Choose <strong>Edit → Stroke…</strong>, set the width to 4 px, the colour to black and
            the location to <strong>Center</strong>.
          </li>
          <li>
            Repeat for the third and fourth planks with other vertical values, such as 300 and 700.
          </li>
        </ol>
        <p>
          The filter only changes what is inside the selection, so each plank slides down by its own
          amount. Where the bottom of the grain wraps round to meet the top, you get a break across
          the plank that looks like two boards laid end to end. Different vertical values stagger
          those joints. The stroke is painted in black on the grey layer, and the Gradient Map turns
          it into your darkest brown. Stroke draws nothing along the edges of the canvas, so the
          texture has no frame around it. The <Link href="/docs/selections">selections guide</Link>{" "}
          covers the marquee and its options.
        </p>

        <h2>How do I make the colour less even?</h2>
        <p>
          With the grain layer selected, add another new layer and fill it as before. It lands above
          the grain and below the Gradient Map. Run <strong>Filter → Render → Clouds…</strong> with{" "}
          <strong>Scale</strong> at 600 px, then set the layer&apos;s <strong>Blend</strong> to{" "}
          <strong>Soft Light</strong> in the Properties panel. Some areas of the floor go darker and
          others lighter, as if the boards had aged. Lower the <strong>Opacity</strong> if it looks
          stained.
        </p>

        <h2>How do I turn the planks sideways and save the texture?</h2>
        <p>
          Fibers only draws vertical strands. For horizontal boards, choose{" "}
          <strong>Image → Image Rotation → 90° Clockwise</strong> at the end, which turns the canvas
          and every layer together. If you need a landscape result, start with a 1200 × 1600 px
          document.
        </p>
        <p>
          Save a copy with <strong>File → Save Project As…</strong> so the colours stay editable,
          then use <strong>File → Export As…</strong>. JPEG or WebP suits a texture this detailed,
          as a lossless PNG will be much larger. The{" "}
          <Link href="/blog/png-vs-jpeg-vs-webp">PNG vs JPEG vs WebP post</Link> explains why.
        </p>

        <h2>Questions people ask</h2>
        <h3>Can I add knots to the wood?</h3>
        <p>
          There is no knot filter. <strong>Filter → Liquify…</strong> is the closest: use its Twirl
          Clockwise and Bloat tools on the grain layer to swirl the strands around a point. The{" "}
          <Link href="/liquify">Liquify guide</Link> shows how the tools work.
        </p>
        <h3>Does the texture tile without seams?</h3>
        <p>
          Not by itself. The{" "}
          <Link href="/blog/make-a-seamless-texture-picstea-vs-photoshop-gimp">
            seamless texture post
          </Link>{" "}
          shows how to move the seams to the middle and paint them out.
        </p>
        <h3>Can I change the grain settings later?</h3>
        <p>
          Only partly. After <strong>Layer → Smart Object → Convert to Smart Object</strong>, Fibers
          and Displace are added as smart filters with settings you can reopen. But a smart object
          is redrawn at the size it is shown, and Fibers draws a different pattern at each size, so
          the grain changes when you zoom out or rasterize the layer. For this texture I stay on a
          pixel layer and use undo.
        </p>
        <h3>Can I make several different boards quickly?</h3>
        <p>
          Yes. Record the fill, Fibers, Displace and Gradient Map steps as an action. The settings
          are saved but the random pattern isn&apos;t, so every time you play it you get new grain.
          The <Link href="/docs/actions-batch-colours-and-history">actions guide</Link> explains
          recording.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink>, run Fibers at Variance 6 and Strength 64, and
          change the two browns until it looks like your table.
        </p>
      </>
    ),
  },
  {
    slug: "glitch-effect-on-a-photo-picstea-vs-gimp",
    title: "Glitch effect on a photo: Picstea vs GIMP",
    description:
      "Make a glitch effect by hand in Picstea with shifted colour channels, torn strips and scan lines, and see which steps GIMP's own filters do faster.",
    published: "2026-12-27",
    draft: false,
    body: () => (
      <>
        <p>
          To make a glitch effect in Picstea, shift a few horizontal strips of the photo sideways
          with the <strong>Offset</strong> filter, add one copy of the layer that only changes red
          and another that only changes blue, nudge those copies apart, and lay thin dark lines over
          the top. Picstea has no one-click glitch filter. GIMP&apos;s <strong>Shift</strong> filter
          tears a photo into random rows in one step, which Picstea can&apos;t do. The colour split
          is easier in Picstea, because a layer can be limited to one channel and moved while you
          watch.
        </p>
        <p>
          The example is a 1600 × 1200 px portrait of a singer that should become a gig poster. The
          pixel values below suit that size, so double them for a photo twice as wide. Picstea does
          the work in your browser tab, so the photo stays on your device and nothing is uploaded.
        </p>

        <h2>How do I tear the photo into shifted strips?</h2>
        <p>
          Do this step first. The colour copies you make later are copies of this layer, so they
          pick up the same tears.
        </p>
        <ol>
          <li>
            Open the photo in <EditorLink>the Picstea editor</EditorLink> and press Cmd/Ctrl+J (
            <strong>Layer → Duplicate Layer</strong>). The bottom layer stays as your untouched
            original.
          </li>
          <li>
            Press M for the Rectangular Marquee and drag a wide, flat box across the whole photo,
            about 80 px high, at the forehead.
          </li>
          <li>
            Choose <strong>Filter → Other → Offset…</strong>. Set <strong>Horizontal</strong> to 60
            and leave <strong>Undefined areas</strong> on <strong>Wrap around</strong>, then press{" "}
            <strong>OK</strong>. Only the strip moves. What leaves on the right comes back in on the
            left, so there is no hole.
          </li>
          <li>
            Drag another box of a different height over the mouth and choose{" "}
            <strong>Filter → Last Filter</strong> (Cmd/Ctrl+Option/Alt+F) to repeat the same shift,
            or open Offset again and enter a negative number to push the strip left.
          </li>
        </ol>
        <p>
          Three to five strips of uneven height are enough here. With a strip selected you can also
          run <strong>Filter → Pixelate → Mosaic…</strong> at a <strong>Cell size</strong> of about
          24 px, which looks like a badly compressed video frame. Press Cmd/Ctrl+D to deselect when
          you finish. The <Link href="/docs/selections">selections guide</Link> covers the marquee
          tools.
        </p>

        <h2>How do I split the red and blue channels?</h2>
        <ol>
          <li>
            Select the torn layer and press Cmd/Ctrl+J. Double-click the copy&apos;s name and call
            it Red.
          </li>
          <li>
            Choose <strong>Layer → Layer Style → Blending Options…</strong>. Under{" "}
            <strong>Advanced Blending</strong>, find <strong>Channels</strong>, untick{" "}
            <strong>G</strong> and <strong>B</strong>, and press <strong>OK</strong>. The layer now
            changes only the red part of the picture. Nothing looks different yet, because it sits
            exactly on top of its twin.
          </li>
          <li>
            Press V for the Move tool and use the arrow keys. Each press moves the layer 1 px, or 10
            px with Shift. Go 12 px to the left and red fringes appear.
          </li>
          <li>
            Select the torn layer again, press Cmd/Ctrl+J and name this copy Blue. In Blending
            Options untick <strong>R</strong> and <strong>G</strong>, then move it 12 px to the
            right.
          </li>
        </ol>
        <p>
          Go back to the torn layer for the second copy. A duplicate of Red would keep red&apos;s
          channel setting. You can move each colour again whenever you like, and in any direction: a
          few pixels up on Blue makes the split look less tidy. The{" "}
          <Link href="/blog/layer-styles-blend-if-and-the-image-menu">layer styles post</Link>{" "}
          describes the other controls in that dialog.
        </p>

        <h2>Is there a faster way to get the colour fringes?</h2>
        <p>
          Yes, <strong>Filter → Stylize → Chromatic Aberration…</strong> on the torn layer. Set{" "}
          <strong>Mode</strong> to <strong>Linear</strong> and <strong>Amount</strong> to 12 px. At
          an <strong>Angle</strong> of 0° red moves right and blue moves left by that amount, and
          180° swaps them. It takes one dialog, but both colours always move the same distance in
          opposite directions, and on a pixel layer the result is fixed once you press OK. For a
          poster the two layers are worth the extra minute.
        </p>

        <h2>How do I add scan lines?</h2>
        <ol>
          <li>
            Click the top layer in the Layers panel, then choose{" "}
            <strong>Layer → New → New Fill Layer</strong>. It covers the photo for now, and its
            colour doesn&apos;t matter.
          </li>
          <li>
            Open <strong>Layer → Layer Style → Blending Options…</strong>, tick{" "}
            <strong>Pattern Overlay</strong>, pick the horizontal stripes and set{" "}
            <strong>Scale</strong> to 25%. That gives lines 2 px thick with 2 px between them.
          </li>
          <li>
            Click <strong>Blending Options</strong> at the top of the list, set{" "}
            <strong>Blend Mode</strong> to <strong>Multiply</strong> and <strong>Opacity</strong> to
            40%, and press <strong>OK</strong>.
          </li>
        </ol>
        <p>
          The lines must sit above both colour copies. If Red ends up on top, red comes through at
          full strength and the whole picture turns pink. Judge the lines at{" "}
          <strong>View → 100%</strong> (Cmd/Ctrl+1), since lines this thin can blur or form bands
          when you zoom out.
        </p>
        <p>
          To finish, choose <strong>File → Export As…</strong>. PNG keeps the lines crisp, while
          JPEG tends to smear thin lines and strong colour edges. Keep a layered copy with{" "}
          <strong>File → Save Project As…</strong> so you can still move the colours next week.
        </p>

        <h2>How would I do this in GIMP?</h2>
        <p>The GIMP 3.0 manual has a command for each part of the effect:</p>
        <ul>
          <li>
            Tearing: <strong>Filters → Distorts → Shift…</strong> moves every row of pixels by a
            random distance, up to a limit you set between 1 and 200 px. It can work on the layer or
            a selection, horizontally or vertically, and <strong>New Seed</strong> gives another
            random version.
          </li>
          <li>
            Colour split: <strong>Colors → Components → Decompose…</strong> with{" "}
            <strong>Decompose to layers</strong> ticked makes a new greyscale image with one layer
            per channel. <strong>Layer → Transform → Offset…</strong> shifts the content of one
            layer, and <strong>Colors → Components → Compose…</strong> builds a colour image from
            the channels again.
          </li>
          <li>
            Screen texture: <strong>Filters → Distorts → Video Degradation…</strong> imitates the
            red, green and blue dots of a low-resolution screen, with a choice of patterns.
          </li>
        </ul>
        <p>
          Picstea has no filter that moves each row by its own random amount, so Shift wins for
          tearing. The nearest is <strong>Filter → Distort → Wave…</strong> with{" "}
          <strong>Type</strong> set to <strong>Square</strong>, and that pushes columns up and down
          as well as rows sideways, so it breaks the photo into blocks. Picstea has no RGB dot
          filter either. GIMP&apos;s colour split takes more steps, because you work on grey layers
          and see the colours after composing. The{" "}
          <Link href="/gimp-alternative">Picstea vs GIMP</Link> page compares the two on everything
          else.
        </p>

        <h2>Which one should I use?</h2>
        <p>
          Use GIMP if you want fine, noisy tearing over a whole photo, or its screen dot patterns.
          It is a desktop program, so you need to install it first. Use Picstea if you want to
          choose where each strip goes and adjust the colours by eye, or if you can&apos;t install
          software on the computer you&apos;re using.
        </p>

        <h2>Questions people ask</h2>
        <h3>How do I keep the face readable?</h3>
        <p>
          Leave the eyes out of the strips and keep the colour shift small. You can also select the
          Red layer, choose <strong>Layer → Raster Mask → Add Layer Mask</strong> and paint black
          over the eyes, then do the same on Blue. The fringes disappear there and stay everywhere
          else. The <Link href="/docs/layers-groups-and-masks">layers and masks guide</Link>{" "}
          explains masks.
        </p>
        <h3>Can I make glitch text the same way?</h3>
        <p>
          Yes. The channel copies work on a text layer as it is, and the text stays editable, though
          you have to retype it on each copy. Offset and the other filters need pixels, so choose{" "}
          <strong>Layer → Rasterize Layer</strong> before tearing it.
        </p>
        <h3>Can Picstea export an animated glitch GIF?</h3>
        <p>
          No. Picstea exports still images. You could export several versions with the strips in
          different places and join them in another program.
        </p>
        <h3>Can I move a strip by hand instead of using Offset?</h3>
        <p>
          Yes. Select the strip, press V and drag it. The pixels leave a transparent hole behind
          them, and the untouched original shows through it. Offset with{" "}
          <strong>Wrap around</strong> fills the strip from the other side. The{" "}
          <Link href="/docs/filters">filters guide</Link> lists the rest of the Filter menu.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> with a portrait and try the red and blue copies
          first.
        </p>
      </>
    ),
  },
  {
    slug: "make-a-double-exposure-portrait",
    title: "Make a double exposure portrait in your browser",
    description:
      "Blend a portrait and a forest photo into a double exposure in Picstea: a white background, the Screen blend mode, a soft mask over the face and a JPEG export.",
    published: "2026-12-28",
    draft: false,
    body: () => (
      <>
        <p>
          To make a double exposure portrait in Picstea, open a portrait with a light background,
          push that background to pure white with a Levels adjustment layer, place a second photo on
          top and set its <strong>Blend</strong> to <strong>Screen</strong>. The second photo then
          shows only where the portrait is dark, so it fills the hair and clothes and leaves the
          background white. A layer mask brings the face back.
        </p>
        <p>
          The example is a head-and-shoulders portrait of someone with dark hair and a dark jacket,
          taken against a pale wall, combined with a photo of a pine forest under a bright sky. Both
          photos stay on your device; nothing is uploaded.
        </p>

        <h2>Which photos work for a double exposure?</h2>
        <p>
          Screen can only make things lighter, so the second photo needs dark areas in the portrait
          to appear in. Dark hair and dark clothes in front of a light, plain wall are ideal, and a
          profile gives a clearer outline than a face seen from the front. A blond person in a white
          shirt leaves the forest almost nowhere to show.
        </p>
        <p>
          For the second photo, choose something with clear light and dark shapes, such as trees
          against the sky or a city skyline. It should be at least as large in pixels as the
          portrait, so you don&apos;t have to stretch it.
        </p>

        <h2>How do I turn the background white?</h2>
        <ol>
          <li>
            Open the portrait in <EditorLink>the editor</EditorLink> with{" "}
            <strong>File → Open Image…</strong> (Cmd/Ctrl+O).
          </li>
          <li>
            Choose <strong>Layer → New Adjustment Layer → Black &amp; White…</strong>. It has no
            sliders. Skin and wall colours turn grey, so only the forest will bring colour into the
            picture.
          </li>
          <li>
            Choose <strong>Layer → New Adjustment Layer → Levels…</strong> and lower{" "}
            <strong>Input white</strong> from 255 until the wall is completely white. Every tone at
            or above the number you set becomes white, so a wall that measures about 210 needs a
            value a little below that. I use 200 here.
          </li>
        </ol>
        <p>
          Check the corners, which are often darker than the middle of the wall. If one stays grey,
          the forest will show there as a faint patch. Lowering Input white also brightens the skin,
          so stop as soon as the wall is clean. The{" "}
          <Link href="/blog/levels-and-curves-explained">Levels and Curves post</Link> explains the
          other sliders.
        </p>

        <h2>What if the background is busy?</h2>
        <p>
          Levels can&apos;t clear a street or a bookshelf without ruining the person. Cut the person
          out before you add the adjustment layers:
        </p>
        <ol>
          <li>
            Select the person with the Lasso (L), or click an even background with the Magic Wand
            (W) and choose <strong>Select → Inverse</strong>.
          </li>
          <li>
            Choose <strong>Layer → Raster Mask → Add Layer Mask</strong>. With a selection active,
            the new mask shows only what was selected.
          </li>
          <li>
            Make white the foreground colour: press <strong>D</strong> for the default colours, then{" "}
            <strong>X</strong> to swap them. Choose <strong>Layer → New → New Fill Layer</strong>,
            which fills with the foreground colour.
          </li>
          <li>
            Choose <strong>Layer → Arrange → Send Backward</strong> to put the white layer under the
            portrait. Then select the portrait layer again, so the next layers are added above it.
          </li>
        </ol>
        <p>
          The <Link href="/make-background-transparent">transparent background guide</Link> covers
          selecting and masking in more detail.
        </p>

        <h2>How do I blend the second photo in?</h2>
        <ol>
          <li>
            Click the top layer in the Layers panel, then choose{" "}
            <strong>File → Place → Place Image as Layer…</strong> and pick the forest. It arrives
            centred at its own pixel size.
          </li>
          <li>
            In the Properties panel, set <strong>Blend</strong> to <strong>Screen</strong>. The
            white wall stays white and the trees appear inside the hair and jacket.
          </li>
          <li>
            Press <strong>Cmd/Ctrl+T</strong> for Free Transform. Drag the forest until the treetops
            sit where you want them, and hold <strong>Shift</strong> while dragging a corner handle
            to scale it without distorting it.
          </li>
        </ol>
        <p>
          Keep the forest larger than the person on every side. Where it ends, the original dark
          hair or jacket shows with a straight edge.
        </p>

        <h2>Which blend mode should I use: Screen or Lighten?</h2>
        <p>
          Try both, since they treat the middle tones differently. <strong>Screen</strong> adds the
          light of the two photos together, so the result is never darker than either one. Black in
          the portrait shows the forest exactly, white hides it, and skin gets paler with a hint of
          trees in it.
        </p>
        <p>
          <strong>Lighten</strong> compares the two photos in red, green and blue and keeps the
          higher value of each. Skin that is already brighter than the trees doesn&apos;t change at
          all, which keeps more of the face. The transitions are harder, though, because each pixel
          comes from one photo or the other.
        </p>
        <p>
          If your portrait is on a black background, use <strong>Multiply</strong> instead. It works
          the other way round: black stays black and the forest shows in the light areas, so it
          fills the face. The <Link href="/docs/layers-groups-and-masks">layers guide</Link> has
          more on Picstea&apos;s 16 blend modes.
        </p>

        <h2>How do I keep the face visible?</h2>
        <p>
          Hide part of the forest with a layer mask. Nothing is erased, so you can bring any part of
          it back.
        </p>
        <ol>
          <li>
            Select the forest layer and choose <strong>Layer → Raster Mask → Add Layer Mask</strong>
            . The mask is ready to paint on.
          </li>
          <li>
            Press <strong>B</strong> for the Brush and <strong>D</strong> to make black the
            foreground colour. In the options bar set <strong>Hardness</strong> to 0% and{" "}
            <strong>Opacity</strong> to 40%, and pick a <strong>Size</strong> about as wide as the
            face.
          </li>
          <li>
            Paint over the eyes, nose and mouth. Each new stroke hides more of the forest, so two or
            three strokes fade it gradually.
          </li>
          <li>
            If you go too far, press <strong>X</strong> to switch to white and paint the trees back.
          </li>
        </ol>
        <p>
          If you want to move the forest after painting, untick <strong>Move with layer</strong>{" "}
          under <strong>Mask</strong> in the Properties panel first. Otherwise the clear area slides
          off the face together with the trees.
        </p>

        <h2>How do I change the forest&apos;s colour only?</h2>
        <p>
          An adjustment layer normally changes everything below it. To limit one to the forest,
          select the forest layer, choose{" "}
          <strong>Layer → New Adjustment Layer → Hue/Saturation…</strong>, and then{" "}
          <strong>Layer → Create Clipping Mask</strong> (Cmd/Ctrl+Alt+G). The new layer is indented
          with ↳ in the Layers panel. Setting <strong>Saturation</strong> to about −60 gives muted
          greens that sit well beside a grey portrait.
        </p>
        <p>
          For one tint across the whole picture, add a <strong>Gradient Map</strong> at the very top
          and leave it unclipped. The post on{" "}
          <Link href="/blog/vibrance-color-balance-gradient-map-and-more">
            Vibrance, Color Balance and Gradient Map
          </Link>{" "}
          introduces it.
        </p>

        <h2>Why does the effect break when I group the layers?</h2>
        <p>
          Putting the forest and its adjustment in a group with <strong>Cmd/Ctrl+G</strong> changes
          nothing at first, because a new group&apos;s Blend is <strong>Pass Through</strong>: the
          layers inside still blend with the portrait below. Lower the group&apos;s opacity, or give
          the group a mask or an effect, and Picstea draws the group as a separate picture first.
          Screen then has nothing under it inside the group, and the forest covers the white
          background like an ordinary photo.
        </p>
        <p>
          The fix is to set the group&apos;s own <strong>Blend</strong> to <strong>Screen</strong>.
          You can also leave the group alone and lower the opacity of the forest layer.
        </p>

        <h2>How do I save the picture?</h2>
        <p>
          Choose <strong>File → Export As…</strong> (Cmd/Ctrl+Shift+E) and pick{" "}
          <strong>JPEG</strong>, which suits a photo on a white background. To keep the layers for
          later, choose <strong>File → Save Project As…</strong> and store the <code>.picstea</code>{" "}
          file next to the original photos.
        </p>

        <h2>Questions people ask</h2>
        <h3>Can I keep the portrait in colour?</h3>
        <p>
          Yes. Hide or delete the Black &amp; White layer. The skin tones will mix with the
          forest&apos;s colours, so you may need to mask more of the face.
        </p>
        <h3>Can I use three photos?</h3>
        <p>
          Yes. Place the third photo above the others and set it to Screen as well. Each Screen
          layer makes the picture lighter, so mask them to different areas or lower their opacity
          before the dark parts wash out.
        </p>
        <h3>Why is the forest so faint?</h3>
        <p>
          The portrait is too light in that area. Select the Levels layer and raise{" "}
          <strong>Input black</strong> until the hair and clothes are close to black, which gives
          the forest more room to show.
        </p>
        <h3>Does Picstea have a one-click double exposure filter?</h3>
        <p>
          No. You build it from layers as described here, which means the position, the mask and the
          colours can all be changed later.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and try it with a portrait taken against a plain
          wall.
        </p>
      </>
    ),
  },
  {
    slug: "resize-a-banner-ad-picstea-vs-canva",
    title: "Resize a banner ad: Picstea vs Canva",
    description:
      "Turn one banner ad into the other sizes you need with Picstea's ad presets, Duplicate and Canvas Size, and see what Canva's paid Resize tool does for you.",
    published: "2026-12-29",
    draft: false,
    body: () => (
      <>
        <p>
          To resize a banner ad in Picstea, finish one size first, choose{" "}
          <strong>Image → Duplicate</strong> to get a copy in a new tab, change the copy&apos;s
          dimensions with <strong>Image → Canvas Size…</strong>, and move the layers into place.
          Picstea is free and every layer stays editable, but you do the rearranging yourself. Canva
          has a <strong>Resize</strong> button that creates several sizes in one go, and it needs a
          paid plan.
        </p>
        <p>
          The example is a winter sale ad for a small coffee roaster: a photo of a cup, the headline
          &ldquo;Winter roast, 20% off&rdquo; and a &ldquo;Shop now&rdquo; button. It starts as a
          300 × 250 px rectangle and also has to run at 300 × 600 and 728 × 90. The photo stays on
          your device while you work in Picstea, and nothing is uploaded.
        </p>

        <h2>Which banner sizes does Picstea have?</h2>
        <p>
          Choose <strong>File → New…</strong> (Cmd/Ctrl+Alt+N) and open the <strong>Ads</strong>{" "}
          category. It has 13 sizes, including these:
        </p>
        <ul>
          <li>
            <strong>Medium rectangle</strong>, 300 × 250 px
          </li>
          <li>
            <strong>Half page</strong>, 300 × 600 px
          </li>
          <li>
            <strong>Leaderboard</strong>, 728 × 90 px
          </li>
          <li>
            <strong>Wide skyscraper</strong>, 160 × 600 px
          </li>
          <li>
            <strong>Mobile banner</strong>, 320 × 50 px
          </li>
        </ul>
        <p>
          You can also type &ldquo;728&rdquo; or &ldquo;leaderboard&rdquo; into{" "}
          <strong>Search sizes</strong>. The last six sizes you created are kept under{" "}
          <strong>Recent</strong> in this browser. Google Ads accepts all five of the sizes above
          for uploaded image ads, as GIF, JPG or PNG files of up to 150 KB.
        </p>

        <h2>How do I build the first ad so it&apos;s easy to resize?</h2>
        <p>
          Start with the rectangle. Its shape sits between the tall and the wide version, so the
          layers have the least distance to travel later.
        </p>
        <ol>
          <li>
            In <EditorLink>the editor</EditorLink>, create a <strong>Medium rectangle</strong>. Type
            a <strong>Name</strong> such as &ldquo;winter-roast&rdquo;, because the exported file
            takes its name from the document. Set <strong>Background</strong> to{" "}
            <strong>Colour…</strong> and pick a dark brown.
          </li>
          <li>
            Choose <strong>File → Place → Place Embedded…</strong> and pick the photo. It comes in
            as a smart object, which is drawn from the original file at every size. You can shrink
            it for this ad and enlarge it for the next one without losing detail.
          </li>
          <li>
            Press Cmd/Ctrl+T, hold Shift to keep the proportions, and drag a corner handle until the
            photo covers roughly the top half of the ad.
          </li>
          <li>
            Press T, click on the canvas and type the headline. Then draw the button with the Shape
            tool (U) set to <strong>Rectangle</strong> and a <strong>Radius</strong> of about 6 px,
            and put &ldquo;Shop now&rdquo; on it as a second text layer.
          </li>
          <li>
            Click the button shape in the Layers panel, Cmd/Ctrl-click its text and press
            Cmd/Ctrl+G. The two now move as one group.
          </li>
        </ol>
        <p>
          The brown background is a fill layer, so it covers the canvas at any size you give it
          later. The <Link href="/docs/smart-objects-and-smart-filters">smart objects guide</Link>{" "}
          explains how the photo keeps its quality.
        </p>

        <h2>How do I make the 300 × 600 version?</h2>
        <ol>
          <li>
            Choose <strong>Image → Duplicate</strong>. The copy opens in its own tab with
            &ldquo;copy&rdquo; added to the name, and the rectangle stays as it was.
          </li>
          <li>
            Choose <strong>Image → Canvas Size…</strong>, set <strong>Height (px)</strong> to 600
            and leave <strong>Width (px)</strong> at 300. Click the top centre square under{" "}
            <strong>Anchor</strong> and press <strong>OK</strong>. The design keeps its size and 350
            px of brown appear below it.
          </li>
          <li>
            Scale the photo up with Cmd/Ctrl+T until the cup fills the upper half. The sides run off
            the canvas, which is fine.
          </li>
          <li>
            Drag the headline and the button group down with the Move tool (V). For each one, choose{" "}
            <strong>Layer → Align → Align Horizontal Centers</strong> to centre it on the canvas.
          </li>
          <li>
            Select the headline and raise <strong>Size</strong> in the Properties panel. A tall ad
            has room for one word per line.
          </li>
        </ol>
        <p>
          Avoid <strong>Image → Image Size…</strong> for this step. It scales the picture itself, so
          forcing 300 × 250 to 300 × 600 would stretch the cup and the letters to more than twice
          their height.
        </p>

        <h2>How do I turn it into a 728 × 90 leaderboard?</h2>
        <p>
          Go back to the rectangle&apos;s tab, duplicate it again and open Canvas Size. Enter 728
          and 90 and choose the left centre square as the anchor. The canvas grows to the right and
          loses 80 px at the top and at the bottom. Whatever falls outside is hidden, and Canvas
          Size keeps it, so you can drag the headline or the button back in.
        </p>
        <p>
          At 90 px high there is room for one row. Put the photo on the left and scale it down until
          you can recognise the cup, retype the headline on one line in the middle, and move the
          button group to the right. <strong>Layer → Align → Align Vertical Centers</strong> puts
          each of them on the middle of the strip. If a layer has gone missing, click it in the
          Layers panel and use the same command to bring it back to the right height.
        </p>
        <p>
          A skyscraper follows the 300 × 600 steps, starting from that version. For a 320 × 50
          mobile banner, start from the leaderboard and consider dropping the photo.
        </p>

        <h2>How do I keep each file under 150 KB?</h2>
        <p>
          Choose <strong>File → Export As…</strong> (Cmd/Ctrl+Shift+E) in each tab. Pick{" "}
          <strong>JPEG</strong> for an ad with a photo and lower <strong>Quality</strong> from 90%
          if the file is too big. Picstea doesn&apos;t show the file size before you save, so check
          it in your file manager. <strong>PNG</strong> suits flat colour and text. Skip WebP here,
          because it isn&apos;t on Google&apos;s list. The{" "}
          <Link href="/image-compressor">image compressor page</Link> has more on quality settings.
        </p>

        <h2>How does resizing work in Canva?</h2>
        <p>
          Canva&apos;s help centre lists resizing for its Pro, Business, Enterprise, Education and
          Nonprofits plans, among others; the free plan isn&apos;t on the list. You select{" "}
          <strong>Resize</strong> in the editor&apos;s menu bar and choose suggested sizes or enter
          a <strong>Custom size</strong>. <strong>Copy &amp; resize</strong> leaves the original
          alone, and <strong>Resize this design</strong> changes it. If you picked several sizes,
          Canva saves the copies in a new folder.
        </p>
        <p>
          Custom sizes there run from 40 × 40 px to 8000 × 3125 px, so every banner in this post
          fits. Picstea has no command that makes several sizes at once. Its <strong>Batch…</strong>{" "}
          command can&apos;t stand in for one, because actions don&apos;t record Canvas Size or
          moving layers.
        </p>

        <h2>Which one should I use?</h2>
        <p>
          If you already pay for Canva and need ten sizes every week, its Resize tool will save you
          a lot of clicking. Picstea makes more sense for a handful of sizes, for a photo that needs
          masks or retouching first, or when you don&apos;t want an account. The{" "}
          <Link href="/canva-alternative">Picstea vs Canva page</Link> compares them on everything
          else.
        </p>

        <h2>Questions people ask</h2>
        <h3>Can I change the headline in all sizes at once?</h3>
        <p>
          No. Each duplicate is a separate document, so you retype the headline in every tab. Get
          the wording approved on the first ad before you make the copies.
        </p>
        <h3>Can I make a double-size version?</h3>
        <p>
          Yes, and this is where Image Size helps. Duplicate the ad, choose{" "}
          <strong>Image → Image Size…</strong> and enter 600 for a 300 px wide ad.{" "}
          <strong>Constrain proportions</strong> fills in the height. Text and shapes stay sharp,
          and so does the photo if the original has enough pixels.
        </p>
        <h3>Can Picstea make animated banner ads?</h3>
        <p>No. It exports still images only.</p>
        <h3>How do I save the ads for the next sale?</h3>
        <p>
          Choose <strong>File → Save Project As…</strong> in each tab to get a <code>.picstea</code>{" "}
          file with all its layers. The <Link href="/docs/file-formats">file formats guide</Link>{" "}
          lists what the other formats keep.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and start with the Medium rectangle.
        </p>
      </>
    ),
  },
  {
    slug: "which-blur-filter-to-use",
    title: "Which blur filter to use: Gaussian, Box or Lens?",
    description:
      "Picstea has nine blur filters. When to pick Gaussian, Box, Lens, Average, Motion or Surface Blur, what each slider does, and how to compare them on one photo.",
    published: "2026-12-30",
    draft: false,
    body: () => (
      <>
        <p>
          Use <strong>Gaussian Blur</strong> for anything that only has to be soft, such as a photo
          behind text. Choose <strong>Lens Blur</strong> if the blur should look like it came from a
          camera, <strong>Surface Blur</strong> to smooth an area without softening its edges, and{" "}
          <strong>Motion Blur</strong> for speed. <strong>Average</strong> turns a layer into one
          flat colour. <strong>Box Blur</strong> is a plainer relative of Gaussian, and you will
          rarely need it. In Picstea all of them are under <strong>Filter → Blur</strong>.
        </p>
        <p>
          The example is a photo of a café at night, about 3000 × 2000 px, with a string of small
          lamps across the window. It is going to be the background of a menu poster, so the lamps
          should glow and the text on top has to be readable. The photo stays on your device while
          you work, and nothing is uploaded.
        </p>

        <h2>How do I compare blurs on the same photo?</h2>
        <ol>
          <li>
            Open the photo in <EditorLink>the editor</EditorLink> and choose{" "}
            <strong>Layer → Smart Object → Convert to Smart Object</strong>.
          </li>
          <li>
            Pick a blur from <strong>Filter → Blur</strong>, set it and press <strong>OK</strong>.
            On a smart object it becomes a smart filter, which you can change later.
          </li>
          <li>
            Add a second blur the same way. Both appear under <strong>Smart filters</strong> in the
            Properties panel. Hide one to see the other, and delete the one you don&apos;t want.
          </li>
        </ol>
        <p>
          While both are visible they add up, so hide the first before you judge the second. A smart
          filter covers the whole object and ignores a selection. To blur only part of a photo, stay
          on a normal pixel layer, where every filter in this post is limited to the selection. The{" "}
          <Link href="/docs/smart-objects-and-smart-filters">smart filters guide</Link> has the
          details.
        </p>

        <h2>When is Gaussian Blur the right choice?</h2>
        <p>
          It suits most backgrounds. Each pixel is mixed with its neighbours, and the nearest ones
          count most, so shapes fade evenly in all directions. There is one slider,{" "}
          <strong>Radius</strong>, from 0.1 to 250 px with a default of 4.
        </p>
        <p>
          For the café, start at 20 px. At that size the chairs lose their outlines and the menu
          text is easier to pick out. The radius is counted in image pixels, so a photo half as wide
          needs half the radius to look the same.
        </p>
        <p>
          Very small values are coarse. Below about 0.6 px the filter changes nothing, and any value
          from 0.6 to 1 px gives the same result. If you want a slight softening and Gaussian at 1
          px is too much, use the plain <strong>Blur</strong> command described below.
        </p>

        <h2>What is the difference between Box Blur and Gaussian Blur?</h2>
        <p>
          <strong>Box Blur</strong> gives every pixel inside a square the same weight. Its{" "}
          <strong>Radius</strong> goes from 1 to 250 px in the dialog, and a radius of 5 averages an
          11 × 11 px square. At the same number it looks weaker than Gaussian. To get a similar
          softness, multiply the Gaussian radius by about 1.7: Box at 17 px is close to Gaussian at
          10 px.
        </p>
        <p>
          The square shows up around small bright spots. A lamp in the café turns into a faint
          square patch with Box Blur, while Gaussian makes a round glow that fades out. I would only
          use Box here if I wanted that blocky look. Picstea builds its Gaussian Blur from three box
          blurs in a row, and by the third pass the square is no longer visible.
        </p>

        <h2>How does Lens Blur make lights glow?</h2>
        <p>
          <strong>Lens Blur</strong> averages over a disc, so a small lamp spreads into a round spot
          with a clear edge, as it does in an out-of-focus photo. It has three sliders:
        </p>
        <ul>
          <li>
            <strong>Radius</strong> (1 to 100 px, default 10) is the radius of the disc. At 20 px, a
            single bright dot becomes a spot about 41 px across.
          </li>
          <li>
            <strong>Specular brightness</strong> (0 to 100%, default 0) boosts the brightest pixels
            before they are spread out. At 0, small lamps turn into dull grey discs, because their
            light is shared over a much larger area.
          </li>
          <li>
            <strong>Specular threshold</strong> (0 to 255, default 230) sets how bright a pixel has
            to be to get that boost.
          </li>
        </ul>
        <p>
          For the poster, try a radius of 20 px and a specular brightness of 50%. If the lamps stay
          dull, lower the threshold to 200 so that more of each lamp counts. If the tablecloths
          start to glow as well, raise it again. To keep a person sharp in front of the blur, follow
          the <Link href="/blur-background">blur background guide</Link>.
        </p>

        <h2>What is the Average filter for?</h2>
        <p>
          <strong>Average</strong> has no settings. It works out the mean colour of the layer and
          fills the layer with it, leaving transparent areas transparent. The colour comes from the
          photo itself, so it works well as a tint behind text:
        </p>
        <ol>
          <li>
            Select the photo as a normal pixel layer and press <strong>Cmd/Ctrl+J</strong> to
            duplicate it.
          </li>
          <li>
            Choose <strong>Filter → Blur → Average</strong>. The copy turns into one flat colour,
            which for a night photo will be a dark one.
          </li>
          <li>
            Lower the copy&apos;s <strong>Opacity</strong> in the Properties panel to about 60%. The
            café shows through with much less contrast, so white text is easier to read.
          </li>
        </ol>
        <p>
          If you have a selection, Average still measures the whole layer and then fills only the
          selected part. For the mean colour of one area, such as the window, select it and press
          Cmd/Ctrl+J first. With a selection that command is <strong>Layer via Copy</strong>, and
          Average on the new layer sees only the window.
        </p>

        <h2>What do Blur and Blur More do?</h2>
        <p>
          They are fixed, very light blurs without a dialog. <strong>Blur</strong> mixes each pixel
          with the ones touching it, and <strong>Blur More</strong> reaches one pixel further. They
          help with jagged edges on a cut-out or a scanned line drawing. Press{" "}
          <strong>Cmd/Ctrl+Alt+F</strong> (<strong>Filter → Last Filter</strong>) to repeat one on a
          pixel layer until it looks right. On the café photo you would hardly see either of them.
        </p>

        <h2>When should I use Surface, Motion or Radial Blur?</h2>
        <ul>
          <li>
            <strong>Surface Blur</strong> skips neighbours whose colour is too different, so a wall
            goes smooth and the window frame stays sharp. It is a good fit for grain, and the{" "}
            <Link href="/blog/reduce-noise-and-grain-in-a-night-photo">night photo post</Link>{" "}
            explains its two sliders.
          </li>
          <li>
            <strong>Motion Blur</strong> smears along a line. <strong>Distance</strong> is the full
            length of the streak, up to 200 px, and <strong>Angle</strong> is its direction. Select
            a passing cyclist and a distance of 40 px makes them look fast.
          </li>
          <li>
            <strong>Radial Blur</strong> spins or zooms around a centre point. The{" "}
            <Link href="/blog/make-a-zoom-burst-effect-with-radial-blur">zoom burst post</Link>{" "}
            shows it in use.
          </li>
        </ul>
        <p>
          All of these apply the same settings to the whole layer or selection. For a blur that
          grows from sharp to soft across the picture, use Tilt-Shift or Iris Blur from the{" "}
          <Link href="/blog/blur-gallery-tilt-shift-iris-path-spin-blur">Blur Gallery</Link>.
        </p>

        <h2>Questions people ask</h2>
        <h3>Does Picstea have Smart Blur and Shape Blur?</h3>
        <p>
          No. Photoshop has both. Surface Blur is the nearest thing to Smart Blur here, since it
          also keeps edges. For Shape Blur the only fixed shapes you get are the disc in Lens Blur
          and the square in Box Blur.
        </p>
        <h3>Can I blur a text layer?</h3>
        <p>
          Not directly, because filters work on pixel layers and smart objects. Convert the text to
          a smart object first. You can still change the words later with{" "}
          <strong>Layer → Smart Object → Edit Contents</strong>.
        </p>
        <h3>Why does the blur stop at a straight line?</h3>
        <p>
          On a pixel layer a filter can&apos;t paint outside the layer&apos;s own box. If you place
          a logo that was cropped tightly and blur it, the soft edge is cut off at that box. For a
          soft shadow, use the Drop Shadow layer style, which isn&apos;t limited this way.
        </p>
        <h3>Is blur safe for hiding a phone number?</h3>
        <p>
          No, cover it with a solid colour. The post on{" "}
          <Link href="/blog/pixelate-or-black-out-private-info-in-screenshots">
            hiding private info in screenshots
          </Link>{" "}
          explains why.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and try Gaussian and Lens Blur on a photo with a few
          lights in it.
        </p>
      </>
    ),
  },
  {
    slug: "make-a-pixel-art-favicon",
    title: "Make a pixel art favicon in your browser",
    description:
      "Draw a 64 × 64 pixel art favicon in Picstea with the Pencil, a small palette in Swatches and the Paint Bucket, then export a transparent PNG for your site.",
    published: "2026-12-31",
    draft: false,
    body: () => (
      <>
        <p>
          To make a pixel art favicon in Picstea, choose <strong>File → New…</strong>, pick{" "}
          <strong>Icon 64</strong> in the <strong>Icons</strong> category and set the background to{" "}
          <strong>Transparent</strong>. Add a layer, zoom in to 800%, draw the outline with the
          Pencil at 1 px and fill the shapes with the Paint Bucket. Then export a PNG with{" "}
          <strong>File → Export As…</strong> and link to it from your page&apos;s{" "}
          <code>&lt;head&gt;</code>.
        </p>
        <p>
          The example is a coffee cup for the website of a small roastery: a dark brown outline, a
          cream cup, brown coffee and two wisps of steam. The drawing stays on your device and
          nothing is uploaded, so you decide when the file goes to your web server.
        </p>

        <h2>What size should a favicon be?</h2>
        <p>
          Browser tabs show the icon very small, usually at 16 or 32 pixels, but search results want
          more. Google&apos;s guidelines ask for a square icon, accept anything from 8 × 8 px and
          recommend a file larger than 48 × 48 px. A 64 × 64 px drawing clears that, and it halves
          evenly to 32 and 16.
        </p>
        <p>
          Sixty-four pixels is still a small canvas. Use a thick outline, two pixels wide or more,
          and leave out anything that needs a single pixel to make sense. A one-pixel detail almost
          disappears once the browser shrinks the icon to a quarter of its width.
        </p>

        <h2>How do I set up the canvas?</h2>
        <ol>
          <li>
            Open <EditorLink>the editor</EditorLink> and choose <strong>File → New…</strong>. Click
            the <strong>Icons</strong> tab, which has square sizes from 16 to 4096 px, and pick{" "}
            <strong>Icon 64</strong>.
          </li>
          <li>
            Set <strong>Background</strong> to <strong>Transparent</strong> and click{" "}
            <strong>Create</strong>.
          </li>
          <li>
            A transparent document starts with no layers at all, so choose{" "}
            <strong>Layer → New → New Layer</strong>. Without this step the Pencil only answers
            &ldquo;Select a layer to paint on.&rdquo;
          </li>
          <li>
            Press <strong>Cmd/Ctrl</strong> and <strong>+</strong> until the status bar says 800%.{" "}
            <strong>Fit on Screen</strong> won&apos;t help here, because it never zooms past 100%.
          </li>
          <li>
            Choose <strong>View → Grid Size…</strong> and enter 8. The grid now splits the icon into
            eight columns and eight rows, which makes it easier to centre the cup.
          </li>
        </ol>
        <p>
          The smallest grid spacing is 2 px, so you can&apos;t draw a line around every single
          pixel. You don&apos;t need one to see them: from 200% up, Picstea shows pixels as hard
          squares. The grid is never part of the exported file.
        </p>

        <h2>How do I keep to a small palette?</h2>
        <p>
          Pixel art looks tidier with few colours, and four are enough for the cup. Click the
          foreground colour at the bottom of the toolbar, type <code>3b2418</code> into the hex
          field and click <strong>Add to Swatches</strong>. Do the same for <code>f4ede4</code>{" "}
          (cream), <code>7a4a2b</code> (coffee) and <code>b8c4c9</code> (steam), then click{" "}
          <strong>OK</strong>.
        </p>
        <p>
          The new colours sit at the end of the <strong>Swatches</strong> panel, after the 30
          default ones. If the panel is hidden, open it with <strong>Window → Swatches</strong>.
          Click a swatch to make it the foreground colour, or Alt-click for the background colour.
          To clear out a default you won&apos;t use, click it and press <strong>Delete</strong>.
          Swatches are saved in this browser, so the palette is still there when you draw the next
          icon. The{" "}
          <Link href="/docs/actions-batch-colours-and-history">guide to colours and history</Link>{" "}
          has more on the panel.
        </p>

        <h2>How do I draw and fill the cup?</h2>
        <p>
          Press <strong>N</strong> for the <strong>Pencil</strong>. It starts at 1 px and has no
          Hardness setting, because every pixel it touches gets the full colour. The Brush (B)
          softens its edges, so leave it alone here. At 2 px the Pencil paints a clean 2 × 2 block,
          a good width for the outline. Larger sizes are round.
        </p>
        <ol>
          <li>
            Pick the dark brown swatch, set <strong>Size</strong> to 2 and draw the outline of the
            cup and its handle. Close every gap.
          </li>
          <li>
            Press <strong>Shift+G</strong> to switch to the <strong>Paint Bucket</strong>, which
            shares a toolbar slot with the Gradient tool. Set <strong>Tolerance</strong> to 0, so it
            only spreads through pixels of exactly the same colour.
          </li>
          <li>
            Pick the cream swatch and click inside the cup. Outlines that touch only at their
            corners hold the paint in, so a diagonal stair of pixels works as a wall.
          </li>
          <li>
            Go back to the Pencil, draw the line where the coffee starts, and fill that part with
            the coffee colour.
          </li>
          <li>Add the steam above the cup with the pale grey swatch.</li>
        </ol>
        <p>
          If the bucket fills the whole canvas, the outline has a hole. Press{" "}
          <strong>Cmd/Ctrl+Z</strong>, close it and click again. To pick up a colour that is already
          in the drawing, <strong>Alt-click</strong> it with the Pencil. The{" "}
          <Link href="/blog/color-a-line-drawing-with-the-paint-bucket">Paint Bucket post</Link>{" "}
          explains the tool&apos;s other options.
        </p>

        <h2>How do I erase a single pixel?</h2>
        <p>
          The <strong>Eraser</strong> has a round, smoothed tip. Even at 1 px and 100% hardness it
          leaves a half-transparent pixel behind, and those show up as a dirty edge on a coloured
          tab. There are two cleaner ways:
        </p>
        <ul>
          <li>
            Press <strong>M</strong> for the Rectangular Marquee, drag over the pixels you want gone
            and press <strong>Delete</strong>. Rectangular selections always cover whole pixels.
            Check that you can see the selection first, because with nothing selected the same key
            deletes the layer. Press <strong>Cmd/Ctrl+D</strong> to deselect afterwards.
          </li>
          <li>
            To remove a whole patch of one colour, press <strong>Shift+E</strong> until you reach
            the <strong>Magic Eraser</strong> and click the patch. It has the same Tolerance setting
            as the bucket.
          </li>
        </ul>

        <h2>How do I check it at tab size?</h2>
        <p>
          Choose <strong>Image → Duplicate</strong>, then <strong>Image → Image Size…</strong> in
          the copy, and enter 16. Click <strong>100%</strong> at the top right to see it at its real
          size. Your browser does its own shrinking, so the result in a tab may differ a little, but
          this shows whether the cup still reads as a cup. If the steam has turned to fog, go back
          to the original and make it thicker.
        </p>

        <h2>How do I export it and add it to my site?</h2>
        <p>
          Choose <strong>File → Export As…</strong> (Cmd/Ctrl+Shift+E), keep <strong>PNG</strong>{" "}
          and click <strong>Export</strong>. The dialog shows 64 × 64 px, the size of the document.
          PNG is lossless and keeps the transparent background, while JPEG would turn it white and
          smudge the hard edges. Upload the file to your site and add this line to the{" "}
          <code>&lt;head&gt;</code> of your pages:
        </p>
        <p>
          <code>{'<link rel="icon" type="image/png" href="/favicon.png">'}</code>
        </p>
        <p>
          Save the drawing too, with <strong>File → Save Project As…</strong>, so you can change it
          later. Google says a new icon can take from several days to several weeks to be crawled,
          and it doesn&apos;t promise to show one.
        </p>

        <h2>Questions people ask</h2>
        <h3>Can Picstea save an .ico file?</h3>
        <p>
          No. It exports PNG, JPEG, WebP, SVG, PDF and PSD. Google lists PNG among the favicon
          formats it supports, so you only need an .ico if a tool or an old system asks for one.
        </p>
        <h3>Can I enlarge my pixel art without blurring it?</h3>
        <p>
          Not with Image Size. Picstea smooths layers when it scales them, so a 64 px icon taken to
          512 px gets soft edges. GIMP can do it: its Scale Image dialog has an interpolation
          setting called <strong>None</strong>, which copies pixels as they are. The{" "}
          <Link href="/gimp-alternative">GIMP alternative</Link> page compares the two editors.
        </p>
        <h3>How do I draw a large icon with chunky pixels, then?</h3>
        <p>
          Draw it large from the start. Create an <strong>Icon 512</strong> document, add a layer
          and set the grid to 32, which gives you 16 × 16 cells. With <strong>View → Snap</strong>{" "}
          on, the Rectangular Marquee catches on the grid lines, and <strong>Shift+F5</strong> fills
          the selected cells with the foreground colour. The{" "}
          <Link href="/docs/guides-grid-and-snapping">grid and snapping guide</Link> covers the
          settings.
        </p>
        <h3>Will iPhones use this icon?</h3>
        <p>
          Not for the home screen. According to MDN, iOS ignores <code>rel=&quot;icon&quot;</code>{" "}
          and uses <code>apple-touch-icon</code> instead, so make a separate, larger picture for
          that.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink>, pick Icon 64 and start with the outline.
        </p>
      </>
    ),
  },
  {
    slug: "photo-to-pencil-sketch-picstea-vs-gimp",
    title: "Photo to pencil sketch: Picstea vs GIMP",
    description:
      "Turn a photo into a pencil sketch with an inverted, blurred copy and Color Dodge, keep every setting editable, and see how GIMP does the same job.",
    published: "2027-01-01",
    draft: false,
    body: () => (
      <>
        <p>
          To turn a photo into a pencil sketch, duplicate it, invert the copy, set the copy&apos;s
          blend mode to <strong>Color Dodge</strong> and blur it with Gaussian Blur. The even areas
          turn white and the edges stay as grey pencil lines. In Picstea you can build this from a
          smart object and adjustment layers, so the blur and the darkness of the lines can be
          changed afterwards. GIMP can do the same with its Dodge mode, and it also has a one-step
          Photocopy filter that Picstea lacks.
        </p>
        <p>
          The example is a close-up of an owl, 512 × 512 px, with fine feathers, dark patches around
          the eyes and a white background. The photo stays on your device while you work in Picstea,
          and nothing is uploaded.
        </p>

        <h2>How do I set up the sketch layers in Picstea?</h2>
        <ol>
          <li>
            Open the photo in <EditorLink>the editor</EditorLink> with{" "}
            <strong>File → Open Image…</strong> and press Cmd/Ctrl+J to duplicate the layer.
          </li>
          <li>
            With the copy selected, choose{" "}
            <strong>Layer → Smart Object → Convert to Smart Object</strong>. A filter you add to a
            smart object can be reopened and changed later.
          </li>
          <li>
            In the Properties panel, set <strong>Blend</strong> to <strong>Color Dodge</strong>. The
            owl gets very bright and harsh, which is expected at this point.
          </li>
          <li>
            Choose <strong>Layer → New Adjustment Layer → Invert…</strong>, then{" "}
            <strong>Layer → Create Clipping Mask</strong> (Cmd/Ctrl+Alt+G). Invert is now indented
            in the Layers panel and changes only the copy. The canvas goes almost completely white.
          </li>
          <li>
            Choose <strong>Layer → New Adjustment Layer → Black &amp; White…</strong> while Invert
            is still selected. The new layer lands on top and removes the last specks of colour.
          </li>
        </ol>
        <p>
          The <Link href="/docs/layers-groups-and-masks">layers guide</Link> explains clipping masks
          in more detail.
        </p>

        <h2>Which Gaussian Blur radius makes the best lines?</h2>
        <p>
          Click the smart object in the Layers panel and choose{" "}
          <strong>Filter → Blur → Gaussian Blur…</strong>. The drawing appears in the preview while
          you move <strong>Radius (px)</strong>. On the owl, three values gave three different
          drawings:
        </p>
        <ul>
          <li>
            4 px draws thin, light lines. Every feather is outlined, and the dark patches around the
            eyes are almost gone.
          </li>
          <li>
            12 px adds soft shading to the lines. The dark patches come back and the head looks
            round again, so the rest of this post uses it.
          </li>
          <li>
            30 px leaves large dark areas. It looks closer to charcoal, or to a high-contrast black
            and white photo.
          </li>
        </ul>
        <p>
          The radius is measured in pixels, so a bigger photo needs a bigger number. On a picture
          4000 px wide, the 4 px look takes a radius of about 30, and the 12 px look about 95. The
          slider goes up to 250.
        </p>
        <p>
          To try another value later, select the smart object and click{" "}
          <strong>Gaussian Blur</strong> under <strong>Smart filters</strong> in the Properties
          panel. The <Link href="/docs/smart-objects-and-smart-filters">smart filters guide</Link>{" "}
          covers hiding and reordering them too.
        </p>

        <h2>Why does Color Dodge turn a photo into lines?</h2>
        <p>
          Color Dodge brightens the lower layer according to how light the upper one is. An exact
          negative of the photo brightens nearly every pixel all the way to white, which is why the
          canvas went blank in step 4. Blurring the negative makes it slightly wrong wherever the
          photo changes quickly. At the edge of a feather, the negative is too dark to cancel the
          dark side, and a grey line is left behind. Pure black in the photo stays black, because
          Color Dodge can&apos;t brighten it.
        </p>

        <h2>How do I make the pencil lines darker?</h2>
        <ol>
          <li>
            Click the <strong>Black &amp; White</strong> layer, so the next layer goes above it.
          </li>
          <li>
            Choose <strong>Layer → New Adjustment Layer → Levels…</strong>.
          </li>
          <li>
            Lower <strong>Gamma</strong> from 1 to about 0.5. The grey lines get darker and the
            white paper stays white.
          </li>
        </ol>
        <p>
          If the picture suddenly looks like a negative, check the order in the Layers panel. It
          happens when you add Levels while the smart object is selected: the new layer lands
          between the smart object and Invert, and Invert no longer changes only the copy. Drag
          Levels to the top to fix it.
        </p>

        <h2>Can I add paper colour or keep some of the original colour?</h2>
        <p>
          For cream paper, select the top layer and choose{" "}
          <strong>Layer → New → New Fill Layer</strong>. Set <strong>Blend</strong> to{" "}
          <strong>Multiply</strong> and pick a light cream under <strong>Color</strong> in the
          Properties panel, for example <code>#f3e9d2</code>. The white areas take the paper colour
          and the lines stay dark.
        </p>
        <p>
          For coloured pencil, click the eye icon next to <strong>Black &amp; White</strong> to hide
          it. The lines pick up colour from the photo: yellow in the owl&apos;s eyes and beak, with
          some blue and brown in the feathers. Colourful photos change more. The same steps on a
          parrot gave strong orange and green lines, and some coloured specks in the background.
        </p>
        <p>
          To keep the colour in the eyes only, show the layer again and click its mask thumbnail in
          the Layers panel. Paint over the eyes with the Brush (B) in black. White brings the grey
          back. The <Link href="/black-and-white-photo">black and white photo page</Link> has more
          on this.
        </p>

        <h2>How do I make a pencil sketch in GIMP?</h2>
        <p>GIMP is a free program you install. The same recipe uses these commands:</p>
        <ol>
          <li>
            Remove the colour with <strong>Colors → Desaturate → Desaturate…</strong> and duplicate
            the layer.
          </li>
          <li>
            Choose <strong>Colors → Invert</strong> on the copy and set its mode to{" "}
            <strong>Dodge</strong>.
          </li>
          <li>
            Run <strong>Filters → Blur → Gaussian Blur…</strong> on the copy and adjust{" "}
            <strong>Size X</strong> and <strong>Size Y</strong>.
          </li>
        </ol>
        <p>
          In current versions many GIMP filters are kept as layer effects. An icon next to the layer
          name opens the list, where you can edit, reorder or hide them, and they are saved in the
          XCF file.
        </p>
        <p>
          GIMP&apos;s shortcut is <strong>Filters → Artistic → Photocopy…</strong>. It darkens
          pixels by comparing them with the average around them, and has four main settings:{" "}
          <strong>Mask radius</strong>, <strong>Sharpness</strong>, <strong>Percent black</strong>{" "}
          and <strong>Percent white</strong>. In Picstea the nearest single command is{" "}
          <strong>Filter → Stylize → Find Edges</strong>, which has no settings and draws outlines
          without shading. The{" "}
          <Link href="/blog/filter-gallery-and-oil-paint-explained">Filter Gallery post</Link> shows
          what it does.
        </p>

        <h2>Which one should I use?</h2>
        <p>
          Use GIMP if it&apos;s already on your computer and you want a result from one dialog.
          Picstea saves you the installation, and the sketch stays in separate layers that you can
          switch on and off. The <Link href="/gimp-alternative">Picstea vs GIMP page</Link> compares
          the two on everything else.
        </p>

        <h2>Questions people ask</h2>
        <h3>Which photos work best?</h3>
        <p>
          Close-ups with clear texture and a plain background, such as hair, fur, feathers or
          buildings. Smooth, evenly lit areas turn into blank paper.
        </p>
        <h3>Why is my sketch full of specks?</h3>
        <p>
          The blur picks up noise and JPEG artefacts as if they were detail. Clean the photo before
          you duplicate it, as in the post on{" "}
          <Link href="/blog/reduce-noise-and-grain-in-a-night-photo">
            reducing noise in a night photo
          </Link>
          , or use a larger radius.
        </p>
        <h3>Can I run this on a whole folder of photos?</h3>
        <p>
          Not with this recipe. Picstea&apos;s actions don&apos;t record{" "}
          <strong>Create Clipping Mask</strong>, so <strong>Batch…</strong> can&apos;t repeat it.
        </p>
        <h3>How do I save the sketch?</h3>
        <p>
          Choose <strong>File → Export As…</strong> and pick <strong>PNG</strong> for an image to
          share or print. <strong>File → Save Project As…</strong> gives you a <code>.picstea</code>{" "}
          file that keeps the layers and the blur setting.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink> and try it on a close-up photo.
        </p>
      </>
    ),
  },
  {
    slug: "blend-modes-explained",
    title: "All 16 blend modes explained on one photo",
    description:
      "What each blend mode in Picstea does, tested with one orange layer over one photo: which darken, which lighten, which add contrast and which change colour.",
    published: "2027-01-02",
    draft: false,
    body: () => (
      <>
        <p>
          A blend mode decides how a layer&apos;s colours are combined with the picture below it.
          Multiply, Darken and Color Burn make the picture darker. Screen, Lighten and Color Dodge
          make it lighter. Overlay, Soft Light and Hard Light add contrast, Difference and Exclusion
          invert colours, and Hue, Saturation, Color and Luminosity swap one property of the colour
          and keep the rest. Picstea has 16 modes, counting Normal, and you can switch between them
          as often as you like because the pixels in the layer don&apos;t change.
        </p>
        <p>
          The results below come from putting the same orange layer over the same photo and trying
          every mode. The photo is a living room in the evening: a dark blue sofa, a pale wall that
          looks bluish in the dusk, and four lamps with bright yellow light around them.
        </p>

        <h2>How do I change a layer&apos;s blend mode?</h2>
        <ol>
          <li>
            Open a photo in <EditorLink>the editor</EditorLink> with{" "}
            <strong>File → Open Image…</strong>. It stays on your device, and nothing is uploaded.
          </li>
          <li>
            Choose <strong>Layer → New → New Fill Layer</strong>. The layer covers the whole canvas
            with your foreground colour.
          </li>
          <li>
            In the Properties panel, set <strong>Color</strong> to <code>#ff8a3c</code>.
          </li>
          <li>
            Open the <strong>Blend</strong> list just above it and pick a mode.
          </li>
        </ol>
        <p>
          The same list works for photos, text, shapes, smart objects, adjustment layers and groups.
          In the numbers below, 0 is black and 255 is white, and &quot;grey 180&quot; means a light
          grey with red, green and blue all at 180.
        </p>

        <h2>Which blend modes darken a photo?</h2>
        <ul>
          <li>
            <strong>Multiply</strong> works like a sheet of coloured glass. Grey 180 under the
            orange became 180, 97, 42. The wall turned brown, the lamplight turned orange, and black
            stayed black. Use it for shadows, and for scans of ink on white paper, because white in
            a Multiply layer disappears.
          </li>
          <li>
            <strong>Darken</strong> compares red, green and blue separately and keeps the lower
            value of each. That can produce colours that are in neither layer: the pale wall went
            olive green. The sofa was already darker than the orange in most places, so it hardly
            changed.
          </li>
          <li>
            <strong>Color Burn</strong> darkens and adds a lot of contrast. The wall dropped to deep
            red, and only the light around the lamps stayed bright. Pure white isn&apos;t affected.
          </li>
        </ul>

        <h2>Which blend modes lighten a photo?</h2>
        <ul>
          <li>
            <strong>Screen</strong> is the opposite of Multiply. Black in the layer disappears and
            white stays white. The orange lifted the dark sofa until the room looked foggy. It suits
            light on a black background, such as sparks, or the flakes in the{" "}
            <Link href="/blog/add-falling-snow-to-a-photo">falling snow post</Link>.
          </li>
          <li>
            <strong>Lighten</strong> keeps the higher value of each channel. The sofa became almost
            solid orange and the wall went pink.
          </li>
          <li>
            <strong>Color Dodge</strong> brightens hardest. Most of the wall burned out to pale
            yellow or white, while pure black stayed black. Try it with a dark colour first, since a
            dark layer brightens less.
          </li>
        </ul>

        <h2>Which blend modes add contrast?</h2>
        <ul>
          <li>
            <strong>Overlay</strong> darkens the dark parts of the photo and brightens the light
            ones, and the layer&apos;s colour tints both. The photo decides which is which. Black
            and white in the photo don&apos;t change.
          </li>
          <li>
            <strong>Soft Light</strong> does something similar more gently. The blue cast on the
            wall faded to a warm grey and the lamps kept their detail. Of the 16, it suited this
            photo best. Lowering <strong>Opacity</strong> to 50% left the sofa looking blue and the
            room a little warmer.
          </li>
          <li>
            <strong>Hard Light</strong> is Overlay with the roles swapped, so the layer decides what
            gets darker or lighter. Flat orange made the whole room orange and red, and even black
            turned red. It makes more sense with a textured layer, such as the grey relief in the{" "}
            <Link href="/blog/emboss-solarize-and-wind-filters-explained">Emboss post</Link>.
          </li>
        </ul>

        <h2>What are Difference and Exclusion for?</h2>
        <p>
          <strong>Difference</strong> subtracts the darker value from the lighter one in each
          channel. The room turned purple and blue, which is hard to find a use for, but the mode is
          good for checking alignment. Put two versions of a photo on top of each other, set the
          upper one to Difference, and everything that matches turns black.{" "}
          <strong>Exclusion</strong> gives a softer version with less contrast. A white layer
          inverts the photo in both modes.
        </p>

        <h2>What do Hue, Saturation, Color and Luminosity change?</h2>
        <ul>
          <li>
            <strong>Color</strong> takes hue and saturation from the layer and keeps the
            photo&apos;s light and dark. The room became an orange monochrome picture. This is the
            mode for tinting a photo or colouring a black-and-white one.
          </li>
          <li>
            <strong>Hue</strong> changes only the hue and keeps the photo&apos;s own saturation. The
            pale wall went almost grey, and the sofa turned dark brown. Areas with no colour stay
            grey.
          </li>
          <li>
            <strong>Saturation</strong> keeps the photo&apos;s hues and applies the layer&apos;s
            saturation. This orange is fully saturated, so the wall turned bright blue and purple. A
            grey layer does the reverse and removes all colour.
          </li>
          <li>
            <strong>Luminosity</strong> takes light and dark from the layer and colour from the
            photo. One flat colour has one brightness, so the room dissolved into pastel patches. It
            is more useful on an adjustment layer.
          </li>
        </ul>
        <p>
          To see that, add <strong>Layer → New Adjustment Layer → Levels…</strong> and lower{" "}
          <strong>Gamma</strong> to 0.5. In Normal mode the photo gets darker and its colours get
          stronger. Set <strong>Blend</strong> to <strong>Luminosity</strong> and it gets darker
          with less of a colour shift. One patch of lamplit wall went from 217, 195, 168 to 184,
          149, 111 in Normal and to 174, 152, 125 in Luminosity. The{" "}
          <Link href="/blog/levels-and-curves-explained">Levels and Curves post</Link> covers the
          sliders.
        </p>

        <h2>Why does my blend mode do nothing?</h2>
        <p>
          Some colours have no effect in some modes. These fill layers leave the photo as it was:
        </p>
        <ul>
          <li>White in Multiply, Darken or Color Burn.</li>
          <li>Black in Screen, Lighten, Color Dodge, Difference or Exclusion.</li>
          <li>
            Mid-grey, <code>#808080</code>, in Overlay, Soft Light or Hard Light.
          </li>
        </ul>
        <p>
          Choose another colour and the effect appears. The grey one is handy: a grey Overlay layer
          is invisible until you lighten or darken parts of it, which the{" "}
          <Link href="/blog/dodge-burn-and-sponge-tools-explained">Dodge and Burn post</Link> uses
          to retouch without changing the photo.
        </p>

        <h2>What does Pass Through mean on a group?</h2>
        <p>
          Groups have one extra entry at the top of the list, <strong>Pass Through</strong>, and new
          groups start with it. Layers inside the group then blend with everything below it. Change
          the group to <strong>Normal</strong> and they blend only with each other. With the orange
          Multiply layer alone in a group, that switch covered the whole photo in flat orange, as
          there was nothing inside the group to multiply with.
        </p>
        <p>
          The same happens if you lower the group&apos;s opacity, even to 99%, or give the group a
          mask or an effect, because Picstea then draws the group as one picture first. Change the
          opacity of the layers inside instead. The{" "}
          <Link href="/docs/layers-groups-and-masks">layers guide</Link> has more on groups.
        </p>

        <h2>Questions people ask</h2>
        <h3>Does Picstea have every Photoshop blend mode?</h3>
        <p>
          No. Photoshop also has Dissolve, Linear Burn, Vivid Light, Hard Mix, Subtract and Divide.
          If a PSD uses a mode Picstea doesn&apos;t have, the layer opens in Normal and a message
          tells you. The <Link href="/photoshop-alternative">Photoshop alternative page</Link> lists
          other differences.
        </p>
        <h3>Are blend modes kept when I export a PSD?</h3>
        <p>
          Yes. All 16 modes and Pass Through are saved as the matching Photoshop modes. A PNG or
          JPEG contains the finished picture without layers.
        </p>
        <h3>Can I set the blend mode of several layers at once?</h3>
        <p>
          Yes. Select them in the Layers panel and change <strong>Blend</strong>. If they have
          different modes, the list shows <strong>Mixed</strong> until you pick one, and the change
          is a single undo step.
        </p>
        <h3>Can I give a whole folder of photos the same tint?</h3>
        <p>
          Yes. Pick the tint as your foreground colour first, because a later change to the
          fill&apos;s colour isn&apos;t recorded. Then record an action while you add the fill
          layer, set its blend mode and lower its opacity, and run it with <strong>Batch…</strong>.
          The{" "}
          <Link href="/blog/record-actions-and-batch-process-images">actions and batch post</Link>{" "}
          shows how.
        </p>
        <p>
          <EditorLink>Open Picstea</EditorLink>, add a fill layer to a photo and start with Soft
          Light.
        </p>
      </>
    ),
  },
];

const showDrafts = process.env.NODE_ENV !== "production";

/** Posts visible on this build: published ones, plus drafts during development. */
export const visiblePosts = () =>
  POSTS.filter((p) => !p.draft || showDrafts).toSorted((a, b) =>
    b.published.localeCompare(a.published),
  );

export const publishedPosts = () => POSTS.filter((p) => !p.draft);

export const postBySlug = (slug: string) => visiblePosts().find((p) => p.slug === slug);
