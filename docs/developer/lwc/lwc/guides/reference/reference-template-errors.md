---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7cb5cc7c9a96331895d59fa4f020aeff26cc3d6bc2bf4546b37f99fedb9034d3
title: HTML Template Errors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/reference-template-errors.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-template-errors.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 91419b7f9c6d9c27149808412cadcf6f57f1e5ca125e6ab7ed1444eea2aee9d7
products:
  - Salesforce Platform
---
# HTML Template Errors

LWC enforces valid syntax in your custom components and throws an error for [a number of invalid syntaxes](https://html.spec.whatwg.org/multipage/parsing.html#parse-errors). The framework implements the syntax restrictions from [parse5](https://github.com/inikulin/parse5).

In LWC API version 58.0 and earlier, the following invalid syntax are returned as warnings. In VS Code, warnings appear as a popover in the editor. The offending tags are underlined with a squiggly line. When you push or deploy your code to your org, the web console displays the invalid HTML syntax warnings.

HTML validation is stricter in LWC API version 59.0 and later, returning an error where a warning was previously returned. For errors, the component code displays with red squiggly lines with a popover that explains the problem. The component can be saved locally but it can't be pushed or deployed to your org.

Starting in LWC API version 59.0 and later, the following invalid syntaxes throw an error.

## Errors for HTML Elements

You can encounter these errors when working with HTML elements.

### `closing-of-element-with-open-child-elements`

The closing tag for a child element is missing.


```html
<template>
  <child>
  <!-- Close this child tag first -->
</template>
```

### `end-tag-without-matching-open-element`

The open tag for an element's close tag is missing.

```html
<template>
    <h1>hello</h1>
</template>
</template> <!-- Remove this end tag -->
```

### `eof-in-element-that-can-contain-only-text`

Unexpected end of file in an element that can contain only text.


```html
<template>
  <p>Hello
  <!-- Close the tags accordingly -->
```

## Errors for the `<!DOCTYPE>` Element

These errors are associated with the [`<!DOCTYPE>` element](https://developer.mozilla.org/en-US/docs/Glossary/Doctype). LWC ignores the `<!DOCTYPE>` element in custom components, but you might encounter this tag when working with third-party web components or libraries.

**note:** Although LWC ignores the `<!DOCTYPE>` tag in your template, the framework includes these syntax restrictions from its [parse5](https://github.com/inikulin/parse5) implementation.

### `misplaced-doctype`

Unexpected `<!DOCTYPE>` element after the `<head>` element or another invalid location.

```html
<!DOCTYPE html>
<title>misplaced-doctype</title>
<!DOCTYPE html>
<!-- Remove the unexpected tag -->
```

### `missing-doctype`

Missing a `<!DOCTYPE>` element before other content in an HTML document.

```html
<!-- Add the DOCTYPE element before other content -->
<html>
  <body>
    ...
  </body>
</html>
```

### `non-conforming-doctype`

Only `<!doctype html>`, `<!DOCTYPE html>`, or another valid `<!DOCTYPE>` element is supported.


```html
<!DOCTYPE>
<title>Fix the doctype tag</title>
```

## Errors for the `<head>` Element

These errors are associated with the [`<head>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/head). LWC ignores the `<head>` element in custom components, but you can encounter this tag when working with [Experience Builder sites](https://help.salesforce.com/s/articleView?id=experience.community_builder_page_head.htm&type=5), and third-party web components or libraries.

**note:** Although LWC ignores tags like `<html>`, `<head>`, and `<body>`, the framework includes these syntax restrictions from its [parse5](https://github.com/inikulin/parse5) implementation.

### `abandoned-head-element-child`

Unexpected element after the `<head>` element. Place the `<head>` element between the `<html>` element and the `<body>` element and make sure they have matching closing tags.

### `disallowed-content-in-noscript-in-head`

Unexpected content in a `<noscript>` element in `<head>`. When used within the `<head>` element, the `<noscript>` element can only contain zero or more `<link>`, `<style>`, or `<meta>` elements.

### `misplaced-start-tag-for-head-element`

Unexpected location of the open tag for the `<head>` element instead of directly after the `<!DOCTYPE>` element.

### `nested-noscript-in-head`

Unexpected `<noscript>` element within another `<noscript>` element.

```html
<noscript>
  <!-- link, style, and meta elements optional -->
  <noscript><!-- Remove this nested tag --></noscript>
</noscript>
```

### `open-elements-left-after-eof`

Unexpected end of file where a closing tag is expected.


```html
<!DOCTYPE html>
<title>Add the missing closing tag</title>
<noscript>
```

## Fix HTML Syntax Errors With lwc-codemod

To clean up common HTML syntax errors in your code, use the [lwc-codemod tool](https://github.com/salesforce/lwc-codemod).

The tool removes:

- Excessive `if:true` and `if:false` attributes on the same element
- Invalid attributes from both `<template>` tags

The tool also fixes errors generated during LWC HTML parsing. For example:

- An unexpected end of file
- Mismatched tags

For more information, see the [lwc-codemod documentation](https://github.com/salesforce/lwc-codemod).

**See Also**

- [Set Up an Editor, Linter, and Org](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-editor-linter-org.md)
- [parse5 Error Codes](https://parse5.js.org/enums/parse5.ErrorCodes.html)
