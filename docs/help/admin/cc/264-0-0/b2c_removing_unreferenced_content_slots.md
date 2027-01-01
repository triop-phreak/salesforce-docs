---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b915effc470378e886cb4ca8eac7e142ca7424951227cc1211e0de12a58c79d
title: Remove Unreferenced Content Slots in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_removing_unreferenced_content_slots.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_removing_unreferenced_content_slots.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b19b2ad0fefe11b1d12cca9e7fefa180c8c72b24952d567373ad875dd02ad187
description: Remove unreferenced content slots that no longer exist from within Business Manager.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Remove Unreferenced Content Slots in B2C Commerce

Remove unreferenced content slots that no longer exist from within Business Manager.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **site** | **Merchant Tools** | **Online Marketing** | **Content Slots**.
    
    When you open the Content Slots page, Salesforce B2C Commerce scans the templates of all storefront cartridges, and creates slot objects in the database for each <isslot> tag it finds. If <isslot> tags are removed from the storefront templates, the data remains in the database even though it's now unreferenced and obsolete. Use this page to delete obsolete slots.
2. On the Content Slots page, click the **Unreferenced Contents Slots** link to delete content slots that are no longer used.
3. On the Unreferenced Content Slots page, select a content slot and click **Delete** or click **Delete All** to delete one or more unreferenced content slots.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_example.png)

Example

Use Case 1

To create a new global slot, `Info_A,` reference it in a template as follows:

```
<isslot id="Info_A" description="Information to appear on in the middle of the page." context="global" />  
```

B2C Commerce creates a slot object for this slot the next time it scans the templates when the Content Slots page opens. This content slot appears in the Global area, where the user adds two slot new configurations. Later, the user deletes the `Info_A` slot reference from the template. The global slot no longer appears in the Slot Contents page. To delete it, click the **Unreferenced Content Slots** link.

Use Case 2

The `cat-landing-page` category slot is referenced on the `cat-landing-page.isml` template. The user creates slot configurations for category A and category B. They then remove the reference to the `cat-landing-page` slot from the template. The slot and slot configurations made for the _cat-landing-page_ slot no longer appear in the content slot user interface. You can, however, delete them. Click the **Unreferenced Content Slots** link.