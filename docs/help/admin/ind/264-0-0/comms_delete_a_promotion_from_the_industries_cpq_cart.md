---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95c96e8f6d8dacedbec30ccb8e5a523e3732156052829c27ca5a4d3c75d72b9b
title: Delete a Promotion from the Industries CPQ Cart
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_delete_a_promotion_from_the_industries_cpq_cart.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_delete_a_promotion_from_the_industries_cpq_cart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbc0cd8317d36737ebddc63227cde286e98616c1e20966df339b221f0bfe5d5b
description: You can delete a promotion and its products, or you can delete only the promotion.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Delete a Promotion from the Industries CPQ Cart

You can delete a promotion and its products, or you can delete only the promotion.

A deep delete removes the promotion and its changes along with the products pertaining to the promotion. This is the default setting for DeleteServices.

When you delete the promotion, it only deletes the promotion and its changes (discounts and cardinality). The products that the promotion applies to remain in the cart. To change the delete to a shallow delete, edit the DeleteServices setting.

When you have applied more than one promotion to a bundle in the cart, you must have shallow delete enabled. Then you can delete each promotion individually. If deep delete is enabled, you cannot delete multiple promotions applied to one bundle of products.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note Deleting or canceling a promotion from the cart doesn't remove attribute overrides on associated line items

1. To see the promotions you have added to the cart, click the PROMOTIONS tab.
2. Click **Delete** next to the promotion that you want to delete.
3. When prompted, click **Delete** again.