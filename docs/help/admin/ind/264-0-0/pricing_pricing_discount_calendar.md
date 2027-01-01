---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d434ee19e8b3702b5f4aff8cb50ce946de6109efbd1ac050e06c4b0d4db6a702
title: Pricing Discount Calendar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_pricing_discount_calendar.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_discount_calendar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a02ec59f2c0ef80bcbeea292fa016fd86ac8c5fc05d1d67a21390d382083c2d
description: Pricing analysts can easily see and understand the diverse discounts associated with a product through the pricing discount calendar.
products:
  - Revenue Cloud
release: "264"
---
# Pricing Discount Calendar

Pricing analysts can easily see and understand the diverse discounts associated with a product through the pricing discount calendar.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

The Pricing Discount calendar shows all the applied price adjustment schedule types for a product and the range of discounts over different dates. To better analyze this information, users can group discounts based on their respective schedule types, such as Volume, Attribute, and Bundle. They can also search for a particular schedule type by using available filters.

To help you easily identify their date range and status, pricing discounts are color-coded. Green indicates that the pricing discount applied is a volume-based discount, Red indicates an attribute-based discount, and Blue indicates that the pricing discount applied is a bundle-based discount.

The calendar is available from the product record in the Price Management app and requires either the Salesforce Pricing Design Time User or Salesforce Pricing Run Time User permission.

## How to Use the Pricing Discount Calendar?

There are various options available to view specific discounts for a product.

  
| COMPONENT | HOW IT HELPS | HOW TO USE IT |
| --- | --- | --- |
| Today | View the calendar from the current date. | If you’re on a viewing period in the future or in the past, click **Today** to view the discounts for the current date. |
| Start Date | Select the date that you want to view the calendar from. | To view discounts applied to a product for a specific period, select the start date. |
| Period | Select the date range of the calendar. Use ![Period icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_slide_icon.png)to change the dates on the calendar for the date range that you selected.  | To view discounts for a specific date range, for example, a month, select Month from the dropdown. |
| Group By | Select how you want the discounts grouped. | To group pricing discounts based on the price adjustment schedule, select **Schedule Type**. |
| Filter | Use filters to find a specific pricing discount applied to your product. | Use filters to find discounts based on the schedule type, the selling model type, and the pricing term unit. |
| Refresh | Refresh the calendar after you add a discount or price adjustment method against a product to see it on the calendar. | For example, if you can’t find a discount that another user created while you were viewing the calendar, refresh the calendar. |