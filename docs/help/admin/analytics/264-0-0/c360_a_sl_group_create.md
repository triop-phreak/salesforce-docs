---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19a73a9a14c0f417019d558378f6aed4f84e03a5f9ddce2745382a73ad20b18d
title: Create a Group in Tableau Semantics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_group_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_group_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8246f78659f33a39caa40268dbc0a41719bb3970b53045944c8988be4bf9a8e
description: Combine related objects to segment customers based on demographics, behavior, or purchasing patterns. You can also use a group to correct data errors, such as combining CA, Calif., and California into one data point, or to answer “what if” questions (“What if we combined the East and West regions?”). Reference groups directly in calculated fields to build custom metrics and dimensions using group labels.
products:
  - Data 360
release: "264"
---
# Create a Group in Tableau Semantics

Combine related objects to segment customers based on demographics, behavior, or purchasing patterns. You can also use a group to correct data errors, such as combining CA, Calif., and California into one data point, or to answer “what if” questions (“What if we combined the East and West regions?”). Reference groups directly in calculated fields to build custom metrics and dimensions using group labels.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d6611e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6611e63 ">To create a group:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6611e63 ">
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
2. On the Model tab, expand **Data Objects**.
3. Hover over the dimension or measure that you want to group.
4. From the options menu, select **Create Group**.
    
    ![Selecting Create Group in the Semantic Model Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Object_Group.png)
5. In the Create Group window enter a group Name, API name, and an optional Description. Ungrouped values within the object show under the Ungrouped Values column. Grouped Values appear under the Grouped Values column.
    
    ![The Create Group Window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Object_Create_Group.png)
6. In the Ungrouped Values column, select one or more ungrouped values, and then click **Group**.
7. To add the values to an existing group, click **Add to Group**.
8. You can create as many groups as you like. If you have ungrouped values that don’t belong to an existing group, select **Group ungrouped values**. All ungrouped values are added to the Other group after you save.
9. To edit a group name, hover over the group and click the edit icon.
10. To delete a group, click the delete icon.
11. Save your group.
    
    After the group is saved, it appears as a field under the object within Tableau Semantics. The new group is also added as a field to the model. You can query the field with the Tableau Semantics Query Generator.