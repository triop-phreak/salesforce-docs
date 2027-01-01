---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dcf613f6c8c093374bc53f9853d81f250e5d6e8f111ddc2ff80f0c0443ccc30c
title: Set Up Forecast Periods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_forecast_periods.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_forecast_periods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b4f048d7fcb1f4930226b5b3fba7ec89eecac1f244e5e4a9036043fa3d3d8c8
description: Edit the sample emissions forecast set period groups to modify the periods for which forecasts are generated.
products:
  - Net Zero
release: "264"
---
# Set Up Forecast Periods

Edit the sample emissions forecast set period groups to modify the periods for which forecasts are generated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23585e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23585e72 ">To view setup pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23585e72 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23585e72 ">To forecast emissions for future years based on advanced account forecasting:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23585e72 ">Forecast Emissions User</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Manufacturing and then select **Advance Account Forecasting**.
2. Go to the Period Groups tab.
3. From the action menu, select **Edit**.
4. Update these details:
    
     
    | Field | Description |
    | --- | --- |
    | Start Period | Starting period from which to generate forecasts. For example, to generate forecasts starting from six periods after the current period, enter 6. To view historical data starting from six periods before the current period, enter −6. To generate forecasts starting from the current period, enter 0. |
    | Display Duration | Number of periods for which to generate and show account forecasts. |
    | Type | Type of period. For Net Zero Cloud forecasting, this value is Yearly. |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/images/icon_note.png)
    
    Note Net Zero Cloud emissions forecasts can't be generated for custom fiscal periods.
5. Save your changes.