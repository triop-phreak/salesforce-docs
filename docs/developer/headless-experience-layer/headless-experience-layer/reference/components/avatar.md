---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4260711a91835a75c8167d278bb1137a37f546f488c38183ad8de19c3390286e
title: Avatar
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/reference/components/avatar.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/avatar.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d248eec52c5993b004d10524881cef2ce45351da63dcb9b112fa3a5fb63364f8
products:
  - Salesforce Platform
---
# Avatar

**`tile/avatar`**

Identifies a user, entity, or object visually. An avatar contains the image URL, text initials, icon name, alternative text, shape, and size. To use external images, configure their domains as Trusted URLs in your Salesforce org.

## Properties

| Name     | Required | Lightning Type        | Default  | Description                                                                                                                                                              |
| -------- | -------- | --------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| alt      | No       | `lightning__textType` |          | Alternative text that identifies the entity. Maximum 125 characters, HTML-encoded.                                                                                       |
| iconName | No       | `lightning__iconName` |          | A semantic icon identifier representing the entity, appearing when image URL and initials are absent. For example: `user`, `users`, `building`.                          |
| initials | No       | `lightning__textType` |          | An abbreviation string up to 2 characters. Use Unicode characters up to a maximum of 3 characters. For example: `JD` for `John Doe`, `AM` for `Amazon`, `+5` for groups. |
| shape    | No       | `lightning__textType` | `circle` | The shape that indicates the entity category. Valid values include `circle` for people, `square` for objects or organizations, or `rounded` for hybrid entities.         |
| size     | No       | `lightning__textType` | `md`     | The size of the avatar. Valid values include `xs` for extra small, `sm` for small, `md` for medium (default), `lg` for large, or `xl` for extra large.                   |
| src      | No       | `lightning__urlType`  |          | The absolute image URL, including the scheme, URL-encoded, referencing a JPEG, PNG, WebP, SVG, or GIF file. Relative URLs are not supported.                             |

## Usage

Use an avatar to display a visual identifier for a person, organization, or entity. On Agentforce, Claude, and ChatGPT, the avatar uses the first available option in this order: `src`, `initials`, `iconName`, and then a default user icon. If the image at `src` can't be loaded, the avatar moves to the next available option. Teams doesn't use this runtime fallback pattern, so its `src` must point to an image that Teams can load.

Use `shape` to signal entity category: `"circle"` (default) for people, `"square"` for organizations or objects, `"rounded"` for hybrid entities such as AI assistants or teams.

```json
{
  "definition": "tile/avatar",
  "attributes": {
    "src": "https://www.example.com/photo.jpg",
    "alt": "Sarah Johnson"
  }
}
```

When no image is available, use `initials` to provide a visible fallback.

```json
{
  "definition": "tile/avatar",
  "attributes": {
    "initials": "SJ",
    "alt": "Sarah Johnson"
  }
}
```

To build a user identity header that places an avatar next to a name, combine `tile/avatar` with `tile/text` inside a `tile/row`.

```json
{
  "definition": "tile/row",
  "attributes": { "align": "center", "gap": "sm" },
  "children": [
    {
      "definition": "tile/avatar",
      "attributes": {
        "initials": "SJ",
        "alt": "Sarah Johnson"
      }
    },
    {
      "definition": "tile/text",
      "attributes": { "text": "Sarah Johnson" }
    }
  ]
}
```

**note:** `tile/avatar` has the same image source and format restrictions as `tile/image`.
Additionally, the `src` attribute must reference a resource that's accessible without authentication. To enable access to the resource, add the domain as a trusted URL. For more information, see [Use Static Resources in Widgets](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-composition.html#use-static-resources-in-widgets).

## Size

Use these `size` values to control the avatar's dimensions.

- `xs`: Extra small avatars for dense lists or inline mentions alongside text.
- `sm`: Small avatars for compact rows and secondary contexts.
- `md` (default): Medium avatars for most standalone and labeled uses.
- `lg`: Large avatars for profile headers and prominent identity displays.
- `xl`: Extra large avatars for a hero or focal identity such as a profile page.

## Design Guidelines

Consider these guidelines when working with avatars.

- Omit `shape` for people to use the default circle. Set `shape: "square"` for organizations or objects, and `shape: "rounded"` for AI assistants or teams.
- Provide a meaningful `alt` value such as a user's first and last name. Use an empty string only for decorative avatars.
- On Agentforce, Claude, and ChatGPT, provide `initials` alongside `src` when you want a text fallback for an image that fails to load.
- Use `iconName: "users"` for groups and `iconName: "building"` for organizations when neither an image nor initials are available.

## Branding and Theming

Customize the brand for a widget in the My Brands panel in the [HXL Widget Builder](https://developer.salesforce.com/docs/platform/hxl/guides/hxl-builder.md). The widget brand cascades to all components in the widget.

Branding changes apply to every component in the widget; you can’t theme individual components independently. Set colors separately for light and dark modes.

Use component variant mappings to identify the brand settings for each component.

### Shape `circle`

- Borders & Spacing > Avatar - background radius

### Shape `square`

- Borders & Spacing > Badge - background radius

### Shape `rounded`

- Borders & Spacing > Button - background radius

### Shared Avatar Styles

These settings apply to all avatar variants.

- Colors > Primary > Background - background color

## Limitations

Note any limitations that apply to this component.

### Agentforce

`size: xl` falls back to `large`.

### ChatGPT

No known limitations for `tile/avatar` in ChatGPT.

### Claude

No known limitations for `tile/avatar` in Claude.

### MS Teams

- If an image at `src` doesn't load, a broken image icon is shown with the `alt` description. Provide a reachable, public HTTPS image URL for Teams.
- `iconName` is limited to the mapped Fluent icon subset. Unmapped names fall back to a the `Person` icon. Browse [all available icons](https://www.headlessexperiencelayer.com/#components/icon/all-icons).
- `size: xl` renders at the largest available step, and smaller sizes are approximate.
- `shape` applies only to image avatars (with a `src`): `rounded` uses the `RoundedCorners` style in MS Teams, `square` uses the default (square) style, and `circle` uses the `Person` style. On initials-only or icon-only avatars, `shape` has no effect.
- `alt` is ignored for avatars without a `src`. On an initials avatar, screen readers announce the visible initials instead. On an icon-only avatar (no `src` or `initials`), the icon has no accessible name.

### Slackbot

No known limitations for `tile/avatar` in Slackbot.

## See Also

- [HXL Lightning Types Reference](https://developer.salesforce.com/docs/platform/hxl/references/hxl-lightning-types.md)
- [Widget Themes and Brands](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widget-themes-brands)
- [_HXL Playground_: Avatar](https://www.headlessexperiencelayer.com/#components/avatar)
