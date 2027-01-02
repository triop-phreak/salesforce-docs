---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6149b785384fef9ec2824ff5506b328b3fcc7c42c28d67732aa7d98b3bd97b2
title: Insert Image Button
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/insertImageButton/aura-insert-image-button.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-insert-image-button.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47ff09bc88cc5d5e9ffe2888492873469ccac105ea28cda5e1dfb87657cc56a0
products:
  - Salesforce Platform
---
# Insert Image Button

**`lightning:insertImageButton`**

Button to insert an inline image in `lightning:inputRichText`. This component requires API version 43.0 and later. For Aura components only.

**For Use In**

Lightning Experience, Experience Builder Sites, Lightning Out (Beta), Standalone Lightning App


**Develop**


A `lightning:insertImageButton` component adds an image button to the toolbar of a rich text editor. The button is used to upload an image and insert it inline. The component can only be used as a child component within the `lightning:inputRichText` component.

_Note:_ The image is visible to all org users by default. See [Restricting Access to Uploaded Images in the `lightning:inputRichText` documentation](https://developer.salesforce.com/docs/platformguide/aura-input-rich-text.html#restricting-access-to-uploaded-images).

Here's an example that adds the image button to the rich text editor's toolbar.

```html
<aura:component>
  <lightning:inputRichText value="<b>HELLO</b>">
    <lightning:insertImageButton />
  </lightning:inputRichText>
</aura:component>
```



**Specifications**



