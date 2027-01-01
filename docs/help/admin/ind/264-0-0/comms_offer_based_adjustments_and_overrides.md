---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f130d2506c808551b719a77b40dd98c547ca093ebf22b84c80f9b0a4ff8032a
title: Offer-Based Adjustments and Overrides in the Product Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_offer_based_adjustments_and_overrides.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_offer_based_adjustments_and_overrides.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e81a5e239e1e519afc634a832147c85322fa6b25ce930af5f36009249a992708
description: You can add, update, or delete an offer-based adjustment or an override for a simple product in the context of its parent or parent hierarchy.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Offer-Based Adjustments and Overrides in the Product Designer

You can add, update, or delete an offer-based adjustment or an override for a simple product in the context of its parent or parent hierarchy.

The page shows you all the parent and grandparent offers up to the top-level offer to which the simple product belongs. A summary of adjustments and overrides defined in the context of an Offer or Promotion appears in a single list.

You can use custom filters to search rows in the Promotions/Offer Adjustment and Override list and then select an existing price list (PL), parent PL, or child PL. You can also create one-time and recurring adjustments or overrides in absolute amounts for overrides, and percentage and absolute amounts for adjustments. You can update or delete an adjustment or override price list entries (PLE) except for the PL name.

The system automatically detects the configuration for pricing:

- Time Plan and Time Policy for recurring adjustments and overrides.
- Pricing variables. If multiple pricing variables are found, they are displayed so you can select one.
- Pricing elements. If no pricing elements are found, a new pricing element is created. If duplicate pricing elements are found, they are displayed so you can select one.

You can also find and select qualification context rules.