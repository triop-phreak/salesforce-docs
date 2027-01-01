---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 297fd65fd0842fc89b8908ba84fc4ac1dfde1367e379e02051ac0e7b49d54052
title: More Consistent Error Handling for Shop API DELETE Resources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_3_w7025748_ocapi_delete_resource_behavior_as.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_3_w7025748_ocapi_delete_resource_behavior_as.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b43d88eee4d597debcd88554b10742e90904bd36aed8901ca16e9c1d99b43f30
description: Calling certain Shop API DELETE resources on a nonexistent record ID now returns HTTP 404 (ProductItemNotFoundException) instead of HTTP 204 (Success) with a debug log entry. This behavior is more consistent with the overall pattern.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# More Consistent Error Handling for Shop API DELETE Resources

Calling certain Shop API DELETE resources on a nonexistent record ID now returns HTTP 404 (ProductItemNotFoundException) instead of HTTP 204 (Success) with a debug log entry. This behavior is more consistent with the overall pattern.

Where: These resources are affected:

- `DELETE /baskets/{basket_id}` with unknown basket\_id
- `DELETE /baskets/{basket_id}/items/{item_id}` with unknown item\_id
- `DELETE /baskets/{basket_id}/payment_instruments/{payment_instrument_id}` with unknown payment\_instrument\_id
- `DELETE /orders/{order_id}/payment_instruments/{payment_instrument_id}` with unknown payment\_instrument\_id