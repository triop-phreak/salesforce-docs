---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1f4d2aa4c41d9dfdf871399ea2533455bc3622e73dedf236823916e2fd33815
title: Considerations and Limits for Insurance Surcharges
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_surcharges_considerations_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_surcharges_considerations_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0addaad2d7587ed179013bd648ea8bdebb065a0107643ec5123c4ccdeaa0eaad
description: Review system limits, sequencing considerations, and behavioral constraints before you configure surcharges for your insurance products.
products:
  - Insurance
release: "264"
---
# Considerations and Limits for Insurance Surcharges

Review system limits, sequencing considerations, and behavioral constraints before you configure surcharges for your insurance products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Digital Insurance.</td></tr></tbody></table>

## Surcharge Limits

  
| Limit | Value | Notes |
| --- | --- | --- |
| Maximum taxes per quote line item | 5 | Configurable through org values |
| Maximum fees per quote line item | 5 | Configurable through org values |
| Maximum records per quote (including taxes, fees, attributes, and relationships) | 10,000 | Hard system limit |

## Sequencing Considerations

- Assign sequence numbers to all the product surcharge records. If you don't set a sequence number, the system processes the surcharges in an undefined order.
- Make sure that a sequence number is unique for a surcharge-product pair.

## Edit and Delete Restrictions

**Surcharge records**

- You can update only the Effective To Date of a surcharge after you link the surcharge to a product.
- You can't delete a surcharge when product surcharge records reference it.

**Product Surcharge records**

- You can update only the Effective To Date after you create a product surcharge.
- You can't delete a product surcharge when a quote item tax item, insurance policy surcharge, or quote line price adjustment record references it.

## Calculation Considerations

- Surcharge calculation runs after the rating procedure determines the base premium.
- To skip tax calculation for specific quotes, include the additional field SkipCalculateTax with the value true in your quote or product rating API request. To skip fee calculation, include the additional field SkipCalculateFee with the value true.