---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5685f4de3b249a3c51c13c45342f78d0e7022300ff3e89dc0c8dfa5bb9fb8b3
title: Join Data Objects in a Logical View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_join_in_logical_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_join_in_logical_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6e2bd12610fb67224fc5234a642eb0e86dbc501f0905f3c468eacd59b034a9b
description: Creating joins between two objects is crucial for providing a comprehensive view of the data when information is distributed across multiple tables or datasets. You can define the type of join you want to create between two data objects in the logical view including left, right,and inner join.
products:
  - Data 360
release: "264"
---
# Join Data Objects in a Logical View

Creating joins between two objects is crucial for providing a comprehensive view of the data when information is distributed across multiple tables or datasets. You can define the type of join you want to create between two data objects in the logical view including left, right,and inner join.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d2157e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2157e62 ">To create a join:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2157e62 ">
              <p>Semantic Models object permission </p>
              <p>OR</p>
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Often, data is stored in separate tables to maintain efficiency and organization. For example, sales transactions may be in one table, while customer details are in another. A join lets you combine these tables to view sales alongside customer information, allowing a more comprehensive analysis.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_important.png)

Important You must create joins between all data objects in the logical view, otherwise you can’t preview or save the logical view.

1. In Data Cloud, on the Semantic Layer tab, select a data model.
2. On the Model tab, expand **Logical Views**.
3. Create or edit a logical view.
4. To add a join, click the plus sign next to the object and from the dropdown select **Join Object**.
    
    ![Adding a join to LV](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Logical_View_Join.png)
5. From the dropdown menu, select **Join**.
6. Select the object that you want to join and then click **Save**.
    
    You can only join one object at a time. After you select the data object you need to select the join type and select which data object fields you want to join together.
    
    ![LV join type selection](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Logical_View_Join_Type.png)
7. Select the join type.
    
    The join type determines which rows and fields are available.
    
    - **Left Join**—Returns all records from the left table and the matched records from the right DMO.
    - **Inner Join**—Returns all records that have matching values in two DMOs.
    - **Right Join**—Returns all records from the right table and the matched records from the left DMO.
    - **Outer Join**—Returns all records when there’s a match in either the left or right DMO.
8. Under **Select Matching Data Object Fields**, click the plus sign and select the matching data objects for the logical view.
    1. Under the left object, search for the field name.
    2. Under the right object, search for the matching field name.
    3. Click **Add**.
        
        ![Adding fields to a join](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Logical_View_Join_Field.png)
    4. Repeat this process for each pair of matching fields that you want to add. After you add your fields the bottom pane shows a preview of the logical view.
    5. Click **Apply**.
        
        A line connecting the two objects indicates that the join is successful.
        
        ![Join in LV completed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Logical_View_Join_Done.png)
9. Continue adding objects and creating joins to build your full logical view.
10. After you’re done click **Preview Logical View**.
    
    ![Preview of LV with joins](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Logical_View_Join_Preview.png)
    
    If the preview doesn’t work, check the logical view for errors and that the joins are correct.
11. To limit the preview to specific columns, go to the Columns tab and select the columns to include.