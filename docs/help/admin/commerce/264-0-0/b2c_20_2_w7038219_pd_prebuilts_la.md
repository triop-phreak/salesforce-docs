---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36cc97dea30fe436b078c5fe39ff194a6fd81a0f694cee3e9ad7671e9c924eb9
title: Create Custom Attribute Editors Faster with Prebuilt Attribute Editors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_2_w7038219_pd_prebuilts_la.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_2_w7038219_pd_prebuilts_la.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d3a8ae0276d1c6b11c5f6d48d4c0f5655879733651b2010988931293dc8dfe6
description: Use the prebuilt editors as building blocks when you create custom attribute editors. We provide prebuilt editors for Category Picker, Link Builder, Page Picker, and Product Picker UI controls. When the merchant configures the component attribute, the prebuilt editor opens in a separate breakout window window.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create Custom Attribute Editors Faster with Prebuilt Attribute Editors

Use the prebuilt editors as building blocks when you create custom attribute editors. We provide prebuilt editors for Category Picker, Link Builder, Page Picker, and Product Picker UI controls. When the merchant configures the component attribute, the prebuilt editor opens in a separate breakout window window.

How: Designate an attribute as type custom in the JSON meta file for the component type. In the client-side JavaScript file for the custom attribute editor, set the payload ID for the `sfcc:breakout` event to the ID of the prebuilt editor, for example, `sfcc:categoryPicker`.

For more information, see [Use a Prebuilt Editor in a Custom Attribute Editor](https://documentation.b2c.commercecloud.salesforce.com/DOC3/topic/com.demandware.dochelp/PageDesigner/PrebuiltCAE.html).