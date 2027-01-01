---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f69fe79c148b4bff7df1c515adc1f319d149944c21b5eec85d7597a91dd80752
title: Schedule and Product Date Forecasts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts3_understanding_forecast_date_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts3_understanding_forecast_date_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54ceb8974360480d820f88b944e10b5ff2b4e81c0b82bbb774fc586cf847bfa9
description: Base forecasts on schedule and product dates to reflect your business model. Schedule and product date forecasts are available in Lightning Experience only.
products:
  - Sales Cloud
release: "264"
---
# Schedule and Product Date Forecasts

Base forecasts on schedule and product dates to reflect your business model. Schedule and product date forecasts are available in Lightning Experience only.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

## How Schedule Date Forecasts Differ from Close Date Forecasts

When you forecast by schedule date, Salesforce uses the values from a product schedule’s Date field and its Revenue, Quantity, or custom measure field to calculate forecasts.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_example.png)

Example A $12,000 opportunity has a close date of June 30, 2018, with $1,000 revenue scheduled monthly.

- If you forecast by close date, forecasts for the month of June include $12,000 for the opportunity.
- If you forecast by schedule date, forecasts for the month of June include $1,000 for the opportunity.

## How Product Date Forecasts Differ from Close Date Forecasts

When you forecast by product date, Salesforce uses the values from each opportunity product’s Date field and its Total Price, Quantity, or custom measure field to calculate forecasts.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_example.png)

Example A $10,000 opportunity has a close date of June 30, 2018 and two products: laptops for $4,000 and desktops for $6,000. The $4,000 product date is June 30, 2018. The $6,000 product date is May 31, 2018.

- If you forecast by close date, forecasts for the month of May don’t include an amount for this opportunity. Forecasts for the month of June include $10,000 for this opportunity.
- If you forecast by product date, forecasts for the month of May include $6,000 for this opportunity. Forecasts for the month of June include $4,000 for this opportunity.

## Amounts on the Forecasts Page

When you forecast by schedule or product date, the Forecasted Amount column in the opportunity list shows the amounts that contribute to forecasts, not the overall opportunity amounts.

## Forecasting Reports

When you forecast by schedule or product date, custom report types with Forecasting Items as the primary object show the schedule-date and product-date forecast values.