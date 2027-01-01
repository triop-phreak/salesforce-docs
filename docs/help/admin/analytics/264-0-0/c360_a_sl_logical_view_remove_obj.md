---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1485f3a57b171a7d47e98b8cdc518b8cd4d38505783e67ad4107dfae990ec108
title: Remove an Object from a Logical View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_logical_view_remove_obj.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_logical_view_remove_obj.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7554cfc17415b97dd73d9f8193a31f3f24ee8ba6be856aec16d6830caa2b9f23
description: You can remove an object from the logical view if no fields are in a relationship or if the object is not connected via a join. Removing the object removes any joins between this object and other objects in the logical view.
products:
  - Data 360
release: "264"
---
# Remove an Object from a Logical View

You can remove an object from the logical view if no fields are in a relationship or if the object is not connected via a join. Removing the object removes any joins between this object and other objects in the logical view.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d5110e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5110e63 ">To remove an object from a logical view:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5110e63 ">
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
2. On the Model tab, expand **Logical Views**.
3. Edit a logical view.
4. Click on the object you want to remove and from the bottom panel, click **Remove Object**.
    
    ![Removing LV](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Logical_View_Remove.png)

- **[Edit or Delete a Logical View](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_logical_view_edit_delete.htm&release=264.0.0&type=5)**  
    You can edit or delete a logical view in the Semantic Model Builder.