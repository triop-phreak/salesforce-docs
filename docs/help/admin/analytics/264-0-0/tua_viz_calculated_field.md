---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85852a2d5590640556b4bd667a7923d719c5857d36eb23698dfa36bd728f9b2a
title: Add a Calculated Field to Your Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_viz_calculated_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_viz_calculated_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9e5e7f28b5af7b05e02eca42d0f0d1e4c24bd2b9fd58008239b305ccd949cca
description: Sometimes, analyzing your data source requires adding a calculated field based on your existing fields. For example, you want to review the cost for each product that you sell. ‌You can either create a calculated field manually, or you can use Semantics AI and let Einstein draft one for you.
products:
  - Tableau Next
release: "264"
---
# Add a Calculated Field to Your Data

Sometimes, analyzing your data source requires adding a calculated field based on your existing fields. For example, you want to review the cost for each product that you sell. ‌You can either create a calculated field manually, or you can use Semantics AI and let Einstein draft one for you.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40430e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40430e56 ">To add calculated fields: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40430e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. From the workspace, open the visualization.
2. From the semantic model’s context menu, select **Created Calculated Field**.
3. In the New Calculated Field dialog box, enter the formula that you want to apply. For more information, see [Build a Formula in a Calculated Field](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_calc_fields_formula_build.htm&language=en_US). To use Semantics AI (Beta), under Draft with Einstein, explain the measure you want to create in the text box and then click **Draft with Einstein**.
    
    Einstein suggests a formula and fills out all of the fields accordingly.
    
    ![New Calculated Field window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_viz_calculated_field.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)
    
    Note Semantics AI must be enabled in order to use it. For more information, see [Enable Semantics AI in Tableau Next (Beta)](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_semantics_ai.htm&release=264.0.0&type=5 "Use Semantics AI to generate calculated fields and to suggest relationships.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)
    
    Note Semantics AI is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.
4. Click **Validate**.
5. Save the formula.