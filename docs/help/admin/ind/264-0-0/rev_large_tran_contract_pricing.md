---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e603af7bf7ed252cb1da3606ab335517dd51c4fa71f2369cb07d08c11bc3331
title: Contract Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_large_tran_contract_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_contract_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5629fceeba750d803793dfeea2e6b51e4cae3ae358f6d688632320463c61175
description: Revenue Cloud applies contract pricing when you create quotes or orders. This table outlines how contract pricing behaves for large transactions.
products:
  - Revenue Cloud
release: "264"
---
# Contract Pricing

Revenue Cloud applies contract pricing when you create quotes or orders. This table outlines how contract pricing behaves for large transactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

  
| Contract Pricing Element | Standard Transactions (1–1,000 lines) | Large Transactions (1,001–15,000 lines) |
| --- | --- | --- |
| Header-level evaluation | Evaluated | Evaluated |
| Line-level evaluation | Evaluated | Not evaluated |
| Attribute-based price adjustment schedules | Applied | Applied |
| Volume-based price adjustment schedules | Applied | Not applied |

Volume-based pricing for large transactions:

Define price adjustment tiers directly on the contract item price record instead of using volume-based price adjustment schedules. This ensures that volume-based discounts apply correctly for large transactions.