---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26f6adf583ef0f1a0efe51f7923f910dec9cf7f079f49fa4a0f97a10dc6b13c8
title: Set Cardinality for Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_set_cardinality.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_set_cardinality.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30c9924d0d68603a03e2c7f5f4c8953cbcd280365406191b650c49efd539fef0
description: Set the correct cardinality type to define how two objects are related and ensure Tableau Semantics interprets joins accurately. This helps prevent unexpected duplicates or missing data and improves overall query performance.
products:
  - Data 360
release: "264"
---
# Set Cardinality for Relationships

Set the correct cardinality type to define how two objects are related and ensure Tableau Semantics interprets joins accurately. This helps prevent unexpected duplicates or missing data and improves overall query performance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d23845e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23845e63 ">To set cardinality in a semantic model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23845e63 ">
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

1. In Data Cloud or a Tableau Next workspace, go to the Semantic Layer tab and open a semantic model.
2. Hover over a line connecting two objects to see a summary of the relationship, including the objects involved, the join fields, and the current cardinality type. This quick view lets you confirm the setup before making changes.
3. Click the line. The Relationship panel opens, showing the fields used for the join.
4. Choose the appropriate cardinality type from the Cardinality Type dropdown. Your options include One-to-One, One-to-Many, Many-to-One, and Many-to-Many.
    
    ![Select cardinality for a relationship](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/sl_cardinality_type_select.png)
5. Use the data preview to verify that your choice matches the actual behavior of your data. If you see duplicates or missing values, select a different type that better reflects the real-world relationship.
6. Click **Apply** to save your changes.