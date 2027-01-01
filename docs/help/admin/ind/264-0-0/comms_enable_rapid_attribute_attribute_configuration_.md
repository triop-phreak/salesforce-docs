---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 033c2c6a38a0f745c1acac752f7dc39f0d63d2423b0507b26609b2f44edb9283
title: Enable Rapid Attribute Configuration for Industries CPQ Cart in LWC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_enable_rapid_attribute_attribute_configuration_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_enable_rapid_attribute_attribute_configuration_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6291ac60908f3337cbe378b01c880de92d9b3070f06088a25d34610ab0dae5c0
description: The rapid attribute configuration feature reduces the number of API calls when assigning attributes to products in the cart. With this feature, you can update multiple attributes and when you're done, run repricing and validation API calls by clicking Update Cart.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Enable Rapid Attribute Configuration for Industries CPQ Cart in LWC

The rapid attribute configuration feature reduces the number of API calls when assigning attributes to products in the cart. With this feature, you can update multiple attributes and when you're done, run repricing and validation API calls by clicking **Update Cart**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note The Update Cart button is a default feature controlled by the **saveAttributesOnly** checkbox in the FlexiPage settings.

The **Update Cart** button appears only after you modify a product attribute. Once the system completes the update, the button disappears.

In previous releases, if you changed an attribute, the following APIs were run:

- `putItemAttributes` (when product or configuration rules were enabled on attribute values)
- `putCartsItems`
- `getCartLineItemPrices`
- `getCarts`

When you enable this feature, if you change an attribute, only the `putCartsItems` API is run. Once you're done with your changes, click **Update Cart** to reprice the cart. Clicking the button runs the following APIs:

- `putCartsItems`
- `getCartLineItemPrices`
- `getCarts`

Enable this feature by editing the Lightning page of the Cart in LWC.

1. Open the Cart in LWC.
2. Click ![Setting Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/gear_1.png) and then **Edit Page**.
3. Click the empty component above the order, opportunity, or quote section.
4. Select the **saveAttributesOnly** checkbox.
5. Click **Save**.
6. Repeat these steps for other types of records. For example, if you opened the Industries CPQ Cart in LWC from an order, then repeat these steps for an opportunity and a quote too.

When updating attributes in the cart, you'll see the **Update Cart** button.