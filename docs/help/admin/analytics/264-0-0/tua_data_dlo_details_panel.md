---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccfe7995f00d475f95f3cf3422a1290b4c42bca8309788d6f40acfe1f82ca509
title: View Data Lake Object Details and Manage Governance Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_dlo_details_panel.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_dlo_details_panel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a805e7d17912e91bc4330dc610c0f59b5ec55e01e3d8a11b516c9454a6c5cb8
description: View the primary key, category, and source table of a data lake object (DLO) from the Tableau Next Details panel. Add or remove governance tags directly from this panel to keep your data properly classified.
products:
  - Tableau Next
release: "264"
---
# View Data Lake Object Details and Manage Governance Tags

View the primary key, category, and source table of a data lake object (DLO) from the Tableau Next Details panel. Add or remove governance tags directly from this panel to keep your data properly classified.

### Required Editions

For more information about governance tags and how they're used, see [Data Tagging and Classification in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_using_tagging_and_classification_dg.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d45709e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45709e63 ">To connect data to Tableau Next:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45709e63 ">Tableau Unmetered Consumer or Tableau Next Consumer Self-Service permission set and
              Data Cloud User permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45709e63 ">To manage tags:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45709e63 ">Data Cloud Architect permission set</td>

          </tr>
        </tbody>
      </table>

1. Open the DLO in Tableau Next, and open its **Details** panel.
2. Review the primary key, category, and source table.
    
    ![DLO Details Panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_add_dlo_details_panel.png)
3. In the Governance Tags section, click **Manage**.
4. Add or remove governance tags.
    
    ![DLO Governance Tags](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_dlo_governance_tags.png)
5. Save your changes.