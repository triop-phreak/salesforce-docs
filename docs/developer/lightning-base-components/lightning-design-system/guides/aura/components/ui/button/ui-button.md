---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8386e63579e7199882b20f4b866cb8b63d80ac6d40b0203aa21e3dfc1b18070
title: Button (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/button/ui-button.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-button.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56648e97f246879891d50cbe9677436c1b8faa9696f6b7617a197b461ea03b17
products:
  - Salesforce Platform
---
# Button (Deprecated)

**`ui:button`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-button` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-button](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-button.html), [lightning-button-icon](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-button-icon.html), or [lightning-button-icon-stateful](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-button-icon-stateful.html). For button groups, use [lightning-button-group](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-button-group.html).

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:button` component represents a button element that executes an action defined by a controller. To apply Lightning Design System styling, we recommend that you use `lightning:button` instead of `ui:button`.

Clicking the button triggers the client-side controller method set for the `press` event. The button can be created in several ways.

A text-only button has only the `label` attribute set on it.

```xml
<ui:button label="Find" />
```

An image-only button uses both the `label` and `labelClass` attributes with CSS.

```xml
<!-- Component markup -->

<ui:button label="Find" labelClass="assistiveText" class="img" />
```

```css
/** CSS **/
THIS.uiButton.img {
  background: url(/path/to/img) no-repeat;
  width: 50px;
  height: 25px;
}
```

The `assistiveText` class hides the label from view but makes it available to assistive technologies. To create a button with both image and text, use the `label` attribute and add styles for the button.

```xml
<!-- Component markup -->

<ui:button label="Find" />
```

```css
/** CSS **/
THIS.uiButton {
  background: url(/path/to/img) no-repeat;
}
```

The previous markup for a button with text and image results in the following HTML.

```xml
<button class="button uiButton--default uiButton" accesskey type="button">

  <span class="label bBody truncate" dir="ltr">Find</span>

</button>
```



**Specifications**



