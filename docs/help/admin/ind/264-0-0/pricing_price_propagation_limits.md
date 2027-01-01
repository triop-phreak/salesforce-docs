---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1711e1ffffdd010d1bbeb2b20ba9996e52486117acb1bdf6ba84a90fc37ae82a
title: Price Propagation Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_price_propagation_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_price_propagation_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2dce1f2633527f86f810458b788fa9bc17078142645a1f5a0211b968b0c72fe1
description: "Before adding the Price Propagation element to your pricing procedure, keep these points in mind:"
products:
  - Revenue Cloud
release: "264"
---
# Price Propagation Limits

Before adding the Price Propagation element to your pricing procedure, keep these points in mind:

- You can add only one Price Propagation element per pricing procedure.
- The Price Propagation element is not compatible with Derived Pricing, Map Line Item, and Promotions elements. Do not include these elements in the same pricing procedure.
- The Price Propagation element is not supported inside a list group.
- If delta pricing is enabled, copy the net unit price value before the propagation element runs and save it in a separate tag. Use the tag in your propagation table and formulas.
- Do not use the propagation element in pricing procedures for amend, renew, or cancel transactions. Doing so may result in inaccurate pricing.
- Do not use the propagation element as a substitute for formula or aggregate elements. It is designed for specific roll-up logic and behaves differently than standard calculation elements.
- Deselecting **Enable Propagation** doesn't delete the propagation configuration. The settings remain in the Pricing Setting JSON to prevent data loss if you re-enable the feature. To reset the configuration, remove the Pricing Setting element and add it again.