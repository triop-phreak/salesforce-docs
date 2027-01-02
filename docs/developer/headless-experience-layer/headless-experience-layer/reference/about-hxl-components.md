---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be8bef06e56cabaa150bbfd3f15257bdae18ac5fdfa29bbd1cf3c44bdd56fc22
title: HXL Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/reference/about-hxl-components.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/about-hxl-components.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b744c15088662aa563f7ad51348e586c9c6ee21cb8bd6f6da2d7e96a94eae174
products:
  - Salesforce Platform
---
# HXL Components

Headless Experience Layer (HXL) components are the building blocks that you compose into experiences. Each component defines a single piece of content or layout structure that you can combine. HXL renders each component natively on each supported channel.

The HXL component reference lists UI components you can use to build widgets. Use the reference to find the right component for your content, layout, or interaction. Review a component's page for its properties, known limitations, and usage examples.

To view an interactive catalog of the components and see how they render across channels, see the [HXL Playground](https://developer.salesforce.com/docs/platform/hxl/references/guides/playground-components.md).

**note:** HXL components aren't currently supported for Gemini and Block Kit. HXL components that are in beta aren't currently available for use in [Widget Builder](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder).

## Typography Components

- [**Code**](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/components/code.md) (`tile/code`)

  Shows preformatted source code content with an optional language label.

- [**Link**](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/components/link.md) (`tile/link`)

  Shows a text-based hyperlink with a destination URL. Configure the visual style as needed.

- [**Markdown**](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/components/markdown.md) (`tile/markdown`)

  Shows Markdown-formatted text content. Use headings, lists, links, images, code blocks, tables, and standard inline formatting.

- [**Rich Text**](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/components/richText.md) (`tile/richText`) (Beta)

  Shows richly formatted text content with support for bold, italic, underline, strikethrough, links, and other text styling.

- [**Text**](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/components/text.md) (`tile/text`)

  Shows text content with optional typography styling. Configure the appearance by using variant, weight, color, italic, and strikethrough settings.

## Layout Components

- [**Accordion**](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/components/accordion.md) (`tile/accordion`)

  Organizes content into vertically stacked, expandable sections. Each section has a header and nested content.

- [**Accordion Item**](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/components/accordionItem.md) (`tile/accordionItem`)

  Creates an individual expandable section within an accordion. Each section includes a clickable header with a title and optional icon.

- [**Column**](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/components/column.md) (`tile/column`)

  Shows children components in a vertical container with a configurable gap, cross-axis alignment, and width.

- [**Container**](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/components/container.md) (`tile/container`)

  Creates a container with a rounded border that accepts any children.

- [**Row**](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/components/row.md) (`tile/row`)

  Shows children components in a horizontal container with a configurable gap, alignment, justification, and wrapping.

- [**Separator**](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/components/separator.md) (`tile/separator`)

  Adds a visual boundary between content sections by using a horizontal or vertical line.

- [**Spacer**](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/components/spacer.md) (`tile/spacer`)

  Adds an empty layout element that creates explicit space or flexible fill between sibling components.

- [**Tab**](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/components/tab.md) (`tile/tab`) (Beta)

  Represents a single tab within a tab set. Contains a tab label and associated content panel.

- [**Tab Set**](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/components/tabSet.md) (`tile/tabSet`) (Beta)

  Organizes content into multiple tabs with clickable labels. Each tab displays its content when selected.

## Input Components

- [**Button**](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/components/button.md) (`tile/button`)

  Shows a clickable element that triggers an action. A button includes semantic and visual variants, optional icon decoration, and the loading state.

- [**Button Menu**](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/components/buttonMenu.md) (`tile/buttonMenu`) (Beta)

  Displays a button that opens a dropdown menu with a list of actions or options.

- [**Menu Item**](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/components/menuItem.md) (`tile/menuItem`) (Beta)

  Represents a single option or action within a menu. Use as a child component in button menus or other menu containers.

## Feedback Components

- [**Badge**](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/components/badge.md) (`tile/badge`)

  Presents a small inline indicator for categorization or status.

- [**Callout**](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/components/callout.md) (`tile/callout`)

  Highlights a content block for emphasis. The callout wraps child content with a semantic variant, optional title, and description.

- [**Progress**](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/components/progress.md) (`tile/progress`)

  Indicates task completion as a percentage, shown as a linear bar or circular ring.

- [**Spinner**](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/components/spinner.md) (`tile/spinner`)

  Shows an indeterminate circular loading indicator. Configure the accessible label and an optional size setting on the spinner.

## Media Components

- [**Avatar**](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/components/avatar.md) (`tile/avatar`)

  Identifies a user, entity, or object visually. An avatar contains the image URL, text initials, icon name, alternative text, shape, and size.

- [**Icon**](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/components/icon.md) (`tile/icon`)

  Shows a standalone icon.

- [**Image**](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/components/image.md) (`tile/image`)

  Shows an image based on a source URL, required alternative text for accessibility, and an optional size proxy.

## Data Components

- [**List**](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/components/list.md) (`tile/list`)

  Lists a series of related items in a column. Use the `tile/listItem` child component for a list item.

- [**List Item**](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/components/listItem.md) (`tile/listItem`)

  Adds a single row inside a list. Use these child components: `tile/text`, `tile/link`, or `tile/icon`.

- [**Table**](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/components/table.md) (`tile/table`)

  Shows tabular data with column definitions and row data. Columns define the structure, and rows are key-value objects that map column keys to cell values.

## See Also

- [HXL Lightning Types Reference](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/hxl-lightning-types.md)
- [HXL Playground](https://www.headlessexperiencelayer.com/)
