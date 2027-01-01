---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b1ae6eeeafb46a8f5ec10b2202807d363bc962bb2684328e3797d1607e802ce
title: Media Planning for Term-Based Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_term_based_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_term_based_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f3de1082e3ac195cb481fb29120cc4507d90f8e8f2fdf1182e8f81a2547de0b
description: Retail media networks often expand beyond traditional, impression-based advertising by offering supplemental services like analytics and measurement. Instead of standard cost-per-thousand-impressions (CPM) pricing, these networks sell these offerings as term-based products, such as 12-month subscriptions.
products:
  - Media
release: "264"
---
# Media Planning for Term-Based Products

Retail media networks often expand beyond traditional, impression-based advertising by offering supplemental services like analytics and measurement. Instead of standard cost-per-thousand-impressions (CPM) pricing, these networks sell these offerings as term-based products, such as 12-month subscriptions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

You can sell two types of subscription products in a media plan: term-based and date-based. The type you select determines how the subscription's duration is set—by a term length or by explicit start and end dates.

A term-based product is a product whose selling model type is term-defined. Media networks sell these products for a specific time period, or term. Term-based products are a good fit for renewable contracts and auto-renewal subscriptions. For a term-based subscription:

- The media plan has a start date but no end date.
- The subscription term is monthly, quarterly, semi-annual, or annual.
- The product's product selling model has a selling model type of term-defined.
- The system calculates the end date as the start date plus the subscription term.

A date-based subscription defines its duration by explicit start and end dates, and is a good fit for fixed-term campaigns and seasonal contracts. For a date-based subscription:

- The media plan has both a start date and an end date.
- The subscription term is empty.
- The duration is between two dates.

For a term-based subscription with a start date of 01/01/2026 and a subscription term of 12 months, the end date is empty, and the system calculates it as 12/31/2026. For a date-based subscription with a start date of 01/01/2026 and an end date of 03/31/2026, the subscription term is empty, and the duration is 90 days.

Term-based products require a billing frequency. The system derives the quote line item's billing frequency from the product selling model's pricing term unit, per this mapping:

 
| Pricing Term Unit | Billing Frequency |
| --- | --- |
| Months | Monthly |
| Quarterly | Quarterly |
| Semi-Annual | Semi-Annual |
| Years | Annual |

## Example: Add a Subscription Service Line to a Media Plan

A retail media network sells a consumption data subscription as a supplemental service. The media planner adds it to a media plan as a line item that runs for a 12-month term. The system bills the service one time a year.

 
| Field | Value |
| --- | --- |
| Product | Consumption Data Level 2 |
| Start Date | 01/01/2026 |
| End Date | 12/31/2026 (calculated from the start date and subscription term) |
| Subscription Term | 1 |
| Sales Price or Rate | $5,000 |
| Billing Frequency | Annual |
| Quantity | 1 |
| Total Price | $5,000 |

Because the product's selling model type is term-defined, the media plan stores the start date and the 12-month subscription term. The system calculates the end date as 12/31/2026. The system derives billing frequency of annual from the product selling model's pricing term unit. It bills $5,000 one time for the year.