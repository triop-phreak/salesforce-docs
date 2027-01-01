---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35391f624cb938fed289dbf18b1d53a9f3e81545a1ddc68b3868c0e7387eb12d
title: Update Multiple Values of Account Forecasts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/af_user_mass_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.af_user_mass_update.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ff911e9be4e893a70421b7d9324cd7a77b658a5d88e0cee8b63ca291d77feb4
description: You can update multiple values of a single metric of an account forecast at a time.
products:
  - Manufacturing
release: "264"
---
# Update Multiple Values of Account Forecasts

You can update multiple values of a single metric of an account forecast at a time.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75632e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75632e82 "> To modify account forecast </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75632e82 "> Read, Edit permissions on Account Forecasts</td>

          </tr>
        </tbody>
      </table>

1. In the Forecast tab of an account’s record page, click **Mass Update** .
2. Select the products. You can select multiple products at a time.
    
    You can update the values of all products or up to 350 products for all periods or multiple periods at once.
3. Select the periods. You can select multiple periods at a time.
4. Select the metric for which you want to change the values.
5. Select an action:
    1. Increase By
    2. Decrease By
    3. Replace With
6. Enter a value for the selected action and save your changes. You can change the value into a percentage by selecting **Use as percentage**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note
    
    - You can update multiple values of a metric in account forecasts only during the adjustment period.
    - You can’t update values of account forecast when recalculation is in progress.

You receive an in-app notification when the process is complete. You can see ![Change in Value icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/change-icon.png) in every updated cell. This icon is an indicator that the forecast metric value in that cell has been modified.