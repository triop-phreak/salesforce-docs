---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16ccf9051d9dfc6fbea53e9beaace44ac1334c867d5ba10a05facc8a8d4adb8b
title: Replace a Semantic Model with an Extended Semantic Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_replace_sdm_extension_how_to.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_replace_sdm_extension_how_to.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa6cb35ba4233448ef8ea28538a6d9ff51f125800779c385c0cf0b85950f5629
description: When you extend a semantic model with additional calculations, data objects, or modified relationships, you can update an existing visualization with the latest data from the extended version.Tableau Next automatically maps matching fields based on API name, object name, and data type.
products:
  - Tableau Next
release: "264"
---
# Replace a Semantic Model with an Extended Semantic Model

When you extend a semantic model with additional calculations, data objects, or modified relationships, you can update an existing visualization with the latest data from the extended version.Tableau Next automatically maps matching fields based on API name, object name, and data type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6649e60">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6649e60 ">To extend semantic models in Tableau Next visualizations:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6649e60 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

            </tr>
          </tbody>
        </table>

1. From the semantic model’s context menu in the visualization, click **Replace Semantic Model**.
2. Select the extended semantic model and click **Replace**.
    
    Existing mappings are preserved when matching fields are found. New fields from the extended semantic model are also available for analysis.
3. If Tableau Next doesn’t map a field automatically, drag the corresponding field from the extended semantic model to replace it in the visualization.