---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5cf5c8c46c794be4bac25bdb416dfdc31429fc3893d429f6f1b7ef7ef50d9a8a
title: Sales Analytics Home Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_sales_analytics_dashboard_home.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_sales_analytics_dashboard_home.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cec4585db8cd9aedaf55b7df734ef02376a8f6c9a6a0e508eafad0ba1c26a87
description: Start exploring Sales Analytics with an overview of top-level year-to-date key performance indicators (KPIs).
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Sales Analytics Home Dashboard

Start exploring Sales Analytics with an overview of top-level year-to-date key performance indicators (KPIs).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d145327e36">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145327e36 ">To use CRM Analytics apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145327e36 ">Use CRM Analytics Templated Apps</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145327e36 ">To use Sales Analytics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145327e36 ">Access Sales Cloud Analytics Templates and Apps</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145327e36 ">To create and manage CRM Analytics apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145327e36 ">Manage CRM Analytics Templated Apps</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145327e36 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145327e36 ">Edit CRM Analytics Dataflows</td>

          </tr>
        </tbody>
      </table>

![Sales Analytics Home dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_apps_sales_analytics_dashboard_home.png)

Default Behavior and Recommended Options

Get an overview of your sales business for your current fiscal year, including comparisons to the previous year and the team’s progress against goals. Includes closed won, win rate, average deal amount, and average days in the sales cycle. Also, follow the links to see all the app’s other dashboards and KPIs. All KPIs are based on row visibility settings defined in the Opportunities dataset.

Customize the goal for each metric by editing the dashboard.

1. With the dashboard open in CRM Analytics Studio, click the edit icon ![Analtyics edit icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_apps_edit_icon.png)to open the designer.
2. Click the Goal widget.
3. In the properties panel on the right, expand **Breakpoints**. Then change **Max** to the goal you want to use.
4. Save the dashboard.

Wizard and Other Setup Options

Closed Won (1) and Avg Deal Amount (3) KPIs use amounts from the field selected for opportunity amount, wizard Page 5, Question 1. All other KPIs based on standard fields that can’t be changed.

Supports Opportunity Splits if the feature is enabled in your org. See [Opportunity Splits](https://help.salesforce.com/articleView?id=teamselling_opp_splits_overview.htm&language=en_US).

Datasets Used

- Opportunities.

KPI Calculations

- Closed Won (1)
    - Total (a). Total closed won year-to-date (YTD) based on Opportunity.IsWon = true.
    - Comparison (b). (Total closed won YTD - Total closed won same time last year) / Total amount closed won YTD.
    - Over time (c). Total closed won by month for past 3 years.
    - Goal (d). Total closed won this year vs. last year.
- Win Rate (2)
    - Total (a). Total won YTD / Total closed won or lost YTD.
    - Comparison (b). (Win rate YTD - Win rate last YTD) / Win rate last YTD.
    - Over time (c). Win rate by month for past 3 years.
    - Goal (d). Total won YTD / Total closed won or lost YTD vs. same for last year.
- Avg Deal Amount (3)
    - Total (a). Average amount for won deals YTD.
    - Comparison (b). (Average amount for won deals YTD - Average amount for won deals last YTD) / Average amount for won deals last YTD.
    - Over time (c). Average amount for won deals by month for past 3 years.
    - Goal (d). Average deal size YTD vs. same for last year.
- Avg Days in Sales Cycle (4)
    - Total (a). Average won opportunity (Opportunity CloseDate - CreatedDate) for YTD.
    - Comparison (b). (Average cycle YTD - Average cycle last YTD) / Average cycle last YTD.
    - Over time (c). Average days to complete (win) sales cycle each month for past 3 years.
    - Goal (d). Average cycle YTD vs same for last year.