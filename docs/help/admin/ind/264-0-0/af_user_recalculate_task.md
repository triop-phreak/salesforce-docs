---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5abd8ba278efb557db2606a3c489790d8d934164e64653dfeef8718f6aaf65c0
title: Recalculate Forecast in a Single Click
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/af_user_recalculate_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.af_user_recalculate_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f3bb724b90a6c69d526e09dfc0ae76bb6f57157f5897b747e40cc4d5bfb78a9
description: Recalculate forecasts for your account in a single click. During the adjustment period in your Salesforce org, you can recalculate forecasts to view the latest values after multiple users edit the values.
products:
  - Manufacturing
release: "264"
---
# Recalculate Forecast in a Single Click

Recalculate forecasts for your account in a single click. During the adjustment period in your Salesforce org, you can recalculate forecasts to view the latest values after multiple users edit the values.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note

There’s a newer version of forecasting available called Advanced Account Forecasting. Ask your admin about migrating. To learn more, see [Maintain Holistic Account Forecasts](https://help.salesforce.com/s/articleView?id=ind.aaf_user_container_concept.htm&release=264.0.0&type=5 "Track advanced account forecasts to make informed decisions, draw easy comparisons between data points, and monitor key metrics over time. Adjust individual or multiple forecast values simultaneously, based on industry trends, business planning, and other factors. Filter forecasts to concentrate on the relevant data and easily identify patterns.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31920e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31920e82 ">To recalculate forecast</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31920e82 ">Read, Edit permissions on Account Forecasts</td>

          </tr>
        </tbody>
      </table>

Forecasts are recalculated when you edit the growth metrics, or when you choose to only recalculate based on existing growth metrics.

1. Open an account’s record and navigate to the Forecast tab.
2. Click **Show Growth** or **Recalculate**.
    
    ![Show Growth and Recalculate button on Account Forecast tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/account_forecast_buttons.png)
3. If you clicked Show Growth, you can edit the account and market growth percentage values, and click **Apply**. If you clicked Recalculate, the process is immediately triggered with the existing metrics.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note If an account forecast is being recalculated and you click **Recalculate**, it will only be recalculated after the in-progress recalculation is completed.
    
    The recalculation process derives quantities and revenues from orders, opportunities, and sales agreements. It applies the forecast formula and the updated growth metrics from the last recalculation date and updates the forecast.
    
    You receive an in-app notification when the process is complete. To view the latest values, refresh the record.