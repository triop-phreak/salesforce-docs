---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aaa82f80b72b7224260552624a3d988a0eb17031bfa1a2eebfbbf867ab5f9aae
title: Button
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/button/aura-button.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-button.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5c3fdbf9f6ad049f909e39db6791d738259bd228b6dd668d5bd2a2ab18e1fad
products:
  - Salesforce Platform
---

# Button

**`lightning:button`**

Represents a button element.

For Aura components only. For LWC development, use [`lightning-button`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-button.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:button` component represents a button element that executes an action in a controller. Use `lightning:button` where users need to:

- submit or reset a form
- begin a new task
- trigger a new UI element to appear on the page
- specify a new or next step in a process

Use the `type` attribute to specify `button`, `submit`, or `reset`. The default type is `button` and doesn't need to be specified.

The `submit` and `reset` types create buttons for submitting and resetting form data. Use these button types in `lightning:recordEditForm` and the HTML `form` element. The `reset` type button only deletes the values in the form fields without interacting with the database. For information about resetting the form fields to their initial values, see [`lightning:recordEditForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-record-edit-form.html).

For the default button, clicking the button triggers the `click` event. Use an `onclick` handler to perform the button's action.

Use the `variant` and `class` attributes to apply additional styling.

- `base` is a button without a border, which gives it the look of a plain text link.
- `neutral` is the default variant, a plain uncolored button.
- `brand` is a blue button, used to draw attention to the primary action on a page.
- `brand-outline` is similar to `brand` but only the label and border are blue.
- `destructive` is a red button used to warn users that its action has a negative effect.
- `destructive-text` is similar to `destructive` but only the label and border are red.
- `inverse` uses the background color and light text, useful for dark backgrounds.
- `success` is a green button used to indicate a successful action.

You can also apply [utility classes](https://lightningdesignsystem.com/utilities/alignment/) with the `class` attribute.

You can create a button with a label only, or add the `iconName` attribute for a button with a label and icon. For an icon-only button, use `lightning:buttonIcon` instead.

You can also set the `stretch` attribute to `true` to expand the button to the full available width. In this example, the button stretches horizontally to fit the full `<div>` container.

```html
<aura:component>
  <div>
    <lightning:button
      variant="brand"
      label="Get Started"
      stretch="true"
      onclick="{! c.handleClick }"
    />
  </div>
</aura:component>
```

The Lightning Design System utility icon category provides nearly 200 utility icons that can be used in `lightning:button` along with label text. Although SLDS provides several categories of icons, only the utility category can be used in this component.

Visit [https://lightningdesignsystem.com/icons/#utility](https://lightningdesignsystem.com/icons/#utility) to view the utility icons.

This component implements styling from [buttons](https://v1.lightningdesignsystem.com/components/buttons/) in the Lightning Design System.

Here's an example that creates a button with the `brand` variant, and displays `label` text on the button. The `title` attribute provides tooltip text for the button.

```html
<aura:component>
  <lightning:button
    variant="brand"
    label="Submit"
    onclick="{! c.handleClick }"
  />
</aura:component>
```

Here's another example that creates a button with the `brand` variant, with a label and icon. The icon is positioned to the left of the label by default, so the example uses `iconPosition` to display it on the right.

```html
<aura:component>
  <lightning:button
    variant="brand"
    label="Download"
    iconName="utility:download"
    iconPosition="right"
    onclick="{! c.handleClick }"
  />
</aura:component>
```

You can retrieve the button that's clicked by using `event.getSource()`. For example, to retrieve the label on the button, use `event.getSource().get("v.label")`.

## Usage Considerations

To create an icon-only button, use the `lightning:buttonIcon` component instead. Creating an icon-only button using `lightning:button` results in additional spacing next to the icon. To create a button that triggers a menu, use `lightning:buttonMenu`.

Icons are not available in Lightning Out, but they are available in Lightning Components for Visualforce and other experiences.

If you're creating forms to interact with Salesforce records, consider using `lightning:recordForm` or `lightning:recordEditForm`.

## Accessibility

Buttons must have an accessible name to enable assistive technology to describe the button's purpose. Provide this name using the `label` attribute and make it a clear call to action, for example, "Edit record".

If you create an icon-only button using `lightning-button`, provide an accessible name using the `ariaLabel` attribute, which provides a text label that's not visible on the screen.

```html
<aura:component>
  <lightning:button aria-label="Download" iconName="utility:download" />
</aura:component>
```

To use `ariaLabel` with additional descriptive text, use `ariaDescribedBy`.

```html
<lightning:button
  ariaLabel="Close"
  ariaDescribedBy="descriptionClose"
  iconName="utility:close"
  variant="base"
/>

<div id="descriptionClose">
  Closing this window resets the form and returns you back to the main page.
</div>
```

To inform screen readers that a button is disabled, set the `disabled` attribute to true.

`lightning:button` supports some `aria` attributes for accessibility. See the Specifications tab.

For more information, see the [WAI-ARIA Specification](https://www.w3.org/TR/wai-aria/).



**Specifications**



