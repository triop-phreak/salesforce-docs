---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25a4e6d90374d6a9c4103387104c1fa1a76ea5618ff52dcad1c8b4baab45e1f2
title: Import Figma Frames into Page Designer and the Content Block Editor (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_b2c_import_from_figma.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_import_from_figma.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 605cd4cad86737a7cd0604747faa0cc57fb482ade1c688d67fe1af652850a7a0
description: When you import a Figma frame, Merchant Agent matches it to a component that your storefront already has, and Business Manager fills the component's properties from the frame. In Page Designer, place the component on a page. In the Content Block Editor, create a content block from that component. Business Manager doesn't build a new component from the frame's layout.
products:
  - Cross Cloud
release: "264"
---
# Import Figma Frames into Page Designer and the Content Block Editor (Beta)

When you import a Figma frame, Merchant Agent matches it to a component that your storefront already has, and Business Manager fills the component's properties from the frame. In Page Designer, place the component on a page. In the Content Block Editor, create a content block from that component. Business Manager doesn't build a new component from the frame's layout.

**Where:** This change applies to Business Manager in B2C Commerce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Import from Figma is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**How:** Add a Figma access token in **Administration** | **Global Preferences** | **Authentication**, and set up Merchant Agent before you import. **Enable Business Manager Merchant Agentforce Integration** is off by default. Contact Salesforce Support to turn it on. The **Figma Integration** switch is on by default. Contact Salesforce Support to turn it off. In Page Designer, select **Import from Figma**, paste a link to one frame, and apply a recommended component to the page. In the Content Block Editor, select **Import from Figma**, paste a link to one frame, and create a content block from a recommended component.

#### See Also

- [_Salesforce Help_: Import from Figma (Beta)](https://help.salesforce.com/s/articleView?id=cc.b2c_import_from_figma.htm&language=en_US)
- [_Salesforce Help_: Set Up Merchant Agent for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_merchant_agent_setup.htm&language=en_US)