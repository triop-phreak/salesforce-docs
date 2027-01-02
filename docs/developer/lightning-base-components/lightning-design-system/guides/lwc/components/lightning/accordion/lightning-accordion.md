---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10b1f0cb94ca9a310d84bf2f546f714e68c3bee4b1ac1cc72be224a4bb8dee85
title: Accordion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/lwc/components/lightning/accordion/lightning-accordion.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-accordion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a1ce1e99cb12dd863e4c5f85add725e02a3d8011c4a8bea99cde1812dbea66c
products:
  - Salesforce Platform
---

# Accordion

**`lightning-accordion`**

A collection of vertically stacked sections with multiple content areas.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning-accordion` component shows vertically stacked sections of content that you can expand and collapse. Click a section's header to expand its content. Users can control how much content is visible without scrolling as much to see the content of a page.

To create an accordion section, nest a [`lightning-accordion-section`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-accordion-section.html) component within `lightning-accordion`. Each `lightning-accordion-section` can contain HTML markup or Lightning components.

By default, you can open only one section at a time. Close a section by opening another section. You can configure the accordion to allow multiple sections to be open, and then click the section headers to open and close the section.

**note:** You can specify one or more active sections. Active sections are expanded when the component loads. This documentation uses the terms "active", "expanded", and "open" interchangeably.

`lightning-accordion` doesn't support lazy loading. The content you load in inactive sections also impact your page load time.

## Design

`lightning-accordion` implements the accordion blueprint in the Salesforce Lightning Design System (SLDS). The accordion adapts to SLDS 1 or SLDS 2 styling based on the org's theme or the container app that you use.

|                | SLDS 1                                                                                                                                | SLDS 2                                                                                                          |
| :------------- | :------------------------------------------------------------------------------------------------------------------------------------ | :-------------------------------------------------------------------------------------------------------------- |
| **Design**     | [Accordion](https://v1.lightningdesignsystem.com/components/accordion/)                                                               | [Accordion](https://www.lightningdesignsystem.com/components/accordion/)                                        |
| **For Use In** | Lightning Experience, Experience Builder sites, Salesforce mobile app, Lightning Out (Beta), Standalone Lightning app, Mobile Offline | [Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.customize_ui_enhancedlex.htm&type=5) |

## Initialize the Accordion with an Active Section

The first accordion section is expanded by default. To change the default, provide a section name by using the `active-section-name` attribute. The section name is case-sensitive.

This example creates a basic accordion with three sections, where section B is expanded by default. Only one accordion section is expanded at a time.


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


If two or more sections use the same name and that name is also specified as the `active-section-name`, the first section with that name is expanded by default.

**tip:** To view interactive examples, see the [Examples tab](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-accordion.html?type=Example).

## Initialize the Accordion with Multiple Active Sections

To specify multiple expanded sections, include `allow-multiple-sections-open` in your markup and pass in an array of accordion section names to `active-section-name`.
If you don't pass in a section name, all sections are closed by default.


```html
<template>
    <lightning-accordion
        allow-multiple-sections-open
        active-section-name={activeSections}
    >
        <lightning-accordion-section name="A" label="Accordion Title A">
            <p>This is the content area for section A.</p>
        </lightning-accordion-section>

        <lightning-accordion-section name="B" label="Accordion Title B">
            <p>This is the content area for section B.</p>
        </lightning-accordion-section>

        <lightning-accordion-section name="C" label="Accordion Title C">
            <p>This is the content area for section C.</p>
        </lightning-accordion-section>
    </lightning-accordion>
</template>
```


In your JavaScript code, define the sections you want to expand.

```javascript
import { LightningElement } from "lwc";

export default class LightningExampleAccordionMultiple extends LightningElement {
  activeSections = ["A", "C"];
}
```

## Handle the Section Toggle Event

When the open sections change, use the `onsectiontoggle` handler to find out which sections are active.

This example shows the name of the active section.


```html
<template>
    <p>{activeSectionsMessage}</p>

    <lightning-accordion
        allow-multiple-sections-open
        onsectiontoggle={handleSectionToggle}
        active-section-name="A"
    >
        <lightning-accordion-section name="A" label="Accordion Title A">
            <p>This is the content area for section A.</p>
        </lightning-accordion-section>

        <lightning-accordion-section name="B" label="Accordion Title B">
            <p>This is the content area for section B.</p>
        </lightning-accordion-section>

        <lightning-accordion-section name="C" label="Accordion Title C">
            <p>This is the content area for section C.</p>
        </lightning-accordion-section>
    </lightning-accordion>
</template>
```


Use the `detail.openSections` property to return the active section names.

```javascript
import { LightningElement } from "lwc";

export default class DemoAccordionMultiple extends LightningElement {
  activeSectionsMessage = "";

  handleSectionToggle(event) {
    const openSections = event.detail.openSections;

    if (openSections.length === 0) {
      this.activeSectionsMessage = "All sections are closed";
    } else {
      this.activeSectionsMessage = "Open sections: " + openSections.join(", ");
    }
  }
}
```

The `openSections` event parameter returns a string or an array of strings depending on the `allow-multiple-sections-open` attribute.

- If you include the `allow-multiple-sections-open` attribute, `openSections` returns an array. For example: `['A']` for an open accordion section and `['A', 'B']` for multiple open accordion sections. An accordion section without a `name` value or a `name` value that contains an empty string is excluded from the `openSections` array. If only this accordion section is opened, `openSections` returns an empty array and `openSections.length` returns 0. If none of the accordion sections include a `name` value, `openSections` returns an empty array and `openSections.length` returns 0 when any number of accordion sections are opened.
- If you don't include the `allow-multiple-sections-open` attribute, `openSections` returns a string. For example: `A` for an open accordion section. In this case, only one section can be open at a time. If an accordion section without a `name` attribute or a `name` value that contains an empty string is opened, `openSections` returns undefined.

## Expand Sections Programmatically

To expand a section, pass in the section name by using `active-section-name`.

This example expands section B when the **Expand Section B** button is pressed.


```html
<template>
    <lightning-button label="Expand Section B" onclick={handleClick}>
    </lightning-button>
    <lightning-accordion
        active-section-name={section}
        onsectiontoggle={handleSectionToggle}
    >
        <lightning-accordion-section name="A" label="A"
            >Content A</lightning-accordion-section
        >
        <lightning-accordion-section name="B" label="B"
            >Content B</lightning-accordion-section
        >
        <lightning-accordion-section name="C" label="C"
            >Content C</lightning-accordion-section
        >
    </lightning-accordion>
</template>
```


The `onclick` handler on the button sets the active section name, which opens the section programmatically.

Set the value for the open section by using the `openSections` property in the `onsectiontoggle` handler.

```javascript
import { LightningElement } from "lwc";

export default class App extends LightningElement {
  section = "";

  handleClick(event) {
    this.section = "B";
  }

  handleSectionToggle(event) {
    this.section = event.detail.openSections;
  }
}
```

To expand multiple sections programmatically, include `allow-multiple-sections-open` in your markup and pass in an array of section names instead.

```javascript
import { LightningElement } from "lwc";

export default class App extends LightningElement {
  section = [];

  handleClick(event) {
    this.section = ["B", "C"];
  }

  handleSectionToggle(event) {
    this.section = event.detail.openSections;
  }
}
```

## Conditionally Show an Accordion Section

To toggle the visibility of an accordion section, use the [`if:true` directive](https://developer.salesforce.com/docs/platform/lwc/guide/create-conditional.html).


```html
<template>
  <lightning-button onclick={handleToggleSection} label="Toggle Section B"></lightning-button>

  <lightning-accordion class="example-accordion" active-section-name="A">
    <lightning-accordion-section name="A" label="Accordion Title A">
      <p>This is the content area for section A.</p>
    </lightning-accordion-section>

    <template if:true={isDVisible}>
      <lightning-accordion-section name="B" label="Accordion Title B">
        <p>This is the content area for section B.</p>
      </lightning-accordion-section>
    </template>
  </lightning-accordion>
</template>
```

## Component Styling

`lightning-accordion` adapts to [SLDS 1](https://v1.lightningdesignsystem.com/components/accordion/) and [SLDS 2](https://www.lightningdesignsystem.com/components/accordion/) styling.

To apply additional styling, use the SLDS [utility classes](https://v1.lightningdesignsystem.com/utilities/alignment) with the `class` attribute.

This example adds a border and gray background to the accordion content area by using SLDS classes.


```html
<lightning-accordion active-section-name="A">
    <lightning-accordion-section name="A" label="Accordion Title A">
        <div class="slds-box slds-theme_shade">
            <p>This is the content area for section A.</p>
        </div>
    </lightning-accordion-section>
    <!-- More accordion sections here -->
</lightning-accordion>
```


### Styling Hooks

Component styling hooks provide CSS custom properties that use the `--slds-c-*` prefix and they change styling for specific elements or properties of a component. Component styling hooks are supported for SLDS 1 only. See the [SLDS 1 component blueprints](https://v1.lightningdesignsystem.com/components/overview/) for available component styling hooks.

For more information, see [Style Components Using Lightning Design System Styling Hooks](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-custom-properties) in the Lightning Web Components Developer Guide.


## Usage Considerations

You can't initialize an accordion with multiple sections by using only markup. Pass the array of section names using JavaScript, as described in [Initialize the Accordion with Multiple Active Sections](#initialize-the-accordion-with-multiple-active-sections).

Accordion sections aren’t lazy loaded. Content in sections that are collapsed initially are available on load in the DOM.

This component has usage differences from its Aura counterpart. See [Base Components: Aura Vs Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-aura-lwc-components) in the Lightning Web Components Developer Guide.

## Accessibility

`lightning-accordion` implements the [SLDS accordion blueprint](https://v1.lightningdesignsystem.com/components/accordion), which follows the [WAI-ARIA Authoring Practices for the accordion pattern](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/). In addition to the keyboard interaction guidelines on the WAI-ARIA site, you can use the Left Arrow and Right Arrow key to move focus from an accordion header. The Home and End keys aren’t used for keyboard interaction on `lightning-accordion`.

`lightning-accordion` observes these roles, states, and properties.

- `lightning-accordion` has `role="list"`.
- When you set `active-section-name` to expand specific sections, the button on those section headers uses `aria-expanded` set to `true`.
- An accordion section sets `aria-hidden` to `true` if the section is collapsed, which hides the content from assistive technologies.

## Custom Events

**`sectiontoggle`**

The event that's fired when an accordion loads with at least one active section or when a section is toggled.

The `sectiontoggle` event returns this parameter.

| Parameter    | Type   | Description                                                                               |
| ------------ | ------ | ----------------------------------------------------------------------------------------- |
| openSections | object | The name of the active section. Returns an array of strings for the active section names. |

The event properties are as follows.

| Property   | Value | Description                                                                                               |
| ---------- | ----- | --------------------------------------------------------------------------------------------------------- |
| bubbles    | false | This event doesn’t bubble.                                                                                |
| cancelable | false | This event has no default behavior that can be canceled. You can't call `preventDefault()` on this event. |
| composed   | false | This event doesn’t propagate outside the template in which it was dispatched.                             |



**Specifications**



