---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab06ef09ab88c7e9b2fb3ffd74fea7061a53cf1d2b88ea6f05e5a40b48170512
title: Pricing and Validating Changed Items Only
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_pricing_and_validating_changed_items_only.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_pricing_and_validating_changed_items_only.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 039d0c131eac1023bdb6e36ec68ebbf927b0e43dcfd4bd3c7087acc9738ab3ce
description: To support large numbers of items in the Industries CPQ Cart, you can pass only the changed, or delta, items to the configuration rules and the pricing engine. Use the CPQ Configuration DeltaPrice and DeltaValidate custom settings.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Pricing and Validating Changed Items Only

To support large numbers of items in the Industries CPQ Cart, you can pass only the changed, or delta, items to the configuration rules and the pricing engine. Use the CPQ Configuration DeltaPrice and DeltaValidate custom settings.

For example, suppose there are five line items already present in the cart and then you add a sixth item to the cart. If the DeltaValidate setting is false and the DeltaPrice setting is false, Salesforce passes all six items to the rule engine to run configuration rules and passes all six items to the pricing engine as well.

To avoid passing large sets of items to the configuration rules and the pricing engine, set DeltaValidate to true and DeltaPrice to true. Instead of passing all six items to the configuration rules and pricing engine, Salesforce passes only the newly added item and the related items that might be affected by the new item. To get the related items, Salesforce preprocesses the rules and caches the Product IDs.

End users don't notice any difference in the final output. The performance improves when tested with orders that contain large numbers of items.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

For product bundles with more than 50 line items, you must set DeltaPrice and DeltaValidate to true.

DeltaPrice and DeltaValidate will not work when the product to add is already present as a line Item in the cart. The validation and pricing rules are based on product IDs so when running the validation or pricing for the added product, all the line Items with the same product IDs are considered.

1. On the Vlocity CMT Administration tab, click **CPQ Configuration Setup**.
2. In the DeltaPrice row, click ![Action icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cmtadmin_actionicon.jpg).
3. In the Value column, enter the appropriate value—true or false.
4. In the DeltaValidate row, click the **Action** icon.
5. In the Value column, enter the appropriate value—true or false.
6. Click **Save**.