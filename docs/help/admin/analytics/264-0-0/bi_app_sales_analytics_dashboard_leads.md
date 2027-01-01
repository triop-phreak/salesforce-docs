---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef56bea0d21bed8cd2f3fd1dd6f224c46741c0e7a80999158131b76cc59c6e66
title: Sales Analytics Lead Analysis Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_sales_analytics_dashboard_leads.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_sales_analytics_dashboard_leads.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 019e6c01bd45fde5ec65279da7af3f7e8650ff630c59ca8b894aeb378ce8768a
description: Boost operational efficiency by taking a close look at your team’s lead conversions. Quickly identify leads that convert the most quickly and visualize the team’s conversion rate. And get a view into top leads by source and region.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Sales Analytics Lead Analysis Dashboard

Boost operational efficiency by taking a close look at your team’s lead conversions. Quickly identify leads that convert the most quickly and visualize the team’s conversion rate. And get a view into top leads by source and region.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d145676e34">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145676e34 ">To use CRM Analytics apps:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145676e34 ">Use CRM Analytics Templated Apps</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145676e34 ">To use Sales Analytics:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145676e34 ">Access Sales Cloud Analytics Templates and Apps</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145676e34 ">To create and manage CRM Analytics apps:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145676e34 ">Manage CRM Analytics Templated Apps</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145676e34 ">&nbsp;</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145676e34 ">Edit CRM Analytics Dataflows</td>

        </tr>
      </tbody>
    </table>

![Sales Analytics leads dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_apps_sales_analytics_dashboard_leads.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Multi Org Sales Analytics Version Only. Use the **Data Source** menu to select the org data to view in the dashboard.

![The Multi Org Sales Company Overview dashboard showing Data Source menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_multi_org_sales_dashboard_detail.png)

## Default Behavior and Recommended Options

Default view shows leads for the entire team. To see leads according to each team member, select a member’s name from the **Owner Name** filter (2).

In the Lead Performance Details chart (5), open the action menus from Full Name (a) or Company (b) fields and post to Chatter, create a task or event, or perform another action. Converted leads in Salesforce can’t be edited, so you can’t perform actions from a converted lead.

## Wizard and Other Setup Options

![Sales Analytics Leads dashboard detail](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_apps_sales_analytics_dashboard_leads_detail.png)

Wizard selections made when you create the app determine the labels and values in the KPIs numbered in the image just above. Select basic create or accept default values in custom create to use labels and values from standard Salesforce fields. To customize KPIs, select other fields from the wizard.

- (1) **Lead Score** in image, defaults to showing count of leads grouped by their rating. Customize with wizard page 8, question 1.
- (2) **Lead Source** in image. Defaults to showing count of leads grouped by their source. Customize with wizard page 8, question 2.
- (3) **Leads by Region** in image. Defaults to showing count of leads grouped by region. Customize with wizard page 8, question 3.

Industry filter (3 in main image at top). Change filter by choosing a field other than Industry in wizard page 8, question 4.

Lead Performance Details chart. Amount column changes to Schedule Amount, Close Date column changes to Schedule Date if you select Product Schedules on page that lets you add data to the app.

## Datasets Used

- Leads
- Users

## KPI Calculations

Filters Across Top

- Status. Values from your org’s standard Lead Status field.
- Owner Name. Owner or queue name for owner of lead.
- Industry. Values from your org’s Industry field. Can change filter with configuration wizard. See Wizard and Other Setup Options.
- Lead Created Date. Based on Salesforce fiscal year settings.

Top Chart

![Sales Analytics Lead dashboard top chart detail](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_apps_sales_analytics_dashboard_leads_detail_top_chart.png)

- (1) Lead Conversion. Counts of closed and open leads. (Leads grouped by IsConverted.)
- (2) Open Leads. Total number of open leads created during period selected in Lead Created Date filter.
- (3) Converted Leads. Number of converted leads created during period selected in Lead Created Date filter. Determined by the isConverted flag on Leads. Counts only leads converted to contacts, accounts, or opportunities.
- (4) Conversion Rate. Leads converted / Leads created during period selected in Lead Created Date filter.
- (5) Lead Score. Counts of leads grouped by Rating. Can change grouping with configuration wizard. See Wizard and Other Setup Options.

Middle Chart

![Sales Analytics leads dashboard middle section detail](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_apps_sales_analytics_dashboard_leads_detail_middle_chart.png)

- (1) Lead Conversion over Time. Weekly count of converted leads.
- (2) Lead Source. Count of leads grouped by source. Can change grouping with configuration wizard. See Wizard and Other Setup Options.
- (3) Leads by Region. Counts of leads grouped by region. Can change grouping with configuration wizard. See Wizard and Other Setup Options.