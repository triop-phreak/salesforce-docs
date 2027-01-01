---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7681b5a87543ff5876057ab7fda1569ba497b40613131aeffd31c249ffcf4500
title: Retain Negotiated Rates and Grants on Renewal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_retain_negotiated_rates_and_grants_on_renewal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_retain_negotiated_rates_and_grants_on_renewal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0df89a588e77db0ea541e168d22c54e1f0840b338294de13dee6de0d549056f
description: To keep a customer's negotiated usage terms on a renewal quote, set the asset's Pricing Source to Last Transaction before renewal. This configuration applies separately to each asset. If Pricing Source is blank or uses catalog pricing, the renewal quote uses active catalog rates and grants.
products:
  - Revenue Cloud
release: "264"
---
# Retain Negotiated Rates and Grants on Renewal

To keep a customer's negotiated usage terms on a renewal quote, set the asset's Pricing Source to Last Transaction before renewal. This configuration applies separately to each asset. If Pricing Source is blank or uses catalog pricing, the renewal quote uses active catalog rates and grants.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Setting Pricing Source to **Last Transaction** also carries over the product's price from the last transaction, not just the usage terms.

The renewal quote uses the terms recorded for the asset's last activated transaction. Grant sourcing uses the original sold grant quantity for the new term, not the customer's remaining or unconsumed grant balance. If a usage resource doesn't have an asset-level rate or grant, the renewal quote uses the active catalog value for that resource.

Rate and grant retention applies to auto, on-time, early, and late renewals for supported usage-based products.

Anchor, pack, and commitment products

The renewal quote carries forward the asset's negotiated rates and grants. Pack resources rebind to the renewed anchor product.

Commitment products

The renewal quote carries forward selected usage resources and their negotiated values. Optional resources added during renewal use active catalog values.

Ramp products

Each renewal segment uses the asset values that are effective for the segment's dates. A segment that extends beyond the asset's final segment uses the last active rates and grants.