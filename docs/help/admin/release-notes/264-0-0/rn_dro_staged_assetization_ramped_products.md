---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0eb41839d607ed05cb91290e2bd0589166ab39ae35687e49181d38d2090ea22
title: Eliminate Fulfillment Delays by Using Staged Assetization for Ramped Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_dro_staged_assetization_ramped_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_dro_staged_assetization_ramped_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51945e6fb2664adfa3e94bdf3908dc42dbbc695ebb810f2533af3198e2d46fce
description: Assetize ramped products during fulfillment plan execution instead of waiting for the plan to complete. Asset creation stays aligned with how you deliver and recognize revenue on multiyear deals. The Staged Assetize step supports both order line item and fulfillment order line item sources of ramped products. Fulfill ramped products with the same flexibility as standard products.
products:
  - Cross Cloud
release: "264"
---
# Eliminate Fulfillment Delays by Using Staged Assetization for Ramped Products

Assetize ramped products during fulfillment plan execution instead of waiting for the plan to complete. Asset creation stays aligned with how you deliver and recognize revenue on multiyear deals. The Staged Assetize step supports both order line item and fulfillment order line item sources of ramped products. Fulfill ramped products with the same flexibility as standard products.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Advanced license.

**How:** Add a Staged Assetize step to your Fulfillment Step Definition Group, and select the products to assetize. When you submit the order, Dynamic Revenue Orchestrator uses the product's ramp segments as source line items to create assets and asset state periods during execution.

#### See Also

- [_Salesforce Help_: Staged Assetize Step (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=ind.dro_staged_assetize_step.htm&language=en_US)