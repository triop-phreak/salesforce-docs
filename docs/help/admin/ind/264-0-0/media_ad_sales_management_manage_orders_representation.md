---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbf42a26bf3ad46317d549db899198998b9f5f3592fa0757c8b0fffccd0cbe62
title: How Advertisement Campaign Information is Managed in Orders with Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_manage_orders_representation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_orders_representation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04c1402ad5c35263bcc3de49c02773a08cce8fc7450be0a9beebd875ed0a776f
description: Familiarize yourself with how information from media plans are moved to orders when media plans are converted to orders.
products:
  - Media
release: "264"
---
# How Advertisement Campaign Information is Managed in Orders with Advertising Sales Management

Familiarize yourself with how information from media plans are moved to orders when media plans are converted to orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

When a media plan is converted to an order, Order Product records and Ad Order Line records are created for each ad placement and service of the media plan. The Order Product records contain the pricing information of the ad placements and services. The ad order lines contain ad placement and service information such as:

- Requested start and end dates
- Revised price
- Pricing model
- Budget or impressions

The ad order lines are related with a set of records based on the configuration of the ad placement and services of the media plan. The information in these related records are copied from their corresponding records of the media plan's ad quote lines. Here's the list of related Ad Order Line records and their corresponding Ad Quote Line records:

 
| Related Ad Oder Line Records | Corresponding Ad Quote Line Records |
| --- | --- |
| Ad order item delivery schedule | Ad quote line delivery schedule |
| Ad order item delivery frequency | Ad quote line delivery frequency |
| Ad order line hiatus | Ad quote line hiatus |
| Ad order line target value | Ad quote line target value |
| Ad order line target expression | Ad quote line target expression |
| Ad order item ad space spec | Ad quote line ad space spec |
| Ad order item creative size type | Ad quote line creative size type |

#### See Also

- [_Salesforce Help_: Orders in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.qocal_manage_orders_in_revenue_lifecycle_management.htm&language=en_US)