---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d63c16eae3e44268efcbbecec9d3353404c797788d8e10cbb7f5e319c5ea79d1
title: Color --dxp Styling Hooks
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/brand/brand-hooks-color.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-hooks-color.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bff7fcb40d482e5a1c991e9b0b54bc4db7df4ef295534842bb69d4c6688f5d33
products:
  - Experiences
---

# Color `--dxp` Styling Hooks

In Experience Builder, the Colors tab is divided into families of colors that each have a specific use case along with a scale of possible values. With these properties, you can adjust the color values for the entire page or for any section within the page. When one of these color values is defined, other colors are subsequently derived and mapped to the individual base components.

For example, if you change the brand color from the default blue, the system updates the associated brand colors in all base components.

![The Colors tab](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_branding_color.png)

Experience Builder has a default derivation of these values that’s increasingly contrasted against the root.

- If the root background color is dark, derivation becomes increasingly lighter to contrast against the background.
- If the root background color is light, derivation becomes increasingly darker to contrast against the background.

These derivation colors are often used for interaction states. For example, the color of a button can change from `--dxp-g-brand` to `--dxp-g-brand-1` on hover.

Additionally, many colors come in pairs, with a background color and an associated foreground color. Ensure that each color pairing maintains an acceptable contrast ratio for accessibility purposes.

## Usage Considerations

- Use the correct family of hooks for your use case. For example, if the main color of your brand is red, don’t use `--dxp-g-destructive` because it also happens to be red. Use `--dxp-g-destructive` only for error and invalid states. Instead, to define your brand color, use `--dxp-g-brand`.
- You can’t configure `--dxp-g-neutral`, `--dxp-g-warning`, `--dxp-g-info`, `--dxp-g-success`, or `--dxp-g-destructive` declaratively in the Theme panel. To modify these styling hooks, you must manually update them in the head markup.
- Because alpha values affect transparency, modifying the value can have an unintended impact on page elements. If you’re overriding a color, we recommend keeping the alpha transparency at the same level as that color.
- Changes to ExperienceBundle or DigitalExperienceBundle don’t trigger automatic color derivations.

## Root

The background color of the page or a section within the page. Root-1 is often used for components that retain the root background color, but have an interaction state—for example, the background hover state of neutral buttons.

|                                                                                                                                         |                                                                            |
| --------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| <ul><li>`--dxp-g-root` (1)</li><li>`--dxp-g-root-contrast` (2)</li><li>`--dxp-g-root-1` (3)</li><li>`--dxp-g-root-contrast-1`</li></ul> | ![Root --dxp hooks](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_color_root.png) |

**tip:** If you redefine `--dxp-g-root` on a section within a page, reevaluate all other `--dxp` styling hooks to make sure that they’re accessible against the new root. If they’re not, redefine the hooks.

## Brand

The primary brand color of your site. For Salesforce, the color is blue. Commonly used on buttons, links, focus states, and so on.

|                                                                                                                                                 |                                                                              |
| ----------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| <ul><li>`--dxp-g-brand` (1)</li><li>`--dxp-g-brand-contrast` (2)</li><li>`--dxp-g-brand-1` (3)</li><li>`--dxp-g-brand-contrast-1` (4)</li></ul> | ![Brand --dxp hooks](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_color_brand.png) |

## Success

Communicates success. Commonly used on badges, alerts, toasts, and success variant buttons.

|                                                                                                                                                         |                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| <ul><li>`--dxp-g-success` (1)</li><li>`--dxp-g-success-contrast` (2)</li><li>`--dxp-g-success-1` (3)</li><li>`--dxp-g-success-contrast-1` (4)</li></ul> | ![Success --dxp hooks](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_color_success.png) |

## Destructive

Communicates an error or an invalid state. Used on alerts, badges, toasts, form fields in an error state, and destructive variant buttons.

|                                                                                                                                                                         |                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| <ul><li>`--dxp-g-destructive` (1)</li><li>`--dxp-g-destructive-contrast` (2)</li><li>`--dxp-g-destructive-1` (3)</li><li>`--dxp-g-destructive-contrast-1` (4)</li></ul> | ![Destructive --dxp hooks](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_color_dest.png) |

## Warning

Communicates a warning to the user. Used on badges, alerts, and toasts.

|                                                                                |                                                                               |
| ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------- |
| <ul><li>`--dxp-g-warning` (1)</li><li>`--dxp-g-warning-contrast` (2)</li></ul> | ![Warning --dxp hooks](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_color_warn.png) |

## Info

Communicates non-urgent information. Used on tooltips and popovers.

|                                                                                                                                     |                                                                               |
| ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| <ul><li>`--dxp-g-info` (1)</li><li>`--dxp-g-info-contrast` (2)</li><li>`--dxp-g-info-1`</li><li>`--dxp-g-info-contrast-1`</li></ul> | ![Neutral --dxp hooks](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_color_info.png) |

## Neutral

Used to break the flow between elements with borders and shadows. Neutral colors are also used for non-urgent informational elements, such as toasts and badges, and elements that don’t have interaction, such as icons and disabled inputs.

|                                                                                                                                                                                                                                                                                   |                                                                                  |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| <ul><li>`--dxp-g-neutral` (1)</li><li>`--dxp-g-neutral-contrast`</li><li>`--dxp-g-neutral-1` (3)</li><li>`--dxp-g-neutral-contrast-1`</li><li>`--dxp-g-neutral-2`</li><li>`--dxp-g-neutral-contrast-2`</li><li>`--dxp-g-neutral-3`</li><li>`--dxp-g-neutral-contrast-3`</li></ul> | ![Neutral --dxp hooks](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_color_neutral.png) |

**See Also**

- [How `--dxp` Styling Hooks Map to Theme Panel Properties](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-hooks-map.md)

- [Create a Color Palette for Page Sections and Columns](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-section.md)
