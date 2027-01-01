---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac04015692ff732f292d993d739132ad784fcf13a41047c82c3950337154b4cb
title: Create a Period Group for Program Based Business
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pbb_create_period_groups_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pbb_create_period_groups_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4a1abb265166e212991cb699c64c704889f2d79d81ca45fb078d917d4beb731
description: Before you create forecast sets for Program Based Business, create period groups for your forecasts. Period groups contain details of periods for which forecasts are generated. You can generate forecasts for past or future periods by specifying the start period. Forecast periods can be of month, quarter, or year type. You can also define the number of forecast periods that must be displayed at any given time.
products:
  - Manufacturing
release: "264"
---
# Create a Period Group for Program Based Business

Before you create forecast sets for Program Based Business, create period groups for your forecasts. Period groups contain details of periods for which forecasts are generated. You can generate forecasts for past or future periods by specifying the start period. Forecast periods can be of month, quarter, or year type. You can also define the number of forecast periods that must be displayed at any given time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98656e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98656e69 ">To create period groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98656e69 ">Advanced Account Forecasting permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note Create three period groups, one for the manufacturing program forecasts, another for the manufacturing program variant forecasts, and a third for the manufacturing program component forecasts.

1. From Setup, in the Quick Find box, enter Manufacturing and then select **Advanced Account Forecasting**.
2. Navigate to the Period Groups tab.
3. Click **New**, and then specify these details.
    
     
    | Field | Value |
    | --- | --- |
    | Name | Name of the period group. For example, Program Period Group. |
    | Status | Status of the period group. Select Active or Inactive. |
    | Start Period | Enter a number that indicates in which period to start generating forecasts. For example, to generate forecasts from six periods after the current period, enter 6. To generate forecasts from six periods before the current period, enter \-6. To generate forecasts from the current period, enter 0. |
    | Display Duration | Number of periods for which to generate and display account forecasts. |
    | Type | Type of period. For example, Monthly, Quarterly, or Yearly. |
    
    ![create new period group](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_pbb_period_group_task.png)
4. Save your work.