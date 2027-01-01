---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bd5e2cc41132a08e8122af04640818262a689faef680d1d0a482824305c4ef8
title: Buckets and Drawdowns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_buckets_and_drawdowns.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_buckets_and_drawdowns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 405273502616a3419aec32bebd3ed87a2dd06ffb012ed45190a4d94abfe9e0e5
description: A bucket acts as a digital wallet that holds a customer's available grants or entitlements. Consumption Management creates usage entitlement buckets after the product is sold and assetized. When usage summaries are created, Consumption Management performs a drawdown to deduct the consumed units from these buckets. If the usage exceeds the available bucket balance, the remaining quantity is accounted as overage.
products:
  - Revenue Cloud
release: "264"
---
# Buckets and Drawdowns

A bucket acts as a digital wallet that holds a customer's available grants or entitlements. Consumption Management creates usage entitlement buckets after the product is sold and assetized. When usage summaries are created, Consumption Management performs a drawdown to deduct the consumed units from these buckets. If the usage exceeds the available bucket balance, the remaining quantity is accounted as overage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Billing license</a></td></tr></tbody></table>

## Usage Entitlement Bucket Balance-Related Fields

The Usage Entitlement Bucket object provides these fields to help you track available balances.

 
| Field | Description |
| --- | --- |
| Total As of Balance | Aggregated total of all grants available as of the current date. |
| Bucket Balance | Balance available at an individual (child) bucket level. |
| Total Provisional Balance | Aggregated balance used during daily rating to reflect in-progress drawdowns. |
| Provisional Balance | Temporary balance at the individual bucket level while the daily rating is in progress. |

## Parent and Child Buckets

The parent bucket represents the combined total balance of a specific resource across the binding target, which can be an account, an anchor asset, a contract, or a custom object. Child buckets represent the actual specific grants tied to an individual grant action, such as a new purchase, a grant renewal, a grant refresh, or grant rollover, or an amendment.

## Drawdown Orders

If a customer has multiple child buckets for the same resource, you must define the order of buckets that consumption management uses for drawdown. Use the Drawdown Order field in the associated Product Usage Grant record. The field provides these valid values.

- Expiring First—draws from the bucket that is closest to its expiration date. This is the default value.
- Granted First—draws from the oldest bucket, based on the earliest start date.
- Granted Last—draws from the newest bucket, based on the most recent start date.

## How to Determine the Resulting Bucket Balance

To determine the expected bucket balance after the consumption is processed, evaluate the bucket balance before usage, the consumption date, and any active lifecycle changes like amendments, renewals, or cancellations. You must also account for the quantity being rated and the balance status—provisional or finalized. The resulting balance reflects the net remaining grants after the drawdown is applied.

- **[Anchor Product Drawdowns](https://help.salesforce.com/s/articleView?id=ind.um_anchor_product_drawdowns.htm&release=264.0.0&type=5)**  
    An anchor product is the base purchase, such as a basic mobile plan that offers 4,000 text messages. When this anchor product is sold, the initial entitlement of 4,000 text messages is granted and is placed into a child bucket.
- **[Pack Product Drawdowns](https://help.salesforce.com/s/articleView?id=ind.um_pack_product_drawdowns.htm&release=264.0.0&type=5)**  
    Pack products are add-ons purchases that supplement an existing anchor product, such as adding a temporary international roaming pack or extra data.
- **[Commitment Product Drawdowns](https://help.salesforce.com/s/articleView?id=ind.um_commitment_product_drawdowns.htm&release=264.0.0&type=5)**  
    In a commitment product, the customer commits to consuming a specific quantity, token amount, or monetary spend in exchange for discounted rates. Commitments are applied by associating the commitment product with an anchor product.
- **[Token Commitment Drawdowns](https://help.salesforce.com/s/articleView?id=ind.um_token_commitment_drawdowns.htm&release=264.0.0&type=5)**  
    The consumption process for token commitments uses a two-step rating procedure. The process in the first step converts usage to tokens, and then in the second step, tokens to currency.
- **[Token Commitment Drawdown Use Cases](https://help.salesforce.com/s/articleView?id=ind.um_token_committment_drawdown_use_cases.htm&release=264.0.0&type=5)**  
    The relationship between commitments and anchors, and how their consumption is processed varies depending on the binding target and the number of active products.
- **[Consumption Proration Calculations](https://help.salesforce.com/s/articleView?id=ind.um_consumption_proration_calculations.htm&release=264.0.0&type=5)**  
    Proration is used to ensure that customers are only billed or granted resources for the fraction of a billing period that a product was active. Consumption Management uses a proration engine that performs the calculation and provides accurate billing.