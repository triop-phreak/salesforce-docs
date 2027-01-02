---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 863f2d8b7bf90b9f1354608b29980b971f4200a994a7ce030633f76400f671c1
title: Input Text Area (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/inputTextArea/ui-input-text-area.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-input-text-area.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f4d423c5e7dead364d51b6f901ecccc06211d582908ebd6e5924b29ab5a5a12
products:
  - Salesforce Platform
---
# Input Text Area (Deprecated)

**`ui:inputTextArea`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-textarea` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-textarea](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-textarea.html).

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:inputTextArea` component represents a multi-line text input control, which is rendered as an HTML `textarea` tag. To apply Lightning Design System styling, we recommend that you use `lightning:textarea` instead of `ui:inputTextArea`.

This is a basic set up of a `ui:inputTextArea` component.

```xml
<ui:inputTextArea aura:id="comments" label="Comments" value="My comments" rows="5" />
```

This example results in the following HTML.

```html
<div class="uiInput uiInputTextArea uiInput--default uiInput--textarea">
  <label class="uiLabel-left form-element__label uiLabel">
    <span>Comments</span>
  </label>

  <textarea class="textarea" cols="20" rows="5"> </textarea>
</div>
```

**note:** To create forms for Salesforce objects without using Apex controllers, use `lightning:inputField` with [`lightning:recordEditForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-edit-form.html), or use [`lightning:recordForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-form.html). To create an input field for different data types, use [`lightning:input`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input.html).



**Specifications**



