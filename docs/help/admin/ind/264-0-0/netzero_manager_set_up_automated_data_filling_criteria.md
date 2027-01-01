---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae5dc23eac0ffa0ac8b9fb6433b17dca58f6f57f448d67ba60ae7436d47ac997
title: Set Up Automated Data Fill Criteria
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_set_up_automated_data_filling_criteria.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_set_up_automated_data_filling_criteria.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a898ea9c2991fdb1dba62379f2d396ce52a6e90d9b13feff4e91d3a5ecb5b376
description: Add proactive estimation capabilities to your existing gap-filling activities by using automated data filling. To automatically generate estimated energy use data, set specific asset criteria and select a predefined fill logic method in the estimated energy use criteria.
products:
  - Net Zero
release: "264"
---
# Set Up Automated Data Fill Criteria

Add proactive estimation capabilities to your existing gap-filling activities by using automated data filling. To automatically generate estimated energy use data, set specific asset criteria and select a predefined fill logic method in the estimated energy use criteria.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23148e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23148e70 ">To create estimated energy use criteria:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23148e70 ">Manage Energy Use Record Automation</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Estimated Energy Use Criterias**.
2. Click **New**.
3. Enter a name for the criteria.
4. Select the frequency to generate the energy use records.
5. Select the standard type of fuel consumed by the asset.
6. Select one of these methods to generate the energy use records.
    - **Manual**: Enter the fuel consumption value for the selected fuel type when running the rule.
    - **Current Year Average**: Calculate the average fuel consumption for the selected fuel type across the energy use records for the assets when running the rule.
7. Enter the stationary asset filtering criteria to determine for which asset sources to generate the energy use records.
8. Save your changes.