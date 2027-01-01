---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d23a4da8e6afdeda97d1b7554ee5de4b5defe4eef953a7d90128a2867bcde4f6
title: Adjustments in Pipeline Forecasts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts3_adjustments_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts3_adjustments_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb7116fd187df4520ff9a0fd81d72f4d88b3e65b99972acc81f923a640b8dfa4
description: A forecast adjustment indicates an assessment about the sales value that a forecast manager or sales rep feels confident of closing during of the forecast period. Adjusting Best Case and Commit forecasts values is a way to accurately gauge where a sales team is on their path to hitting its sales numbers. An adjustment doesn’t change the underlying gross rollup and doesn’t appear in reports. It just adds a layer of detail to a forecast.
products:
  - Sales Cloud
release: "264"
---
# Adjustments in Pipeline Forecasts

A forecast adjustment indicates an assessment about the sales value that a forecast manager or sales rep feels confident of closing during of the forecast period. Adjusting Best Case and Commit forecasts values is a way to accurately gauge where a sales team is on their path to hitting its sales numbers. An adjustment doesn’t change the underlying gross rollup and doesn’t appear in reports. It just adds a layer of detail to a forecast.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

For more accuracy and clarity, managers can indicate which opportunities are part of their committed, adjusted forecast by applying their own judgment to the opportunities in the forecast. See [Manager Judgments in Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_judgments_overview.htm&release=264.0.0&type=5 "As a forecast manager, you assess your forecasts during each period and adjust the forecast as you receive new information and circumstances change. To create the most accurate forecast possible, apply your judgment about whether you consider an opportunity part of the forecast total. Applying your judgment as a forecast manager provides visibility into which deals you have the highest confidence to close and a more accurate picture of your forecast to managers above you in the hierarchy.") for details.

Your Salesforce admin can enable forecast managers to adjust subordinates’ and child territory forecasts, enable all forecast users to adjust their own forecasts (including territory forecasts they own), or both.

Depending on your system settings, forecast managers can:

- Adjust their own Best Case and Commit forecasts and the forecasts of subordinates one level below them in the forecast hierarchy. The Salesforce mobile app supports owner adjustments only.
- Adjust forecasts that don’t include adjustments and forecasts that include adjustments made by someone else on their opportunity team.
- View adjustments that subordinates make at every level below them in the forecast hierarchy. Adjustments made to their subordinates’ forecasts roll up into their own forecasts. For example, let’s say you’re a sales manager who adjusted the forecast of one of your sales reps down from $2,000 to $1,500. Your vice president, who’s your forecast manager, sees $1,500 when viewing your forecast, along with an icon indicating that the forecast contains an adjustment. The vice president can decide to adjust it back to $2,000.

Any adjustments that the managers make to subordinates’ forecasts from their own forecast page don’t appear on the subordinate’s forecasts page. Instead, the managers see that subordinate’s forecasts and any adjustments that the subordinates made to their own forecasts or forecasts of their subordinates.

For example, let’s say you’re a vice president of sales. On your own forecasts page, you see a July Best Case forecast of $1,250 (including a $50 adjustment that you made) for one of your first-level subordinates, a sales manager. However, when you view the sales manager’s forecasts page, the July Best Case forecast is $1,200, because it doesn’t include your adjustment. If a manager and a subordinate adjust the same forecast, only the manager’s adjustment rolls up the forecast hierarchy.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_note.png)

Note While you’re viewing a forecasts page, your subordinates can be adjusting their own forecasts or editing related opportunities. Or you can adjust one of your subordinates’ forecasts from your own page. All these events change forecasts. To view the most recent forecasts, click **Refresh**. In Lightning Experience, a timestamp shows the date and time when the forecasts page was refreshed. In-progress data updates aren’t indicated.

## Adjustment Details

Your Salesforce admin can configure adjustments to show only in a window when you hover over a forecast cell, or to break out adjustment amounts into separate columns.

If Salesforce is configured to show adjustments when hovering over the cell, you see one forecast value per row for each category shown in the forecast summary. That value represents the last adjusted value for that category. If the cell includes a ![Yellow triangle icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/sales_pipe_visibility/images/forecasts3/forecast_adjustment_icon_sfx.png) icon, the forecast value includes an adjustment. Hover over the cell to review these details.

- The original forecast value before any adjustments were made.
- The adjusted value from your team (seen by forecast managers only).
- Your total Closed + IN judgments, if manager judgments are enabled (seen by forecast managers only)
- Any notes that you entered about adjustments that you made.

If Salesforce is configured to break out adjustments into separate columns, expand an adjustable forecast category to see the following forecast values.

- The original forecast value before any adjustments were made.
- Your team’s adjustments (if owner adjustments are enabled and you’re a forecast manager).

If a value in any column includes an adjustment, the cell includes a ![Yellow triangle icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/sales_pipe_visibility/images/forecasts3/forecast_adjustment_icon_sfx.png) icon. Your adjustments are shown in the My <category> column, for example, My Commit. To see these details, hover over the cell.

- Your total Closed + IN judgments, if manager judgments are enabled (seen by forecast managers only)
- Any notes that you entered about adjustments that you made.

To see the details about team adjustments, go to your direct report’s forecast view.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_note.png)

Note If there are changes in the last 7 days, you can also see the details about those changes when hovering over the cell. However, the ![Yellow triangle icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/sales_pipe_visibility/images/forecasts3/forecast_adjustment_icon_sfx.png) icon doesn’t indicate those types of changes.

## Adjustments and Multiple Active Forecast Types

If multiple forecast types are active, each forecast type maintains separate adjustments. For example, if opportunity revenue and quantity forecasts are enabled, you can adjust forecasts for each type. However, adjustments made in the opportunity revenue-based forecast aren’t shown as adjustments in any other forecast type. So if you adjust an opportunity revenue forecast from $100,000 to $90,000, and then switch your forecast view, you don’t see an equivalent adjustment value in the opportunity quantity forecast. If you change the forecast view back to the opportunity revenue forecast, you see your adjustment of $90,000.

## Adjustments and Product Family Forecasts

If you use product family forecasts, you can’t adjust your own product family forecasts in Salesforce Classic. If users adjust their product family forecasts in Lightning Experience, not every total in the Salesforce Classic forecasts grid reflects the adjustments.

## Adjustments When Opportunities Move Between Forecast Categories

When an opportunity moves from one forecast category to another, such as from Pipeline to Best Case, the unadjusted raw forecasts change for each of those rollups. However, forecasts with adjustments don’t change in the summary on the forecasts page. To account for changes in the stage of opportunities, update or remove your adjustments to each forecast rollup.

- **[Make Adjustments to Pipeline Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_adjusting_forecasts.htm&release=264.0.0&type=5)**  
    Adjusting overstated or understated Best Case, Most Likely, or Commit forecast values gives you a more accurate picture of the path to hitting your forecast or quotas. Updating the rollup values on the forecasts page doesn’t change the underlying amounts or quantities in the opportunities that make up the forecast.
- **[Adjustment Deletions in Pipeline Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_adjustments_purges.htm&release=264.0.0&type=5)**  
    Review the scenarios that cause manager judgments and forecast adjustments to be deleted.
- **[Who Can Adjust Pipeline Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_adjustments_who.htm&release=264.0.0&type=5)**  
    Forecast adjustments at the rollup level provide an assessment about the tpta; sales that the forecast owner feels confident to close during the forecast period. Your system settings and your place in the forecast hierarchy determines if you can view and make adjustments.

#### See Also

- [Make Adjustments to Pipeline Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_adjusting_forecasts.htm&release=264.0.0&type=5 "Adjusting overstated or understated Best Case, Most Likely, or Commit forecast values gives you a more accurate picture of the path to hitting your forecast or quotas. Updating the rollup values on the forecasts page doesn’t change the underlying amounts or quantities in the opportunities that make up the forecast.")
- [Adjustment Deletions in Pipeline Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_adjustments_purges.htm&release=264.0.0&type=5 "Review the scenarios that cause manager judgments and forecast adjustments to be deleted.")
- [Apply Manager Judgment to Opportunities in Pipeline Forecast](https://help.salesforce.com/s/articleView?id=sales.forecasts3_judgments_apply.htm&release=264.0.0&type=5 "To create the most accurate forecast possible, apply your judgment as a forecast manager about whether you consider a subordinate’s opportunity part of your forecast. Then you have the details about the total value of the opportunities when you review and adjust the total Commit forecast.")