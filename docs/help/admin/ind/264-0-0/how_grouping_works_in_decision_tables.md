---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 497e9b9c085414daefab98dc7f95463a75471e77289a55ce177368fc9b22893b
title: How Grouping Works in Decision Tables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/how_grouping_works_in_decision_tables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.how_grouping_works_in_decision_tables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74c051d37eec22110b3eae8bb2f6ea6c26fe2aceb0bf6fc72b5d359904a652fa
description: When you create a decision table, you can group the table’s rows by input fields. Grouping splits each unique combination of values in the grouping field rows into their individual group. By categorizing the data logically, when you provide input values from the grouping fields for lookup, the lookup considers only the group associated with that value. Grouping helps streamline the lookup process by focusing only on the relevant information for the given input values.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# How Grouping Works in Decision Tables

When you create a decision table, you can group the table’s rows by input fields. Grouping splits each unique combination of values in the grouping field rows into their individual group. By categorizing the data logically, when you provide input values from the grouping fields for lookup, the lookup considers only the group associated with that value. Grouping helps streamline the lookup process by focusing only on the relevant information for the given input values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

Here are some considerations for grouping decision table rows.

- You can group a table’s rows by up to two input fields that use the Equals operator.
- You can group a decision table’s rows when the input condition uses the All, Any, or Custom logic.
    
    If you use the Any or Custom logic, grouping fields aren’t part of the input condition logic. However, the grouping fields are appended to the logic by default.
    
    For example, a decision table has four input fields (3). The table’s rows are grouped by the Name and Id fields (2). The table is configured with the Any condition logic, which uses the OR operator. Here, the grouping fields are excluded from the condition logic (1).
    
    ![Example of using grouping fields with the Any condition.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/grouping_plus_input_condition_logic.png)
- When you group a table’s rows by two input fields, you must pass lookup values for both the fields.
- You can group a decision table’s rows when the number of input fields used for grouping is less than the total number of input fields in the table.
    
    For example, if your table has three input fields, you can use up to two fields for grouping. If your table has two input fields, you can use one of the fields for grouping. If your table has only one input field, you can’t group the table’s rows.
- If the field that you used for grouping has empty cells, the rows with the empty cells are consolidated into a separate group. When you provide an input value, the group that corresponds to the input value is looked up. When you don’t provide an input value for the grouping field, only the group with the rows where the grouping field cells are empty is looked up.
    
    This lookup behavior is different from the lookup behavior for tables without row grouping, where rows with both the input value and any empty cells in the grouping field are looked up.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_example.png)

Example A decision table with these columns and rows is grouped by a single input field: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d17544e98">INPUT</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e100">OUTPUT</th>
              </tr>
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e103">Serial Number</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e105">Product Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e107">Status</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e109">Product CODE</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e98 d17544e103 ">1</td>
                <td data-label="Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e98 d17544e105 ">P1</td>
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e98 d17544e107 ">Active</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e100 d17544e109 ">P101</td>
              </tr>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e98 d17544e103 ">2</td>
                <td data-label="Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e98 d17544e105 ">P2</td>
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e98 d17544e107 ">Inactive</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e100 d17544e109 ">P202</td>
              </tr>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e98 d17544e103 ">3</td>
                <td data-label="Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e98 d17544e105 ">P2</td>
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e98 d17544e107 ">Active</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e100 d17544e109 ">P200</td>
              </tr>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e98 d17544e103 ">4</td>
                <td data-label="Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e98 d17544e105 ">P1</td>
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e98 d17544e107 ">Inactive</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e100 d17544e109 ">P108</td>
              </tr>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e98 d17544e103 ">5</td>
                <td data-label="Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e98 d17544e105 ">P1</td>
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e98 d17544e107 ">Active</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e100 d17544e109 ">P105</td>
              </tr>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e98 d17544e103 ">8</td>
                <td data-label="Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e98 d17544e105 ">P1</td>
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e98 d17544e107 ">Active</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e100 d17544e109 ">P202</td>
              </tr>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e98 d17544e103 ">9</td>
                <td data-label="Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e98 d17544e105 ">P2</td>
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e98 d17544e107 ">Inactive</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e100 d17544e109 ">P101</td>
              </tr>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e98 d17544e103 ">11</td>
                <td data-label="Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e98 d17544e105 ">&nbsp;</td>
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e98 d17544e107 ">Active</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e100 d17544e109 ">P303</td>
              </tr>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e98 d17544e103 ">12</td>
                <td data-label="Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e98 d17544e105 ">&nbsp;</td>
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e98 d17544e107 ">Inactive</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e100 d17544e109 ">P300</td>
              </tr>
            </tbody>
          </table>The table is grouped by the Product Name field and the rows are split into these smaller groups.

This group corresponds to the value P1 for the Product Name field.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d17544e202">INPUT</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e204">OUTPUT</th>
              </tr>
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e207">Serial Number</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e209">Product Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e211">Status</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e213">Product CODE</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e202 d17544e207 ">1</td>
                <td data-label="Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e202 d17544e209 ">P1</td>
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e202 d17544e211 ">Active</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e204 d17544e213 ">P101</td>
              </tr>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e202 d17544e207 ">4</td>
                <td data-label="Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e202 d17544e209 ">P1</td>
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e202 d17544e211 ">Inactive</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e204 d17544e213 ">P108</td>
              </tr>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e202 d17544e207 ">5</td>
                <td data-label="Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e202 d17544e209 ">P1</td>
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e202 d17544e211 ">Active</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e204 d17544e213 ">P101</td>
              </tr>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e202 d17544e207 ">8</td>
                <td data-label="Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e202 d17544e209 ">P1</td>
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e202 d17544e211 ">Active</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e204 d17544e213 ">P101</td>
              </tr>
            </tbody>
          </table>

This group corresponds to the value P2 for the Product Name field.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d17544e262">INPUT</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e264">OUTPUT</th>
              </tr>
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e267">Serial Number</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e269">Product Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e271">Status</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e273">Product CODE</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e262 d17544e267 ">2</td>
                <td data-label="Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e262 d17544e269 ">P2</td>
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e262 d17544e271 ">Active</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e264 d17544e273 ">P202</td>
              </tr>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e262 d17544e267 ">3</td>
                <td data-label="Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e262 d17544e269 ">P2</td>
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e262 d17544e271 ">Inactive</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e264 d17544e273 ">P200</td>
              </tr>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e262 d17544e267 ">9</td>
                <td data-label="Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e262 d17544e269 ">P2</td>
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e262 d17544e271 ">Inactive</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e264 d17544e273 ">P101</td>
              </tr>
            </tbody>
          </table>

This group is specific to the cells in the Product Name field being empty.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d17544e313">INPUT</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e315">OUTPUT</th>
              </tr>
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e318">Serial Number</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e320">Product Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e322">Status</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e324">Product CODE</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e313 d17544e318 ">11</td>
                <td data-label="Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e313 d17544e320 ">&nbsp;</td>
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e313 d17544e322 ">Active</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e315 d17544e324 ">P303</td>
              </tr>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e313 d17544e318 ">12</td>
                <td data-label="Product Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e313 d17544e320 ">&nbsp;</td>
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e313 d17544e322 ">Inactive</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e315 d17544e324 ">P300</td>
              </tr>
            </tbody>
          </table>When P1 is passed as the input value to the table, the rows in the table that’s grouped by Product Name field value P1 are looked up.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_example.png)

Example A decision table with these columns and rows is grouped by two input fields: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d17544e355">INPUT</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e357">OUTPUT</th>
              </tr>
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e360">Serial Number</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e362">Product</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e364">Fabric</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e366">Product CODE</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e355 d17544e360 ">1</td>
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e355 d17544e362 ">Shirt</td>
                <td data-label="Fabric" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e355 d17544e364 ">Cotton</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e357 d17544e366 ">P101</td>
              </tr>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e355 d17544e360 ">2</td>
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e355 d17544e362 ">Dress</td>
                <td data-label="Fabric" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e355 d17544e364 ">Silk</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e357 d17544e366 ">P202</td>
              </tr>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e355 d17544e360 ">3</td>
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e355 d17544e362 ">Dress</td>
                <td data-label="Fabric" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e355 d17544e364 ">Cotton</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e357 d17544e366 ">P200</td>
              </tr>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e355 d17544e360 ">4</td>
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e355 d17544e362 ">Shirt</td>
                <td data-label="Fabric" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e355 d17544e364 ">Linen</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e357 d17544e366 ">P108</td>
              </tr>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e355 d17544e360 ">5</td>
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e355 d17544e362 ">Shirt</td>
                <td data-label="Fabric" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e355 d17544e364 ">Cotton</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e357 d17544e366 ">P105</td>
              </tr>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e355 d17544e360 ">8</td>
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e355 d17544e362 ">Shirt</td>
                <td data-label="Fabric" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e355 d17544e364 ">Cotton</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e357 d17544e366 ">P202</td>
              </tr>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e355 d17544e360 ">9</td>
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e355 d17544e362 ">Dress</td>
                <td data-label="Fabric" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e355 d17544e364 ">Silk</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e357 d17544e366 ">P101</td>
              </tr>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e355 d17544e360 ">11</td>
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e355 d17544e362 ">Jacket</td>
                <td data-label="Fabric" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e355 d17544e364 ">&nbsp;</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e357 d17544e366 ">P303</td>
              </tr>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e355 d17544e360 ">12</td>
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e355 d17544e362 ">Jacket</td>
                <td data-label="Fabric" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e355 d17544e364 ">&nbsp;</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e357 d17544e366 ">P300</td>
              </tr>
            </tbody>
          </table>The table is grouped by the Product and Fabric fields. The rows are split into these smaller groups based on these unique combinations of values in the Product and Fabric fields:

- Shirt, Cotton
- Shirt, Linen
- Dress, Silk
- Dress, Cotton
- Jacket, <no value>

This group corresponds to the values Shirt and Cotton for the Product and Fabric fields.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d17544e469">INPUT</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e471">OUTPUT</th>
              </tr>
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e474">Serial Number</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e476">Product</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e478">Fabric</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e480">Product CODE</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e469 d17544e474 ">1</td>
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e469 d17544e476 ">Shirt</td>
                <td data-label="Fabric" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e469 d17544e478 ">Cotton</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e471 d17544e480 ">P101</td>
              </tr>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e469 d17544e474 ">5</td>
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e469 d17544e476 ">Shirt</td>
                <td data-label="Fabric" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e469 d17544e478 ">Cotton</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e471 d17544e480 ">P105</td>
              </tr>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e469 d17544e474 ">8</td>
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e469 d17544e476 ">Shirt</td>
                <td data-label="Fabric" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e469 d17544e478 ">Cotton</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e471 d17544e480 ">P202</td>
              </tr>
            </tbody>
          </table>This group corresponds to the values Shirt and Linen for the Product and Fabric fields respectively.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d17544e519">INPUT</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e521">OUTPUT</th>
              </tr>
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e524">Serial Number</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e526">Product</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e528">Fabric</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e530">Product CODE</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e519 d17544e524 ">4</td>
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e519 d17544e526 ">Shirt</td>
                <td data-label="Fabric" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e519 d17544e528 ">Linen</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e521 d17544e530 ">P108</td>
              </tr>
            </tbody>
          </table>This group corresponds to the values Dress and Silk for the Product and Fabric fields respectively.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d17544e551">INPUT</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e553">OUTPUT</th>
              </tr>
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e556">Serial Number</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e558">Product</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e560">Fabric</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e562">Product CODE</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e551 d17544e556 ">2</td>
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e551 d17544e558 ">Dress</td>
                <td data-label="Fabric" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e551 d17544e560 ">Silk</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e553 d17544e562 ">P202</td>
              </tr>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e551 d17544e556 ">9</td>
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e551 d17544e558 ">Dress</td>
                <td data-label="Fabric" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e551 d17544e560 ">Silk</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e553 d17544e562 ">P101</td>
              </tr>
            </tbody>
          </table>This group corresponds to the values Dress and Cotton for the Product and Fabric fields respectively.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d17544e593">INPUT</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e595">OUTPUT</th>
              </tr>
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e598">Serial Number</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e600">Product</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e602">Fabric</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e604">Product CODE</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e593 d17544e598 ">3</td>
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e593 d17544e600 ">Dress</td>
                <td data-label="Fabric" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e593 d17544e602 ">Cotton</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e595 d17544e604 ">P200</td>
              </tr>
            </tbody>
          </table>This group corresponds to the value Jacket and empty cells for the Product and Fabric fields respectively.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d17544e625">INPUT</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e627">OUTPUT</th>
              </tr>
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e630">Serial Number</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e632">Product</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e634">Fabric</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17544e636">Product CODE</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e625 d17544e630 ">11</td>
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e625 d17544e632 ">Jacket</td>
                <td data-label="Fabric" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e625 d17544e634 ">&nbsp;</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e627 d17544e636 ">P303</td>
              </tr>
              <tr class="">
                <td data-label="Serial Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e625 d17544e630 ">12</td>
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e625 d17544e632 ">Jacket</td>
                <td data-label="Fabric" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e625 d17544e634 ">&nbsp;</td>
                <td data-label="Product CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17544e627 d17544e636 ">P300</td>
              </tr>
            </tbody>
          </table>When the values Shirt and Cotton are provided as input for the lookup table, only the group where the Product and Fabric field values are Shirt and Cotton is looked up.