---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b4a36afd79bb962b62f38fa86aff25f1b31eb327587be2daf204552a683e8d0
title: Create a Cart Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_cart_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_cart_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e07eb10c31d376dfb4396e5b46f6a3fcdbcbc2eb0f3b90bc6df76bbbf2959d0c
description: Follow the instructions to create a cart template.
products:
  - Communications
release: "264"
---
# Create a Cart Template

Follow the instructions to create a cart template.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions |

1. Create any cart — an LWC cart, an enterprise cart or a CPQ cart — based on your implementation preferences, and add the desired products and promotions.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note If you choose to create an enterprise cart, ensure that no members are assigned to the quote before creating the template. If members are assigned, Quote Line Items (QLIs) will be duplicated based on those assignments, and the template will be created for all QLIs — which may not reflect the intended template configuration.
2. Perform any necessary configurations on the source cart.
3. Capture the cart ID of your configured cart.
4. Invoke the CPQ SaveTemplate API via Workbench, Postman or any similar tool.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note Ensure you replace the namespace in the payload to match your specific org.
    
    After the API successfully executes, you receive a unique Template ID.

#### See Also

- [_Developer Documentation:_ Save Template](https://developer.salesforce.com/docs/industries/cme/guide/std_comms-save-template.html)