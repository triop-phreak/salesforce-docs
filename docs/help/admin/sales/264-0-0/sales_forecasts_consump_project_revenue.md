---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d123061870de962b11583f89abbd7ba343094746ce6962656d322981805ad2b
title: Forecast Your Consumption Revenue
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_forecasts_consump_project_revenue.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_forecasts_consump_project_revenue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a4e213af2d5540271e97ef06061b23b52a55223dc8d43bab0ef45136d0af606
description: Use Consumption Forecasts to view and predict revenue for a consumption-based business within a specific timeframe. The forecasts page consists of various forecast types, each providing a consolidated view. These forecasts display totals and subtotals of consumption amounts, organized by forecast rollup and time period. Forecasts can include adjustments made by forecast managers to their associates' forecasts and by associates to their own forecasts.
products:
  - Sales Cloud
release: "264"
---
# Forecast Your Consumption Revenue

Use Consumption Forecasts to view and predict revenue for a consumption-based business within a specific timeframe. The forecasts page consists of various forecast types, each providing a consolidated view. These forecasts display totals and subtotals of consumption amounts, organized by forecast rollup and time period. Forecasts can include adjustments made by forecast managers to their associates' forecasts and by associates to their own forecasts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong> with Sales, and in <strong>Agentforce 1 Sales Edition</strong></td></tr></tbody></table>

Consumption Forecasts uses the forecast hierarchy to roll up consumption data into forecasts for your teams. The organization of forecasts in each forecast type varies based on user roles: forecast manager and associate.

## Forecast Manager View

This image illustrates the forecast manager’s view with forecast projections for the quarters in the current year.

![Consumption Forecasting page showing a manager's view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/sales_pipe_visibility/images/forecasts3/forecasts_consumption_manager_view.png)

- The quarters in the current year are shown (1). Expand each quarter to see the names of immediate subordinates (associates) and a link to the associate view if the manager owns any accounts. To view an associate’s forecasts, select their name. If the associate has their own subordinates, the view remains the same. Otherwise, the associate view is shown.
- The forecast measures for each quarter are shown in these columns (2).

## Associate View

This image illustrates the associate’s view with forecast projections for products or services in an account for the quarters in the current year.

![Consumption Forecasting page showing an associate's view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/sales_pipe_visibility/images/forecasts3/forecasts_consumption_associate_view.png)

- On the left side, a list of accounts that the associate owns is shown (1). Expand the account to show the products or services that fall under the account.
- The forecast projections for each quarter in the year are shown in these columns (2).

- **[Adjust Forecasts](https://help.salesforce.com/s/articleView?id=sales.sales_forecasts_consump_adjust_forecasts.htm&release=264.0.0&type=5)**  
    Forecast managers can adjust forecast totals for themselves and their immediate associates. Associates can adjust their own forecasts and those of subsequent products or services, depending on the defined ownership.
- **[Increase or Decrease Forecasts for Upcoming Periods](https://help.salesforce.com/s/articleView?id=sales.sales_forecasts_consump_increase_decrease_forecasts.htm&release=264.0.0&type=5)**  
    Increase or decrease forecasts by a percentage based on the forecast value you want to adjust for the selected upcoming periods, starting from the next period.
- **[Adjust Forecasts Based On Total Value](https://help.salesforce.com/s/articleView?id=sales.sales_forecasts_consump_custom_adjust.htm&release=264.0.0&type=5)**  
    Configure adjustments to automatically adjust forecasts by a percentage of the total value for the selected upcoming periods.