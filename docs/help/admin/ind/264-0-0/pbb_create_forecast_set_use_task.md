---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fadfb69b3116e2cd653891d0d1f36202d6323ee32a8801c067cb195086dd460b
title: Create an Advanced Account Forecast Set Use
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pbb_create_forecast_set_use_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pbb_create_forecast_set_use_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8674f96771806c3f55fd9f1b29349d20c15a7cc8605e2da55d5ab24aba567047
description: Use the Advanced Account Forecast Set Use object to associate the program forecast set with an object record whose data is used when generating forecasts. For example, select a manufacturing program as the Forecast Context to base forecasts on those records. Create two forecast set uses, one for the manufacturing program and one for the program variant. The forecast set use for manufacturing program components is created when your admin runs the Data Processing Engine definitions.
products:
  - Manufacturing
release: "264"
---
# Create an Advanced Account Forecast Set Use

Use the Advanced Account Forecast Set Use object to associate the program forecast set with an object record whose data is used when generating forecasts. For example, select a manufacturing program as the Forecast Context to base forecasts on those records. Create two forecast set uses, one for the manufacturing program and one for the program variant. The forecast set use for manufacturing program components is created when your admin runs the Data Processing Engine definitions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d112598e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112598e69 ">To create an advanced account forecast set use:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112598e69 ">Program Based Business permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Advanced Account Forecast Set Uses**.
2. Click **New**.
3. Specify these values:
    
     
    | Field | Description |
    | --- | --- |
    | Name | Name of the advanced account forecast set use. |
    | Forecast Context | Object record used as the context for generating forecasts. |
    | Advanced Account Forecast Set | The advanced account forecast set to use for creating the forecast data. |
    | Last Calculation Date | Date when the forecast values were last calculated for the associated manufacturing program and forecast set. |
    | Status | Status of the advanced account forecast set use. |
    
    ![Create a forecast set use](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_pbb_forecast_set_uses.png)
4. Save your work.