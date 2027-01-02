---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a16da30dbf4a3c51e9e17f1ff19e5e2b67c0ad67bcfd01860b75f39715c19fae
title: Tab
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/tab/aura-tab.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-tab.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bed3fa30e359add54d21ec4f189e6a95313e45a4bf7b1d5fa0bbc15aab58bc77
products:
  - Salesforce Platform
---

# Tab

**`lightning:tab`**

A single tab that is nested in a `lightning:tabset` component.

For Aura components only. For LWC development, use [`lightning-tab`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-tab.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:tab` component keeps related content in a single container. The tab content displays when a user clicks the tab. Use `lightning:tab` as a child of the [`lightning:tabset`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-tabset.html) component.

This component implements styling from [tabs](https://v1.lightningdesignsystem.com/components/tabs/) in the Lightning Design System.

Use the `label` attribute to specify the tab's text label.

To include an icon at the beginning of the label, use the `iconName` attribute. Provide alternative text for the icon using the `iconAssistiveText` attribute.

To include an icon at the end of the label, use the `endIconName` attribute. Provide alternative text for that icon using the `endIconAlternativeText` attribute.

Set `showErrorIndicator` to true to display an error indicator in the tab after the label. If an end icon is present, the error indicator is displayed after the icon.

## Usage Considerations

Tab content is lazy loaded. You can only query the content for the active and previously active tabs. See [`lightning:tabset`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-tabset.html) for more information.

You can nest `lightning:tab` within `aura:if` or `aura:iteration`. Otherwise, you must nest `lightning:tab` directly within `lightning:tabset`.

For example, you want to display a tab conditionally.

```html
<aura:component>
  <aura:attribute name="displayMe" type="String" required="true" />
  <lightning:tabset>
    <aura:if isTrue="{!v.displayMe}">
      <lightning:tab label="My Tab">
        <!-- Your tab content -->
      </lightning:tab>
    </aura:if>
  </lightning:tabset>
</aura:component>
```



**Specifications**



