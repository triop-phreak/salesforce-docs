---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07e416a15720f8bd824ba7974db43eeb7b7c466092c171ef28ac2fa226f2ef09
title: Create a Logical View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_logical_view_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_logical_view_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81034e569c8fb9cb13c401cd7f7fbc60bedacacf73b2c75a3a623d4d846175a1
description: A logical view connects data objects. There are a few steps you need to complete to create the logical view. You first have to define the properties, next select the data object for the logical view, and then you can configure the logical view.
products:
  - Data 360
release: "264"
---
# Create a Logical View

A logical view connects data objects. There are a few steps you need to complete to create the logical view. You first have to define the properties, next select the data object for the logical view, and then you can configure the logical view.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d20974e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20974e63 ">To create a logical view:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20974e63 ">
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
2. From the **New** dropdown, select **Logical View**.
    
    ![New LV in SL](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Logical_Vew_New.png)
3. In the **Create a Logical View** window, enter these details.
    
    ![New LV parameters](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Logical_View_Create.png)
4. Enter a unique name, API name and optional description.
5. Click **Save**.
6. In the **Select a Data Object for Logical View** window, select a DMO, DLO, or calculated insight to use with the logical view.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)
    
    Note If the semantic model contains a DLO (Data Lake Object), users in companion orgs won't be able to access the semantic model. See [Data Cloud Features on Companion Orgs](https://help.salesforce.com/s/articleView?id=data.c360_a_companion_org_data_cloud_features.htm&type=5&language=en_US).
    
    ![Selecting data object for LV](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Logical_View_DMO.png)
7. Click **Save**.
    
    The Logic View Builder opens.
8. Build out your logical view by adding joins between objects. When you select an object, the bottom panel opens and displays the object’s properties. See [Join Data Objects in a Logical View](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_join_in_logical_view.htm&release=264.0.0&type=5 "Creating joins between two objects is crucial for providing a comprehensive view of the data when information is distributed across multiple tables or datasets. You can define the type of join you want to create between two data objects in the logical view including left, right,and inner join.").
    
    ![LV preview](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Logical_View_Preview.png)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_important.png)

Important Changes that you make to objects in the logical view affect only the logical view.

- **[Join Data Objects in a Logical View](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_join_in_logical_view.htm&release=264.0.0&type=5)**  
    Creating joins between two objects is crucial for providing a comprehensive view of the data when information is distributed across multiple tables or datasets. You can define the type of join you want to create between two data objects in the logical view including left, right,and inner join.