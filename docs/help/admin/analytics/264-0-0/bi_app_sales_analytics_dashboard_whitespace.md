---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 857f83f1f65284c208c8e672ff27df1af3770bc3919c694141f5752c02a2ecfe
title: Sales Analytics Team Whitespace Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_sales_analytics_dashboard_whitespace.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_sales_analytics_dashboard_whitespace.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e571849b452a4967f9640aa380ff23a67debecae7e603299f7735f4d5dd086c3
description: Use this dashboard to uncover resell and upsell opportunities by viewing whitespace. Whitespace means accounts that you can revisit to create business.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Sales Analytics Team Whitespace Dashboard

Use this dashboard to uncover resell and upsell opportunities by viewing whitespace. _Whitespace_ means accounts that you can revisit to create business.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d160198e37">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160198e37 ">To use CRM Analytics apps:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160198e37 ">Use CRM Analytics Templated Apps</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160198e37 ">To use Sales Analytics:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160198e37 ">Access Sales Cloud Analytics Templates and Apps</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160198e37 ">To create and manage CRM Analytics apps:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160198e37 ">Manage CRM Analytics Templated Apps</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160198e37 ">&nbsp;</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160198e37 ">Edit CRM Analytics Dataflows</td>

        </tr>
      </tbody>
    </table>

![Sales Analytics whitespace dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_apps_sales_analytics_dashboard_whitespace.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note The following pertains to Team Whitespace (shown) and Whitespace (individual) dashboards, except as noted.

## Default Behavior and Recommended Options

Start by viewing products your team or individual reps have sold by account and what’s in the pipeline. You can also see accounts not associated with products and products that have not been sold to any account. Use filters to group similar accounts to spot product whitespace.

Team version shows accounts where you and subordinate members of your team are named owners or other accounts that you can see based on security settings in your org.

Opens to all closed won and open deals for a given time period for the entire team or an individual rep. Click **Closed Won** (shown in image) or **Open** in the **View by** toggle (1) to see just those deals. Select a sales rep’s name from the **Account Owner** filter (2) to view deals for that rep. Change the **Product Family** (3) or **Time Period** (4) filters to narrow time period and specific products.

Position cursor over a bubble (5) to see the size of a deal and which products are involved. Bubble sizes increase according to the amount of the deal. Click the bubble to open the details, then take action from the opportunity to recommend steps to pursue a new opportunity.

## Wizard and Other Setup Options

Sales Analytics includes this dashboard only if you select Products on the wizard page that lets you add objects to your app.

![Sales Analytics whitespace dashboard filters detail](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_apps_sales_analytics_dashboard_whitespace_details.png)

Wizard selections made when you create the app determine the labels and values in the filters numbered in the image. Select basic create or accept default values in custom create to use labels and values from standard Salesforce fields. Select other fields from the following wizard questions to customize filters:

- **Opportunity Type** in image. Wizard page 5, question 3. Product Family in image. Wizard page 6, question 2.
- **Industry** in image. Wizard page 4, question 2.
- **Segment** in image. Wizard page 4, question 1.
- **Product Family** in image. Wizard page 6, question 2. Only available if you add products to the app on the wizard page that lets you add objects.

Record Type filter (5). Only appears if your org uses record types.

Time Period filter (6). All time periods based on Salesforce fiscal year setting.

Opportunity Details chart. Amount column changes to Schedule Amount, Close Date column changes to Schedule Date if you select Product Schedules on page that lets you add data to the app.

## Datasets Used

- Accounts
- Products
- Oppty Products

Combination of these three datasets lets you view accounts with or without products and products with or without opportunities with accounts.

## KPI Calculations

Main Chart

Shows product total price by account for the selected period for either closed won, open, or both depending on selected filters. Row visibility settings from Opportunities dataset determine which accounts appear in the chart.