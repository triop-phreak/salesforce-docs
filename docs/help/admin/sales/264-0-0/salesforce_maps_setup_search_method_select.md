---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94691c67540cc329705d43eac3273b9431a0842f5acce81e1e19c3ccfb2d9c49
title: Select a Search Method for Salesforce Maps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_search_method_select.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_search_method_select.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a9af2e586e519fe1a89ae14cf7549b9a7c951c67923faed5523e16919a15134
description: Choose how Salesforce Maps queries records. SOQL, the default, returns up to three records per object and works well for smaller datasets. SOSL returns a broader range of results (up to 100 records across the search) and performs better for large datasets.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Select a Search Method for Salesforce Maps

Choose how Salesforce Maps queries records. SOQL, the default, returns up to three records per object and works well for smaller datasets. SOSL returns a broader range of results (up to 100 records across the search) and performs better for large datasets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong> and <strong>Salesforce Classic</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d4555e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4555e74 ">To configure the search method:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4555e74 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
2. Find the Salesforce Maps package, and then click **Configure**.
3. Open the global preferences settings.
4. Set the search method.
    - For smaller datasets, select **SOQL**.
    - For large datasets, select **SOSL**.
5. Save.