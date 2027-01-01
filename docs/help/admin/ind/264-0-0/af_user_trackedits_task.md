---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01cbf27092a6121cda47ee517d1f34061bc0781f46eb93e18a7c069e115ca156
title: Track Adjustments to Forecasts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/af_user_trackedits_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.af_user_trackedits_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11c96dbfb98823fb4c9c010c729a5c6b8375d5efa1eb5ab59975a5e3837e27a4
description: During the adjustment period, multiple users can collaborate on your forecasts to make adjustments. In addition to the metrics provided by default, you can edit the values of the custom metrics too. It’s critical for you to track the edits for each cell and reset the value whenever required.
products:
  - Manufacturing
release: "264"
---
# Track Adjustments to Forecasts

During the adjustment period, multiple users can collaborate on your forecasts to make adjustments. In addition to the metrics provided by default, you can edit the values of the custom metrics too. It’s critical for you to track the edits for each cell and reset the value whenever required.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32526e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32526e82 ">To track forecast adjustments</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32526e82 ">Read, edit permission on Account Forecasts and Account Forecast Adjustments</td>

          </tr>
        </tbody>
      </table>

1. On an account’s record, navigate to the Forecast tab.
2. Click ![Change in Value icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/change-icon.png) in a cell.
    
    The icon is an indicator that the forecast value in that cell is modified. In the popover, you can view the last auto-calculated forecast value and the last three manual edits, along with the User ID and adjustment note for each edit.
3. To reject the manual edits and accept the auto-calculated forecast value, click **Reset**.

#### See Also

- [Set Up Account Forecasting](https://help.salesforce.com/s/articleView?id=ind.af_admin_settings_concept.htm&release=264.0.0&type=5 "To help users track forecast numbers for their accounts, enable Account Forecasting in Setup and assign users the appropriate permission sets. Then, define the account forecast configurations on the Account Forecasting page in Setup.")