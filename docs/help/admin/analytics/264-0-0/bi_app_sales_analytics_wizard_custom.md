---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d13f743b84e67d013f87bfd27070aa6f8201e2d5a45444c05baafcb8c860b2a
title: Use the Sales Analytics Wizard Custom Create Option
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_sales_analytics_wizard_custom.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_sales_analytics_wizard_custom.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 389e115d2bdc1c4e191568ab3352d5cb64628003a6cb203e5484740cf2ca046d
description: Custom app creation gives more advanced Salesforce administrators fine-grained control over Sales Analytics features and data.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Use the Sales Analytics Wizard Custom Create Option

Custom app creation gives more advanced Salesforce administrators fine-grained control over Sales Analytics features and data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78069e34">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78069e34 ">To create and manage CRM Analytics apps:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78069e34 ">Manage CRM Analytics Templated Apps</td>


        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78069e34 ">&nbsp;</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78069e34 ">Edit CRM Analytics Dataflows</td>

        </tr>
      </tbody>
    </table>

## Add Data and Features

The first window in the custom creation process lets you add data and features to your app. By default, Sales Analytics includes data from selected fields in the following standard Salesforce objects:

- Accounts
- Users
- Roles
- Opportunities
- Projects (Opportunities line item)
- Tasks
- Events

Custom app creation lets you choose some of the fields used in Sales Analytics dashboards.

The compatibility check that run at the start of app creation looks for other available data and features. The wizard displays the results on the first custom create window, letting you know which features you use in your org. If you use a feature, this window tells you if it’s available to your app. If you don’t use the feature, Sales Analytics tells you it’s not available.

Sales Analytics preselects the features used for basic app creation. You have the option of adding others. Preselected options contain a check mark in the upper right corner. Add other available options to your app by clicking them. Click options with a check mark to deselect them. Here are the options Sales Analytics lets you add, if available, and details about adding each.

- Products. Select to add Product objects data to your app. If you select, Sales Analytics adds questions to the wizard that ask how to display Products data in the app.
- Opportunity Splits. Select to add data about how members of your team share revenue from an opportunity. If you select, Sales Analytics creates an Opportunity Splits dataset and uses the data in the following dashboards:
    
    - Company Overview
    - Forecast
    - Home
    - Leaderboard
    - Sales Overview Home (Embedded)
    - Team Benchmark
    
    If you select, Sales Analytics adds questions to the wizard about how to display data about Opportunity Splits and total amount for products in the app. Do not select if you use Product Schedules.
- Collaborative Forecasting. Preselected If your org uses the Salesforce Forecasting feature in Sales Cloud, which automatically adds quota information from Sales Cloud Forecasting Quotas. If it’s not preselected and you want to add quotas data to your app, see [Forecasting and Quotas Data in Sales Analytics](https://help.salesforce.com/s/articleView?id=analytics.bi_app_sales_wave_update_dataset.htm&release=264.0.0&type=5 "Sales Analytics gives you a choice for how to include your team’s quotas depending on whether you use the Salesforce Forecasting feature to store quotas data."). With Collaborative Forecasting selected, Sales Analytics adds questions to the wizard about how to display data about total amounts for opportunity and products in the app. Do not select if you use Product Schedules.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)
    
    Important
    
    Sales Analytics only supports the standard OpportunityRevenue forecasting type unless you use opportunity splits for tracking revenue. If that’s the case, the app takes over the splits forecasting type. (Splits have to add up to 100%). The app does not support use of product schedules in combination with splits or forecasts.
- Product Schedules. Select if you sell products with scheduled payment contracts. Can only be selected if you do _not_ select Opportunity Splits _or_ Collaborative Forecasting. With Product Schedules selected, Sales Analytics adds a Product Schedules dataset and uses the data in all dashboards _except_ the following:
    - Company Trending
    - Sales Stage
    - Team Trending
    - Trending
- Leads. Select to add Leads object data to your app. With Leads selected, Sales Analytics adds questions to the wizard about how to display data about leads in the app.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note At least one lead must have been converted into an opportunity for Sales Analytics to pull in leads.
- Cases. Select to add Cases object data from the Service Cloud to your app. If you select, Sales Analytics adds service performance visualizations to the Executive Overview dashboard. See [Sales Analytics Executive Service Performance](https://help.salesforce.com/s/articleView?id=analytics.bi_app_sales_analytics_dashboard_service_performance.htm&release=264.0.0&type=5 "Sales executives get instant insight into customer service performance. See average case duration for a selected period compared with previous periods and case duration by account, service channel, and geography."). With Cases selected, Sales Analytics adds questions to the wizard about how to display data about cases in the app.
- Campaigns. Select to add Campaigns object data.