---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bd2b3c97b598c2e20da8e767d0d4dc3690826b30bc5671c0ba46443dd987378
title: View Advanced Account Forecasts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aaf_user_view_forecasts_by_context.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aaf_user_view_forecasts_by_context.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5f8e97ec399bfb6658452e0834ba0e6734497081b8c1f5cfd9457677d02d317
description: Track advanced account forecasts to spot patterns across various dimensions and compare forecast values between different periods. You can view forecast data for an advanced account forecast set use record broken down by dimensions and across different periods. You can switch between various measure groups to view forecasts for desired metrics.
products:
  - Manufacturing
release: "264"
---
# View Advanced Account Forecasts

Track advanced account forecasts to spot patterns across various dimensions and compare forecast values between different periods. You can view forecast data for an advanced account forecast set use record broken down by dimensions and across different periods. You can switch between various measure groups to view forecasts for desired metrics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d81816e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81816e72 ">To view advanced account forecasts</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81816e72 ">Read permission on Advanced Account Forecast</td>

          </tr>
        </tbody>
      </table>

To view the forecast data, wait for the data processing engine run to complete. The Advanced Account Forecast Set Use records show data only after the data processing engine definitions runs are completed.

1. From the App Launcher, find and select **Advanced Account Forecast Set Uses**.
2. Open an advanced account forecast set use record, and go to the Advanced Forecast tab.
3. To view forecasts specific to measures that are part of a group, select a measure group.
    
    ![Advanced account forecasts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/aaf_forecast_set_use_view_forecasts.png)
4. To view the forecast data for all periods, click **Show All Periods**.
5. If the forecast data spans multiple rows, click the forward and back arrows to navigate between pages.
6. To switch to the Enhanced view, turn on the toggle. The default view doesn’t include many features that come with the Enhanced view.

In the Enhanced view, you can resize columns, and those widths are retained on your system until you reset them. You can also undo or redo cell edits, scroll through large datasets while keeping key rows and columns fixed, navigate across cells using your keyboard, and view data more clearly with a simplified header layout.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note In Advanced Account Forecast, only the first 1,000 adjustment records are shown in the grid. To view more, use filters such as product, time period, or measure group to narrow the results.