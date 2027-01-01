---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f76bd31f5c11ac971c7a65f580d8baf9f32e487f904dc2123df9b1f036bd34c
title: Can I import into fields that are not on my page layout?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/faq_import_general_can_i_import_into_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.faq_import_general_can_i_import_into_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b482476ce2556a2a039c38b5b4670a1578f8f5e26488cd3b79a3d5eca5596b89
description: No, except for contacts. You can import values into a field only if you have read and edit access. User permissions, page layout assignments, and field-level security settings determine field access. The page layout used is based on the running user's selected record type.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Can I import into fields that are not on my page layout?

No, except for contacts. You can import values into a field only if you have read and edit access. User permissions, page layout assignments, and field-level security settings determine field access. The page layout used is based on the running user's selected record type.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important Salesforce has replaced the individual import wizards for accounts, contacts, and other objects with the Data Import Wizard. Individual import wizards open in small windows, while the Data Import Wizard opens in a full browser with dataimporter.app at the end of the URL. From Setup, enter Data Import Wizard in the Quick Find box, then select **Data Import Wizard**. The options you see depend on your permissions.