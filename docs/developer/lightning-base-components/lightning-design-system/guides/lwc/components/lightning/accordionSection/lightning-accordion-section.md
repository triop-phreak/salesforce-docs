---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13f8dcc88600e4dc93045d65c0db05dc49f8da3a58b1712c72a3abc95a8e343a
title: Accordion Section
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/lwc/components/lightning/accordionSection/lightning-accordion-section.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-accordion-section.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e734245fd569224c525e27b5e242e893621a51b5603597b9d0ea2291c3c0eb8
products:
  - Salesforce Platform
---

# Accordion Section

**`lightning-accordion-section`**

A single section that is nested in an accordion component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning-accordion-section` component defines the content of an accordion section inside a [`lightning-accordion`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-accordion.html) component.
Each section can contain HTML markup or Lightning components.

This example creates a basic accordion with three sections, where section B is
expanded by specifying it with the `active-section-name` attribute in `lightning-accordion`.


```html
<template>
    <lightning-accordion active-section-name="B">
        <lightning-accordion-section name="A" label="Accordion Title A"
            >This is the content area for section A</lightning-accordion-section
        >
        <lightning-accordion-section name="B" label="Accordion Title B"
            >This is the content area for section B</lightning-accordion-section
        >
        <lightning-accordion-section name="C" label="Accordion Title C"
            >This is the content area for section C</lightning-accordion-section
        >
    </lightning-accordion>
</template>
```


Use the `label` attribute to provide optional header text for an accordion section. When the header text is too long to display in the viewport, the text is truncated and displayed with an ellipsis on desktop screens. Hover with the mouse to see the full text.

On mobile devices, long header text wraps to multiple lines because hover text isn't available.

To expand or collapse a section, click the toggle button or header text.

## Design

Use `lightning-accordion-section` within `lightning-accordion`, which implements the accordion blueprint in the Salesforce Lightning Design System (SLDS). The accordion adapts to SLDS 1 or SLDS 2 styling based on the org's theme or the container app that you use.

|                | SLDS 1                                                                                                                                | SLDS 2                                                                                                          |
| :------------- | :------------------------------------------------------------------------------------------------------------------------------------ | :-------------------------------------------------------------------------------------------------------------- |
| **Design**     | [Accordion](https://v1.lightningdesignsystem.com/components/accordion/)                                                               | [Accordion](https://www.lightningdesignsystem.com/components/accordion/)                                        |
| **For Use In** | Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline | [Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.customize_ui_enhancedlex.htm&type=5) |

## Add an Action Menu

This example creates the same basic accordion with an added `lightning-button-menu` on
the first section. The button menu is assigned to the `actions` slot which makes it display on the section header.


```html
<template>
    <lightning-accordion active-section-name="B">
        <lightning-accordion-section name="A" label="Accordion Title A">
            <lightning-button-menu
                slot="actions"
                alternative-text="Show menu"
                menu-alignment="right"
            >
                <lightning-menu-item
                    value="New"
                    label="Menu Item One"
                ></lightning-menu-item>
                <lightning-menu-item
                    value="Edit"
                    label="Menu Item Two"
                ></lightning-menu-item>
            </lightning-button-menu>
            <p>This is the content area for section A.</p>
        </lightning-accordion-section>
        <lightning-accordion-section name="B" label="Accordion Title B"
            >This is the content area for section B</lightning-accordion-section
        >
        <lightning-accordion-section name="C" label="Accordion Title C"
            >This is the content area for section C</lightning-accordion-section
        >
    </lightning-accordion>
</template>
```


## Component Styling

To apply additional styling, use the SLDS [utility classes](https://v1.lightningdesignsystem.com/utilities/alignment) with the `class` attribute.

For more information, see [`lightning-accordion`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-accordion.html).

## Usage Considerations

If two or more sections use the same name and that name is also specified as
the `active-section-name`, the first section using that name is expanded by default.

This component has usage differences from its Aura counterpart. See [Base Components: Aura Vs Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-aura-lwc-components) in the Lightning Web Components Developer Guide.

## Accessibility

`lightning-accordion-section` renders the toggle button and title in a `<button>` element. When a section is expanded, the button
renders with `aria-expanded="true"`. When a section is collapsed, the button renders with `aria-expanded="false"`.

To expand or collapse a section using the keyboard, press the Tab key to set focus on the toggle button or header text and press Enter.

To set the `aria-level` value on the section header, pass in a number from 1 to 6 on the `heading-level` attribute.

`lightning-accordion-section` observes these roles, states, and properties.

- `lightning-accordion-section` has `role="listitem"`.
- The button on a section header displays the label you provide to the `label` attribute.
- The button on a section header assigns `aria-controls` to the ID of the element that contains the accordion section content. This attribute sets a relationship between the button and the element with the accordion section content. When the button is clicked, the element with the content specifies either `aria-hidden="true"` or `aria-hidden="false"` depending on whether the content is visible or not.



**Specifications**



