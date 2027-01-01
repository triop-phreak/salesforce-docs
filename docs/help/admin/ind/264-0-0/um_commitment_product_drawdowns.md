---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72824a5cfa5bd1527004dba508dc4007c2ca5f1c440ceeca0f679d7a3d1d0580
title: Commitment Product Drawdowns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_commitment_product_drawdowns.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_commitment_product_drawdowns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68ff94b323474b9694f3505e8fef4492c19b4e5b2677cdabb37228f0eb2c2e0f
description: In a commitment product, the customer commits to consuming a specific quantity, token amount, or monetary spend in exchange for discounted rates. Commitments are applied by associating the commitment product with an anchor product.
products:
  - Revenue Cloud
release: "264"
---
# Commitment Product Drawdowns

In a commitment product, the customer commits to consuming a specific quantity, token amount, or monetary spend in exchange for discounted rates. Commitments are applied by associating the commitment product with an anchor product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Billing license</a></td></tr></tbody></table>

For commitment-based products, Consumption Management monitors usage relative to the customer’s committed limit rather than deducting consumption from an asset’s wallet balance. Until the customer hasn’t consumed beyond the committed amount, unit, or tokens, the discounted commitment rate applies.

When the customer consumes over the commitment or if the commitment period expires, Consumption Management evaluates the configured policies to determine whether to resume the standard anchor rate, or to keep the discounted rate for the remainder of the billing term.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example A customer purchases a QuantumBit Database anchor product with the standard catalog rate of $10 per GB for DB storage. The customer then commits to consuming 1,000 GB that provides them a 20% discount, lowering the rate to $8 per GB. As DB storage is consumed, Consumption Management performs a drawdown against the 1,000-GB committed limit, rating usage at the discounted $8 price. If usage exceeds 1,000 GB, the resulting overage is billed at either the standard $10 anchor rate or the discounted $8 rate, depending on the defined expiration and commitment policies.