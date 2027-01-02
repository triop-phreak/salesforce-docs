---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98f8ecfc1826c5086b49dff5260ef80b8236b7330417ca55ac6a69164c39c4b4
title: Accordion Section
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/accordionSection/aura-accordion-section.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-accordion-section.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f8c9643a0b5488b83020e061090dc5d083c8faac07437e687d4236839f42401
products:
  - Salesforce Platform
---

# Accordion Section

**`lightning:accordionSection`**

A single section that is nested in a `lightning:accordion` component. This component requires version 41.0 and later.

For Aura components only. For LWC development, use [`lightning-accordion-section`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-accordion-section.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:accordionSection` defines the content of an accordion section inside a `lightning:accordion` component. Each section can contain HTML markup or Lightning components.

This component implements styling from [accordion](https://v1.lightningdesignsystem.com/components/accordion) in the Lightning Design System.

To additionally style this component, use the Lightning Design System classes in [Utilities](https://v1.lightningdesignsystem.com/utilities/alignment).

This example creates a basic accordion with three sections, where section B is expanded by specifying it with the `activeSectionName` attribute in `lightning:accordion`.

```html
<aura:component>
  <lightning:accordion activeSectionName="B">
    <lightning:accordionSection label="Accordion Title A" name="A"
      >This is the content area for section A</lightning:accordionSection
    >
    <lightning:accordionSection label="Accordion Title B" name="B"
      >This is the content area for section B</lightning:accordionSection
    >
    <lightning:accordionSection label="Accordion Title C" name="C"
      >This is the content area for section C</lightning:accordionSection
    >
  </lightning:accordion>
</aura:component>
```

## Add an Action Menu

This example creates the same basic accordion with an added `buttonMenu` on the first section. The button menu is included in the `actions` attribute, which makes it display on the section header.

```html
<aura:component>
  <lightning:accordion>
    <lightning:accordionSection label="Accordion Title A" name="A"
      >This is the content area for section A
      <aura:set attribute="actions">
        <lightning:buttonMenu aura:id="menu" alternativeText="Show menu">
          <lightning:menuItem value="New" label="Menu Item One" />
        </lightning:buttonMenu>
      </aura:set>
    </lightning:accordionSection>
    <lightning:accordionSection label="Accordion Title B" name="B"
      >This is the content area for section B</lightning:accordionSection
    >
    <lightning:accordionSection label="Accordion Title C" name="C"
      >This is the content area for section C</lightning:accordionSection
    >
  </lightning:accordion>
</aura:component>
```

Use the `label` attribute to provide optional header text for an accordion section. When the header text is too long to display in the viewport, the text is truncated and displayed with an ellipsis. On desktop, you can hover with the mouse to see the full text.

To expand or collapse a section, click the toggle button or header text.

## Usage Considerations

If two or more sections use the same name and that name is also specified as the `activeSectionName`, the first section using that name is expanded by default.

## Accessibility

`lightning:accordionSection` renders the toggle button and title in a `<button>` element. When a section is expanded, the button renders with `aria-expanded="true"`. When a section is collapsed, the button renders with `aria-expanded="false"`.

To expand or collapse a section using the keyboard, press the Tab key to set focus on the toggle button or header text and press Enter.

To set the `aria-level` value on the section header, pass in a number from 1 to 6 on the `headingLevel` attribute.

`lightning:accordionSection` observes these roles, states, and properties.

- The button on a section header displays the label you provide to the `label` attribute.
- The button on a section header assigns `aria-controls` to the ID of the element that contains the accordion section content. This attribute sets a relationship between the button and the element with the accordion section content. When the button is clicked, the element with the content specifies either `aria-hidden="true"` or `aria-hidden="false"` depending on whether the content is visible or not.



**Specifications**



