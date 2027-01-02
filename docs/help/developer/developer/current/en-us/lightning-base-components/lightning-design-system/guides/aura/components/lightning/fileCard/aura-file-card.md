---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce0ce182dfae851544090f18056dfb9fbdb8e07e9e67902caaf6b4f259728c4a
title: File Card
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/fileCard/aura-file-card.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-file-card.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 947715dcae72dbfacb671f1037428ab36f4f4d599208df9699d23111fa9d31da
products:
  - Salesforce Platform
---
# File Card

**`lightning:fileCard`**

Displays a preview of an uploaded file available in Salesforce CRM Content or Salesforce Files. For Aura components only.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App


**Develop**


A `lightning:fileCard` component displays a preview of a file. On desktops, clicking the file preview opens the SVG file preview player, enabling you to preview images, documents, and other files in the browser. The file preview player provides quick access to file actions, such as upload, delete, download, and share. On mobile devices, clicking the file preview downloads the file. Descriptions are visible in the file preview unless the hideDescription attribute is true. The file type determines the icon used on the file preview and caption area.

This component implements styling from [files](https://v1.lightningdesignsystem.com/components/files/) in the Lightning Design System.

Here's an example of a file preview. The `fileId` value must be a valid 15 character ContentDocument ID.

```html
<aura:component>
  <lightning:fileCard
    fileId="069XXXXXXXXXXXX"
    description="Sample Description"
  />
</aura:component>
```

## Usage Considerations

Opening the file preview player is supported in Lightning Experience, the Salesforce mobile app, and Experience Builder sites.



**Specifications**



