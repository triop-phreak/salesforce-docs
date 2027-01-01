---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e5755262db572b4861023779836d398891e8876242179d9f13b6b8f37ac3ac7
title: Preview Content in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_previewing_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_previewing_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd7a877cafd91892279ec0806bb328b1dec1897df5f932aded6f442e25336a73
description: To preview content on the storefront, use the Storefront Toolkit. This tool opens at the top-left corner of your storefront on sandbox, Development, and Staging instances.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Preview Content in B2C Commerce

To preview content on the storefront, use the Storefront Toolkit. This tool opens at the top-left corner of your storefront on sandbox, Development, and Staging instances.

Use the Storefront Toolkit to preview content within a content slot. However, to determine which content appears, Salesforce B2C Commerce checks the active slot configuration for the content slot. Multiple slot configurations can apply to a single content slot, and each slot configuration can specify different content, so you might want to change which configuration is active before previewing the content.

To control which slot configuration is active, use the Storefront Toolkit's Site Preview Controls window. Use this window to change the effective date/time for the storefront session. This is important because slot configurations are scheduled, and B2C Commerce ignores a slot configuration unless the date and time of the storefront's session falls within the slot configuration's schedule.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note

For each content slot, you can optionally set a default slot configuration, which is used no other slot configurations are scheduled.

In the Site Preview Controls window, to change or remove the active source code, edit the value in the Source code field. This value determines the active source code for the storefront session. After you set these values, the page title is rewritten with the overridden date and time.

- You can't preview the site with a disabled source code in effect.
- Preview the site with an inactive source code in effect, by also setting the site preview date/time to one that fits the active period of the source code.

## Related Links

[Managing and Creating Content Slot Configurations](https://help.salesforce.com/s/articleView?id=cc.b2c_managing_and_creating_content_slot_configurations.htm&release=264.0.0&type=5 "Salesforce B2C Commerce scans all templates to identify where slots have been defined. The resulting list appears on the Content Slots page.")

[Previewing Global, Category, and Folder Slots in the Storefront](https://help.salesforce.com/s/articleView?id=cc.b2c_previewing_global_and_category_slots_in_storefront.htm&release=264.0.0&type=5 "Preview global, category, and folder slots in your storefront to make sure they appear just the way you want.")