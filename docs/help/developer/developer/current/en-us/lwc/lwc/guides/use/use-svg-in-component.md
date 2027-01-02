---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db1654677abc2fceda0ef41e632f7649508aff083ba0a1cdfdeb3ab0907aa7fe
title: Use SVG Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-svg-in-component.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-svg-in-component.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7007b23f94a9de1317e9e7e9006c73ab478080e1f3200b4db18ce6400b612d9b
products:
  - Salesforce Platform
---
# Use SVG Resources

You can add an SVG resource to your component in two ways. Add it directly to your component's HTML template. Upload the SVG resource as a static resource and import it in your component's JavaScript file.

SVG (Scalable Vector Graphics) is an XML-based image format that lets you define lines, curves, shapes, and text. Here's an example of a file that contains a red rectangle, green circle, and white text that says “SVG”.

```xml
<svg version="1.1" baseProfile="full" width="300" height="200" xmlns="http://www.w3.org/2000/svg">
    <rect width="100%" height="100%" fill="red"></rect>
    <circle cx="150" cy="100" r="80" fill="green"></circle>
    <text x="150" y="125" font-size="60" text-anchor="middle" fill="white">SVG</text>
</svg>
```

As you can see, each shape has a tag that describes what it is (for example, `rect` is a rectangle), its dimensions, and color.

## Add an SVG Resource Directly to an HTML Template

To include an SVG resource in your HTML template, enclose it in `<template>` tags like any other element.

```xml
<template>
    <svg version="1.1" baseProfile="full" width="300" height="200" xmlns="http://www.w3.org/2000/svg">
        <rect width="100%" height="100%" fill="red"></rect>
        <circle cx="150" cy="100" r="80" fill="green"></circle>
        <text x="150" y="125" font-size="60" text-anchor="middle" fill="white">SVG</text>
    </svg>
</template>

```

## Import an SVG Resource as a Static Resource

1.  In the SVG file, add an `id` attribute to the `<svg>` tag.

    ```xml
    <svg version="1.1" baseProfile="full" width="300" height="200" xmlns="http://www.w3.org/2000/svg" id="logo">
        <rect width="100%" height="100%" fill="red"></rect>
        <circle cx="150" cy="100" r="80" fill="green"></circle>
        <text x="150" y="125" font-size="60" text-anchor="middle" fill="white">SVG</text>
    </svg>

    ```

2.  Upload the SVG resource to your org as a [static resource](https://developer.salesforce.com/docs/platform/lwc/create/create-resources.md).
3.  In your component's JavaScript file, import the static resource. Define a field that concatenates the reference to the static resource with its `id`.

    ```javascript
    // myComponent.js
    import { LightningElement } from "lwc";
    import SVG_LOGO from "@salesforce/resourceUrl/logo";

    export default class myComponent extends LightningElement {
      svgURL = `${SVG_LOGO}#logo`;
    }
    ```

4.  Reference the field in your HTML template with the SVG `<use>` element.

    
    ```html
    <!-- myComponent.html -->
    <template>
      <svg xmlns="http://www.w3.org/2000/svg" width="300" height="200">
        ;
        <use href={svgURL}></use>
      </svg>
    </template>
    ```

## Supported SVG Tags

Lightning web components support a restricted list of SVG tags.

- `<svg>`
- `<a>`
- `<altglyph>`
- `<altglyphdef>`
- `<altglyphitem>`
- `<animatecolor>`
- `<animatemotion>`
- `<animatetransform>`
- `<audio>`
- `<canvas>`
- `<circle>`
- `<defs>`
- `<desc>`
- `<ellipse>`
- `<filter>`
- `<font>`
- `<g>`
- `<glyph>`
- `<glyphref>`
- `<hkern>`
- `<image>`
- `<line>`
- `<lineargradient>`
- `<marker>`
- `<mask>`
- `<mpath>`
- `<path>`
- `<pattern>`
- `<polygon>`
- `<polyline>`
- `<radialgradient>`
- `<rect>`
- `<stop>`
- `<switch>`
- `<symbol>`
- `<text>`
- `<title>`
- `<tref>`
- `<tspan>`
- `<video>`
- `<view>`
- `<vkern>`
- `<use>`

**See Also**

- [Component SVG Icon](https://developer.salesforce.com/docs/platform/lwc/create/create-components-svg-icon.md)
- [_Salesforce Help_: Defining Static Resources](https://help.salesforce.com/articleView?id=pages_static_resources_create.htm)
