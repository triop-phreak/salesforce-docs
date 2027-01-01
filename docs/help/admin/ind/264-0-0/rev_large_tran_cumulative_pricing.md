---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa3c1d82fb488a93a05375f4d96e9de42b7fffc888fef244478e5e8ae0ec3c3b
title: Cumulative Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_large_tran_cumulative_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_cumulative_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0aa292f73e55f54a11b827d60bf67f7748b23f9ec6a4284e323b43f7a2c35bf3
description: Cumulative pricing evaluates tier discounts across related lines. This table outlines how evaluation order differs between standard and large transactions.
products:
  - Revenue Cloud
release: "264"
---
# Cumulative Pricing

Cumulative pricing evaluates tier discounts across related lines. This table outlines how evaluation order differs between standard and large transactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

  
| Aspect | Standard Transactions (1–1,000 lines) | Large Transactions (1,001–15,000 lines) |
| --- | --- | --- |
| Evaluation order | Revenue Settings sequencing | Sort Order field on quote line items and order items |
| Setup requirement | Automatic | Assign Sort Order values |

To ensure consistent sequencing, assign Sort Order values to all quote line items and order items when creating large transactions. Use incremental values (for example, 10, 20, 30) for future line insertions.

When a pricing contract is used for a transaction, all changes to the lines are counted against the transaction limit. This is a known limitation.