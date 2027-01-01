---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31fcb8a2327c6346bd124b6baa887906d5ab28257e96d686398c0d217798c6a5
title: Pipeline Forecasting Best Practices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts3_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts3_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc4fe18fd6b6adc103e8ed395f690ac38c7761e01ee05ba2462d432262854403
description: Review key guidelines to get the most out of your opportunity-based forecasts.
products:
  - Sales Cloud
release: "264"
---
# Pipeline Forecasting Best Practices

Review key guidelines to get the most out of your opportunity-based forecasts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

## General Guidelines

- Track important details at the opportunity level.
- Measure everything related to potential deals—activities such as emails, meetings, and outreach—to determine their contributions to revenue.
- Create actionable tasks with next steps and completion dates pertaining to opportunities.
- Map your sales stages to forecast categories. To increase your forecast accuracy, adjust close probability based on historical data.
- When adjusting forecasts, have conversations with your subordinates so that they understand your expectations.
- Because opportunities can change frequently, revisit forecast adjustments weekly to avoid out-of-date adjustments.
- To ensure that everyone can access the forecasts they need, designate each sales manager with subordinates as a forecast manager in your role-based forecast hierarchy. Also assign a territory manager to each territory for which you want rolled-up forecasts.
- Customize your forecast category names so they match your business process and terminology.

## Navigating Forecast Information

- Forecast users can jump to the forecasts of users and territories that they have access to view. Begin typing a name in the search (Lightning Experience) or “Jump to” (Salesforce Classic) box, and then select the name. If you’ve enabled territory forecasts, type three or more letters to see results for users and territories.
- To expand a row on the forecasts page, click it.
- Navigation links with the names of forecast managers appear at the top of the page as you drill down through the forecast hierarchy. Click these links to quickly move through the hierarchy.

## Viewing Forecast Information

- Keep your window sized to 1,024 pixels or greater.
- To view forecast amounts in the forecast summary grid without decimal places, select **Show Rounded Amounts** from the Display Settings. Full amounts that include the decimal places are shown in the opportunity list header when you select the forecast cell. Decimal places are also included when you’re viewing adjustment and change details. Showing rounded amounts can help maximize screen space.
- In Lightning Experience, if multiple forecast types are enabled, you can select which forecasts you want to view as tabs using the Edit Tab Selections option from the gear icon. In Salesforce Classic, select the forecast from the upper-right dropdown list on the forecasts page.
- Column width in the forecast grid and the opportunity list is adjustable.
- In Lightning Experience, a timestamp shows the date and time when the forecasts page was refreshed. In-progress data updates aren’t indicated.
- In Lightning Experience, rows that have only zero values, including rows with only zero or no quota, are shown by default. To hide all-zero rows except for rollups of subordinates and child territories, deselect **Show Rows with All Zero Values** in the Display Options on the forecasts page. In Salesforce Classic, this option is available only for product family forecasts.
- If a coworker has shared forecasts with you, select the coworker’s name from the My Shared Forecasts list to access the shared forecasts.
- Analyze trends and check performance using forecast reports.
- Create dashboards for metrics of all activities related to potential sales.

## Collaboration

If you’re a forecast manager, share opportunity and forecast information with your team and bring attention to important details.

- In Salesforce Classic, if Chatter is enabled, hover over a subordinate’s name, and click **Chat Now** to display Chatter options, such as Follow or Send a message.
- In Lightning Experience, share your forecasts page with any Salesforce user at your company. Your coworker sees the same view that you see. When you share, specify whether the coworker can adjust forecasts or only view them.

#### See Also

- [Share Forecasts with Stakeholders](https://help.salesforce.com/s/articleView?id=sales.forecasts3_share_forecasts.htm&release=264.0.0&type=5 "Increase visibility into your forecast and ensure stakeholders can view, adjust, submit, and report on projected sales. For example, a sales manager can share her forecasts with Sales Ops for reporting purposes, or with another sales manager while she’s out of the office.")
- [Pipeline Forecasts Reports](https://help.salesforce.com/s/articleView?id=sales.forecasts3_reports_using.htm&release=264.0.0&type=5 "Review guidelines for how to get the most from reports about forecasts.")