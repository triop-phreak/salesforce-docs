---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd32e22b2543025c52587894d0ffc22b88884e164a3996ae426b9e1e92494abc
title: Create a Content Block from Figma in the Content Block Editor (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_create_content_block_from_figma.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_create_content_block_from_figma.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 707f02cf9fd1160ec5f7618a42b4fa159727c15423d23103613b68c0535b4092
description: Create a content block by importing a Figma frame. When you specify a frame, Merchant Agent recommends one or more components that match it.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Content Block from Figma in the Content Block Editor (Beta)

Create a content block by importing a Figma frame. When you specify a frame, Merchant Agent recommends one or more components that match it.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Import from Figma is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Before you create a content block from Figma, make sure that you've completed the prerequisites. See [Import from Figma (Beta)](https://help.salesforce.com/s/articleView?id=cc.b2c_import_from_figma.htm&release=264.0.0&type=5 "Merchant Agent matches a Figma frame to a component your storefront already has. Use that component on a page or as a content block. Business Manager fills the component's properties from the frame. It does not build a new component from the frame's layout.").

1. In Figma, right-click one frame and select **Copy as** | **Copy link to selection**.
2. In Business Manager, select **Merchant Tools** | **Content** | **Content Blocks**.
3. Click **New**.
    
    **New** appears when **Enable Content Block Editor** is on.
4. Enter a name in **Content Block Name**.
5. Select **Import from Figma**.
6. Paste the link in **Figma URL**, and click **Analyze**.
7. Select a recommended component.
    
    The best match is already selected. Select another match to use a different component.
8. Click **Create**.
    
    **Create** is available after you enter a name and select a component.

The content block is saved with values from the frame, and it opens in the Content Block Editor.

#### See Also

- [Set Feature Switches in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_feature_switches.htm&release=264.0.0&type=5 "Salesforce B2C Commerce keeps certain new features turned off by default, to prevent disruption to your existing sites. Use feature switches, sometimes called feature toggles, to turn on new features only when your site is ready.")