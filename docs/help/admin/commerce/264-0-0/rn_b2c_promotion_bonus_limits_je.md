---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4b6a9a6d7047d2540a010ffdbba01a90fde8dbbf50e3a601c190ec8f1e39567
title: Promotion Bonus Product Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_promotion_bonus_limits_je.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_promotion_bonus_limits_je.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c5158cfe0e749f68472d192bbf354f2a20b881b36e2f12b65ed0de65f4ddbdd
description: Promotion bonus products are limited to a total of 50 product SKUs. Previously, you could set promotion bonus products to more than 50 SKUs.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Promotion Bonus Product Limits

Promotion bonus products are limited to a total of 50 product SKUs. Previously, you could set promotion bonus products to more than 50 SKUs.

Why: A promotion with more than 50 bonus product SKUs isn’t consistent with the XSD, and the promotion isn’t exported.

How: In Business Manager, configure your promotion with 50 or fewer bonus products SKUs. If the promotion contains bonus products that number more than 50 SKUs, an error message is displayed and the promotion isn’t saved.