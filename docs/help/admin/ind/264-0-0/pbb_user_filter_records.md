---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba07e764c87162a8f9383c5cdc42a673516f25e2961c7f7d6cfd4e158e43e839
title: Filter Manufacturing Program Forecasts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pbb_user_filter_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pbb_user_filter_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7a5665f3e846c7540bc89a72803e6a0eb817bd447d3a382d297eb21a6b7dfa4
description: You can filter the manufacturing program forecast records by dimensions and by time period.
products:
  - Manufacturing
release: "264"
---
# Filter Manufacturing Program Forecasts

You can filter the manufacturing program forecast records by dimensions and by time period.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d104128e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104128e69 ">To view forecasts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104128e69 ">Program Based Business and Advanced Account Forecast permission sets</td>

          </tr>
        </tbody>
      </table>

1. In the Manufacturing Program tab of a manufacturing program record page, click ![Filter icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/224_mfg_filter_icon.png).
2. Search for the required dimensions.
3. To show the data for a specific period for the specified dimensions, select one of these options in the Time Period section.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d104128e112-option" id="d104128e116">Current Periods</th><td style="vertical-align:top;" headers="d104128e112-desc d104128e116">Shows the manufacturing program component forecasts for the current month and the next seven months.</td></tr><tr class=""><th style="vertical-align:top;" headers="d104128e112-option" id="d104128e125">Range</th><td style="vertical-align:top;" headers="d104128e112-desc d104128e125">Shows the manufacturing program component forecasts for a specified date range.</td></tr><tr class=""><th style="vertical-align:top;" headers="d104128e112-option" id="d104128e134">Set Periods</th><td style="vertical-align:top;" headers="d104128e112-desc d104128e134">Shows the manufacturing program component forecasts for selected periods.</td></tr></tbody></table>
4. Apply the filter.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note When you filter forecasts in the grid using dimensions, the dimension fields show all the values in the dropdown based on your search criteria. For example, if you’re filtering forecasts by the Product dimension, the dropdown shows all the valid products. If the search criteria isn’t relevant to the current forecast, an error is displayed after you apply the filter. We recommend that you restrict your search criteria to show only valid values relevant to the forecast in the grid.