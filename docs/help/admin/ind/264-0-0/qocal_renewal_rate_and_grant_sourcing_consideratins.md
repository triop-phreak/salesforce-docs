---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8545d76c61408bff2db68edeee137f7a8c19eeb18f248543ea9ade4803b16dc
title: Renewal Rate and Grant Sourcing Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_renewal_rate_and_grant_sourcing_consideratins.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_renewal_rate_and_grant_sourcing_consideratins.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e834ccae112e649aeea3e919a0ffb7153a91cdf2a72ec87fbb81d37e405c2139
description: Review these behaviors before renewing usage-based assets.
products:
  - Revenue Cloud
release: "264"
---
# Renewal Rate and Grant Sourcing Considerations

Review these behaviors before renewing usage-based assets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

- Asset-level configuration: Set Pricing Source separately on each asset. There isn't an org-wide default for retaining negotiated rates and grants.
- Last-transaction values: When Pricing Source is Last Transaction, renewal quotes use the negotiated rates and original sold grant quantities recorded for the asset.
- Catalog values: When Pricing Source is blank or uses catalog pricing, renewal quotes use active catalog rates and grants.
- Per-resource fallback: If an asset doesn't contain a rate or grant for a usage resource, the renewal quote uses the active catalog value for only that resource.
- Commitment products: Selected usage resources retain their negotiated values. Optional resources added during renewal use active catalog values.
- Ramp products: Each segment uses the asset values that are effective for its dates. Segments beyond the asset's final segment use the last active rates and grants.