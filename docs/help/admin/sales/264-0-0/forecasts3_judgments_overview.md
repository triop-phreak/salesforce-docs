---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e19872a976fa9afa3d94c0fe93d8201fb4ad099a0354e61ab67b0f2351fc9476
title: Manager Judgments in Pipeline Forecasts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts3_judgments_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts3_judgments_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abc87adcc19f67a88e64d5291678b4f786307b7fcb3a7ea37013edbefc9c9746
description: As a forecast manager, you assess your forecasts during each period and adjust the forecast as you receive new information and circumstances change. To create the most accurate forecast possible, apply your judgment about whether you consider an opportunity part of the forecast total. Applying your judgment as a forecast manager provides visibility into which deals you have the highest confidence to close and a more accurate picture of your forecast to managers above you in the hierarchy.
products:
  - Sales Cloud
release: "264"
---
# Manager Judgments in Pipeline Forecasts

As a forecast manager, you assess your forecasts during each period and adjust the forecast as you receive new information and circumstances change. To create the most accurate forecast possible, apply your judgment about whether you consider an opportunity part of the forecast total. Applying your judgment as a forecast manager provides visibility into which deals you have the highest confidence to close and a more accurate picture of your forecast to managers above you in the hierarchy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

Forecast managers can apply judgment to opportunities that their direct reports own. When reviewing the Commit forecast category rollup value, the total of the opportunities indicated as part of the forecast is shown.

- In single category rollups, the IN total is the total of any committed opportunities judged as IN that roll up through the forecast manager’s hierarchy.
- In cumulative category rollups, the IN value also includes Closed Won opportunities, because committed and closed won opportunities roll up into the Commit Forecast column. Judgment totals are available for the current forecast period.

## Opportunity Split Forecast Types

The forecast manager’s judgment applies to their percentage of the opportunity and rolls up through the forecast hierarchy. If manager judgments differ on an opportunity that’s split, higher-level managers in the hierarchy see Mixed in the rolled-up forecast. Mixed indicates that management owners aren’t aligned on whether the opportunity is considered part of the forecast. Mixed also shows when only some forecast managers in the split relationship have applied judgment, but not all.

## Multiple Active Forecast types

The forecast manager’s judgment applies at the opportunity level. If a forecast manager uses multiple forecast types when reviewing and working with their forecasts, their judgment for an opportunity applies to each type.

## Product Family Forecasts

For forecast types based on product family, the judged total is available on the overall product family row and not at the forecast period row.

## When Opportunities Move Between Forecast Categories

If an opportunity moves from one category to another, the judgment moves with it, assuming the forecast manager doesn’t also change.

- **[Apply Manager Judgment to Opportunities in Pipeline Forecast](https://help.salesforce.com/s/articleView?id=sales.forecasts3_judgments_apply.htm&release=264.0.0&type=5)**  
    To create the most accurate forecast possible, apply your judgment as a forecast manager about whether you consider a subordinate’s opportunity part of your forecast. Then you have the details about the total value of the opportunities when you review and adjust the total Commit forecast.
- **[Manager Judgment Deletions in Pipeline Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_judgments_deletions.htm&release=264.0.0&type=5)**  
    Review the scenarios that cause manager judgments to be deleted from opportunities in a pipeline forecast.
- **[Who Can Apply Manager Judgments in Pipeline Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_judgments_who.htm&release=264.0.0&type=5)**  
    Forecast judgments at the opportunity level provide an assessment about the opportunities that the forecast owner feels confident to close during the forecast period. Your system settings and your place in the forecast hierarchy determines if you can view and make judgments.

#### See Also

- [Who Can Adjust Pipeline Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_adjustments_who.htm&release=264.0.0&type=5 "Forecast adjustments at the rollup level provide an assessment about the tpta; sales that the forecast owner feels confident to close during the forecast period. Your system settings and your place in the forecast hierarchy determines if you can view and make adjustments.")
- [Apply Manager Judgment to Opportunities in Pipeline Forecast](https://help.salesforce.com/s/articleView?id=sales.forecasts3_judgments_apply.htm&release=264.0.0&type=5 "To create the most accurate forecast possible, apply your judgment as a forecast manager about whether you consider a subordinate’s opportunity part of your forecast. Then you have the details about the total value of the opportunities when you review and adjust the total Commit forecast.")