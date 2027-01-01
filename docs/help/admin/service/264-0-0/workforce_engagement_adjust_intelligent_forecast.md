---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b24416d85ba65f49a137a433d9f698e27f5f67bcb0c802c69b2eaa199b317e8
title: Adjust Your Intelligent Forecast Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_adjust_intelligent_forecast.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_adjust_intelligent_forecast.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7035af6671e9383875bec1e1033ddcd048b5d1e9afccf720c96afec60744701
description: Need to account for a future promotion or upcoming event that could increase workload? You can add adjustments to your forecast to reflect changes that aren’t captured in your historical data. You can also use adjustments to remove certain data from your forecast.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Adjust Your Intelligent Forecast Data

Need to account for a future promotion or upcoming event that could increase workload? You can add adjustments to your forecast to reflect changes that aren’t captured in your historical data. You can also use adjustments to remove certain data from your forecast.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the Salesforce user interfaces, editions, and add-ons that support Workforce Management and Quality Management">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note Adjustments modify only the forecast data, not the underlying workload. To update the workload data, see Adjust Your Workload Data.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43384e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43384e63 ">To view, create, edit, and delete intelligent forecasts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43384e63 ">
              <p>Workforce Engagement Analyst
              </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Workforce Engagement Planner</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Open **Intelligent Forecasts** in the App Launcher.
2. Open a forecast from the list view.
3. In the Data Detail View, select the checkbox next to a date, and then click **Adjust**.
4. Select an adjustment type:
    - Apply Percentage—Increase or decrease the forecasted value by a percentage.
    - Replace Data—Replace the forecasted value with a specific number.
    - Skip Data—Exclude the data point entirely.
5. If you select **Apply Percentage** or **Replace Data**, enter the corresponding value.
6. Optionally, you can enter an adjustment reason.
7. Click **Adjust**.
8. To update your forecast, click the **Refresh Dashboard** icon. This process can take some time. After the refresh is complete, the adjustment is reflected in the forecast data.