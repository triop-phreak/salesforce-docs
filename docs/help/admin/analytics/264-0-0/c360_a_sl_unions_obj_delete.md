---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17b38a4800ef5b6d0cff94896e794f8f8425f16de85e568f80585466824d9e97
title: Delete an Object from a Union
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_unions_obj_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_unions_obj_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46ecd511cd693277b2d885b9193f7b5a699d36033ead64a8edcd11749fde3ee2
description: You can remove an object from the unified table if it is not connected to another object or if it is not being used by another semantic definition. For example, if the object is being used in a calculated field, you cannot remove it from a union. You can also delete the entire union. Removing an object affects the selected matching fields. If only two matching fields exist, removing the DMO eliminates the match entirely, because a single field cannot remain matched.
products:
  - Data 360
release: "264"
---
# Delete an Object from a Union

You can remove an object from the unified table if it is not connected to another object or if it is not being used by another semantic definition. For example, if the object is being used in a calculated field, you cannot remove it from a union. You can also delete the entire union. Removing an object affects the selected matching fields. If only two matching fields exist, removing the DMO eliminates the match entirely, because a single field cannot remain matched.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d16211e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16211e63 ">To delete an object from a union:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16211e63 ">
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
2. Edit a logical view that has a union.
3. Click on the object you want to remove and from the bottom pane, click **Remove Object**.
4. To remove a union, click on the union and then click **Remove**.
    
    ![Delete union](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Logical_View_Union_Delete.png)