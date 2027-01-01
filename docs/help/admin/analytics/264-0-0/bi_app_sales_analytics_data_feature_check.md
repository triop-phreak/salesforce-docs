---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d850d2816b0cd09b6df122f75a8b4dc04e941ce6b8ec25bb6fd7085eeaba7456
title: Sales Analytics Wizard Data and Feature Check
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_sales_analytics_data_feature_check.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_sales_analytics_data_feature_check.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c720977c4f8420b908a9f1e6a22fa1ab178cc1de5b01b18bb5eadac2865d4ae9
description: At the start of app creation, Sales Analytics scans your org. It checks to make sure you can create the app and looks for features and data to add to your app.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Sales Analytics Wizard Data and Feature Check

At the start of app creation, Sales Analytics scans your org. It checks to make sure you can create the app and looks for features and data to add to your app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d206583e34">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d206583e34 ">To create and manage CRM Analytics apps:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d206583e34 ">Manage CRM Analytics Templated Apps</td>


        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d206583e34 ">&nbsp;</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d206583e34 ">Edit CRM Analytics Dataflows</td>

        </tr>
      </tbody>
    </table>

Sales Analytics checks your org for data and features when you open the configuration wizard. If it finds any issues you need to correct before creating the app, you see messages that tell you what to do. Position your cursor over the tooltip ![Analytics app tooltip icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_apps_tooltip.png) for more information.

Here are details about each phase of the check.

## Minimum Requirements

To enable app creation, your org must have the following:

- At least one account, opportunity, task, and event.
- At least one event and one task connected with an opportunity.
- Three opportunity history rows.

If you see an error message, go to Sales Cloud, create the required record or row, and try creating the app again.

## Features to Add to Your App

The wizard checks to see if you track data about the following in your org.

- Opportunity Line Items
- Account Teams
- Opportunity Teams
- Cases
- Campaigns
- Leads
- Forecasting
- Forecasting Quota
- Opportunity Splits

The tooltip ![Analytics app tooltip icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_apps_tooltip.png) tells you what are available in your org. Basic app creation automatically adds those features. Custom app creation lets you choose the ones to add.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note

Selecting both Opportunity Splits and Forecasting pulls in quota data for the split type you've selected in your org.

Sales Analytics only supports the standard OpportunityRevenue forecasting type unless you use opportunity splits for tracking revenue. If that’s the case, the app takes over the splits forecasting type. (Splits have to add up to 100%). The app does not support use of product schedules in combination with splits or forecasts.

## Field-Level Security

The wizard checks if the Analytics Integration User has access to all fields needed to create the app using the basic create option. If the Integration User can’t access all fields, you see a warning and the tooltip lists the fields that lack access. Go to Salesforce Setup and provide access to those fields. See [Create and Share Sales Analytics App](https://help.salesforce.com/s/articleView?id=analytics.bi_app_sales_wave_create.htm&type=5&language=en_US), Step 8, for details. Until all fields are available, you can’t use the basic create option.

## Salesforce Settings

The wizard looks for your org’s settings for fiscal year start date and currency and uses them for Sales Analytics. It also checks to be sure your org has at least one account with a parent. If it does not, you see a warning.

## Additional Data Check

The wizard checks to see if your org uses Manager and Role Hierarchy. It uses that information to customize Sales Analytics dashboards. See [Sales Analytics Dashboard Guide](https://help.salesforce.com/s/articleView?id=analytics.bi_app_sales_wave_dashboard_guide.htm&release=264.0.0&type=5 "Sales Analytics includes prebuilt dashboard to meet the needs of everyone on the team. Sales executives, managers, and representatives as well as the operations staff all have instant access to the KPIs they need to manage the sales business.") for details.