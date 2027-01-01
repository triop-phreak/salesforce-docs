---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 478fc0ff8308b6c51681ba8019bf91708b385035ec26cdf416361a32aa66241a
title: Link
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/reference/components/link.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/link.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df9422b198f6ac01250e59c634b76c49077b2351a856f1eb743a1049c992dec8
products:
  - Salesforce Platform
---
# Link

**`tile/link`**

Shows a text-based hyperlink with a destination URL. Configure the visual style as needed.

## Properties

| Name      | Required | Lightning Type        | Default   | Description                                                                                                                                                          |
| --------- | -------- | --------------------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| href      | Yes      | `lightning__urlType`  |           | The required absolute URL string, including the scheme, for the link destination. Relative URLs are not supported.                                                   |
| text      | No       | `lightning__textType` |           | Plain text for the link. When omitted, the URL is used as the text.                                                                                                  |
| underline | No       | `lightning__textType` | `hover`   | The underline style for the link. Valid values include `always` for persistent underline, `hover` (default) for on-hover only, or `none` for no underline.           |
| variant   | No       | `lightning__textType` | `primary` | Changes the appearance of the link. Valid values include `default` for standard text, `muted` for de-emphasized text, or `primary` for brand-colored text (default). |

## Usage

Use a link to send a user to a URL destination, whether an external site or an in-app route. The link renders inline clickable text styled as a hyperlink.

**note:** For an action that runs logic rather than navigating to a URL, use `tile/button` instead.

To provide a label, use the `text` attribute. For example, provide a concise action phrase such as "View pricing details", instead of a generic phrase such as "Click here".

```json
{
  "definition": "tile/link",
  "attributes": {
    "text": "View pricing details",
    "href": "https://example.com/pricing"
  }
}
```

To change the emphasis of the link, use the `variant` and `underline` attributes. For example, de-emphasize the link with the `muted` variant.

```json
{
  "definition": "tile/link",
  "attributes": {
    "text": "Terms of Service",
    "href": "https://example.com/terms",
    "variant": "muted",
    "underline": "none"
  }
}
```

## Variants

Use these `variant` values to control the link's color and emphasis.

- `primary` (default): The brand accent color, for calls to action and prominent navigation.
- `default`: Inherits the surrounding text color, so the link blends into body copy and reads as running text.
- `muted`: A subdued, secondary color for supplementary or footer links that shouldn't compete with primary content.

## Underline

Use these `underline` values to control when the link's underline appears.

- `always`: Persistent underline, the traditional web-link style. Use `always` when a link sits in dense text and must be identifiable without relying on color.
- `hover` (default): Underline appears only on hover, for a cleaner default appearance.
- `none`: No underline. The link is distinguished by color alone. Use for navigation menus or styled link lists where the link role is already obvious.

## Open Links in a New Tab

Links always open in a new browser tab. To warn users of this context change (WCAG 3.2.2), `tile/link` automatically appends a visible "opens in new tab" icon for sighted users and an "(opens in new tab)" cue on the accessible name for screen-reader users. You don't need to add either cue yourself. In particular, don't place your own `open-in-new` icon next to a link.

## Design Guidelines

Consider these guidelines when working with links.

- Use the `muted` variant on supplementary or footer links so they don't compete with primary content.
- Set `underline` to `always` when a link sits inside dense body text and must be identifiable without relying on color.
- Don't add an "opens in new tab" icon or phrase next to a link — the tile provides both cues automatically.

## Branding and Theming

Customize the brand for a widget in the My Brands panel in the [HXL Widget Builder](https://developer.salesforce.com/docs/platform/hxl/guides/hxl-builder.md). The widget brand cascades to all components in the widget.

Branding changes apply to every component in the widget; you can’t theme individual components independently. Set colors separately for light and dark modes.

Use component variant mappings to identify the brand settings for each component.

### Variant `default`

- Channel link color (cannot be themed by design)

### Variant `primary`

- Colors > Primary > Text - link color

### Variant `muted`

The muted variant uses the secondary color settings from the widget brand.

- Colors > Secondary > Text - link color

### Shared Link Styles

These settings apply to all link variants.

- Typography > Font > Sans - link font
- Colors > Primary > Focus - focus ring

## Limitations

Note any limitations that apply to this component.

### Agentforce

No known limitations for `tile/link` in Agentforce.

### ChatGPT

No known limitations for `tile/link` in ChatGPT.

### Claude

No known limitations for `tile/link` in Claude.

### MS Teams

- `underline: "hover"` isn't supported. `tile/link` doesn't have a hover or interaction state in MS Teams. Degrades to `"always"` (underline is always visible). `underline: "none"` and `underline: "always"` work as expected.
- `variant` is partially supported: `"primary"` maps to Accent color, which is blue. If no variant is declared, it defaults to the blue Accent color. `"muted"` degrades to host text color (black). `"default"` also uses host text color (black).
- Only absolute URLs are supported. Relative paths won't open.

### Slackbot

No known limitations for `tile/link` in Slackbot.

## See Also

- [HXL Lightning Types Reference](https://developer.salesforce.com/docs/platform/hxl/references/hxl-lightning-types.md)
- [Widget Themes and Brands](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-themes-brands)
- [_HXL Playground_: Link](https://www.headlessexperiencelayer.com/#components/link)
