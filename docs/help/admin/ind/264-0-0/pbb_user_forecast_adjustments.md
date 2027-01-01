---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bdac2ff98fb4cf0692bf2323d317053e836a0379012e1a1a4c39e9d17660d14
title: Make Adjustments to Manufacturing Program Component Forecasts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pbb_user_forecast_adjustments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pbb_user_forecast_adjustments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aff12c5ce99d08d48ec1dbc81e412d62a563fe103d1c7dacedbaae2a6336f90f
description: You can adjust the component forecast values during the adjustment period defined by the admin for your user profile.
products:
  - Manufacturing
release: "264"
---
# Make Adjustments to Manufacturing Program Component Forecasts

You can adjust the component forecast values during the adjustment period defined by the admin for your user profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75547e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75547e69 ">To modify program forecasts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75547e69 ">Program Based Business permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note

- You can make adjustments only for the forecast values that have adjustments enabled.
- You can make adjustments only when the adjustment window is open and the associated forecast set, advanced account forecast set use record, and manufacturing program record are Active. You configure the forecast adjustments when you configure the forecast sets for Program Based Business. For more information, see [Configure a Forecast Set](https://help.salesforce.com/s/articleView?id=ind.pbb_create_building_blocks_task.htm&release=264.0.0&type=5 "Define forecast fact object field mappings, forecast frequencies, and data processing engine definitions for the forecast set. Also define adjustment periods to provide different stakeholders an option to modify forecast data based on their insights into market conditions, growth in either a specific product or industry segment, and any other trends.").

1. For the period that you want to adjust, click the pencil icon in the cell.
2. Enter the new value for the measure and add an adjustment note. Ensure that the adjustment note is of type text.