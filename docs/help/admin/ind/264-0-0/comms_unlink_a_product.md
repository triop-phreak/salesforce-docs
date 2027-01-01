---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03506725a1947accf3dbd691809edb752fab3eaddaefc3b1ce130061eb17b826
title: Unlink a Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_unlink_a_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_unlink_a_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abacb489dc3c665ef7ba923773bc27205c557112f91b5867b18ef349f8dcc6a8
description: Remove a link between a source product and a related product when the dependency no longer applies.
products:
  - Media Cloud
release: "264"
---
# Unlink a Product

Remove a link between a source product and a related product when the dependency no longer applies.

For a new quote or order, you can unlink products that are in the same cart.

1. Find the source product, and then select **Manage Links**.
2. Deselect the products to unlink.
3. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note When you unlink a product, the product's status depends on whether the rule is mandatory or optional.

- If the rule is mandatory (minimum set to 1 or higher) and unlinking leaves the dependency unmet, the source product shows the Missing Links status, and Salesforce blocks the quote or order until you resolve the dependency.
- If the rule is optional (minimum set to 0), the source product shows the Not linked status, which doesn't block the quote or order.