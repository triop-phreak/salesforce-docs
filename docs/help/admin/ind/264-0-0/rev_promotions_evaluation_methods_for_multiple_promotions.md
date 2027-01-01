---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 472872645a3b67a722debe78573467fb88920e1c2a4c32c04e304e35bc462a1e
title: Evaluation Methods for Multiple Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_promotions_evaluation_methods_for_multiple_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_promotions_evaluation_methods_for_multiple_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef98a6eb72cbf4bf8fbdd85b4d405a2821a784fb7c6cf4f09e584b6f89e723ab
description: Learn how the evaluation method determines which promotions apply when more than one is eligible for the same line.
products:
  - Revenue Cloud
release: "264"
---
# Evaluation Methods for Multiple Promotions

Learn how the evaluation method determines which promotions apply when more than one is eligible for the same line.

- Stacked: Revenue Cloud calculates each promotion's discount independently and then aggregates them.
- First Eligible Promotion: Revenue Cloud calculates the discount only for the first eligible promotion, based on priority.

To apply multiple promotions to the same product line (stacked promotions), set the evaluation method to Stacked. Set the evaluation method in [Configure How to Handle Multiple Promotions](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_select_evaluation_method.htm&language=en_US).