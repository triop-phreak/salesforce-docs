---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c96892823783126452e9f4c08b18cbc24668f3b90915d124df865ca9e13eff8e
title: Create a New Shared Table
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_shared_dimension_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_shared_dimension_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb017623e99de453605761459ea7af501ad0ad2f244aeb6db31f91688e1c7e8d
description: Use shared tables to link multiple fact tables through a common dimension, to compare records across different tables. This keeps your data model clean and unambiguous and ensures that filters behave correctly across different datasets.
products:
  - Data 360
release: "264"
---
# Create a New Shared Table

Use shared tables to link multiple fact tables through a common dimension, to compare records across different tables. This keeps your data model clean and unambiguous and ensures that filters behave correctly across different datasets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d4999e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4999e63 ">To create a shared table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4999e63 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
              <p>AND</p>
              <p style="margin-bottom:0;">Semantic Models object</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud, on the Semantic Layer tab, select a data model.
2. In the canvas, click on a standalone or connected data object.
    
    The bottom panel with the object settings opens.
3. Turn on **Shared Table**.
    
    The shared icon is added to the data model object to indicate that it includes a shared table.
    
    ![Shared Table option enabled](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Shared_Table_Option.png)