---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3aecc83b597b4057005ace1ae14bf6cf044edb8225b22941a41aeb8125f6055
title: Delta Pricing Accelerates Recalculations in Carts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_comms_accelerate_cart_performance_delta_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_accelerate_cart_performance_delta_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e155e6058008a33759a0d0490d5ad045d30879e2fe9b8ac6fc77de511b6fddfd
description: Reprice large carts more efficiently with delta pricing, extended to support carts in addition to quotes and orders. When you update a cart, the system recalculates pricing only for the changed cart line items and their dependent lines rather than repricing the entire cart. This optimization significantly reduces response times for large carts with many line items and complex pricing configurations.
products:
  - Cross Cloud
release: "264"
---
# Delta Pricing Accelerates Recalculations in Carts

Reprice large carts more efficiently with delta pricing, extended to support carts in addition to quotes and orders. When you update a cart, the system recalculates pricing only for the changed cart line items and their dependent lines rather than repricing the entire cart. This optimization significantly reduces response times for large carts with many line items and complex pricing configurations.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Communications Cloud Advanced.

#### See Also

- [_Salesforce Help:_ Set Up Delta Pricing](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_delta_pricing.htm&language=en_US)