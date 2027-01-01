---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 403f537f93c5e6e28c088763b94d29a314729d8582b4c88d81a8344f8246824f
title: Use Source Field Aliases in Expression Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/use_field_aliases_in_expression_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.use_field_aliases_in_expression_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 511295739e7746f538ebab4e23033871f8ebd30d8adbd7de0901781979668d3f
description: Use field aliases to use object fields as variables in expression set conditions.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Use Source Field Aliases in Expression Sets

Use field aliases to use object fields as variables in expression set conditions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25890e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25890e69 ">To create a field alias:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25890e69 ">System Administrator</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25890e69 ">To use a field alias as a variable in an expression set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25890e69 ">Rules Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25890e69 ">To run an expression set that uses field aliases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25890e69 ">Rules Engine Runtime</td>

          </tr>
        </tbody>
      </table>

1. Open the expression set version in Expression Set Builder.
    
    For more information, see [Manage Expression Sets](https://help.salesforce.com/s/articleView?id=ind.bre_manage_expression_sets.htm&release=264.0.0&type=5 "Learn how to clone an expression set, open an expression set version in the builder, and deactivate an expression set version.")
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)
    
    Note You can modify only inactive expression set versions.
2. Add a step element that supports defining a formula or a condition.
3. Use field aliases either as variables in the formula or as conditions in a selected element including business elements:
    
    - Use field aliases in formulas:
        
        1. In the Formula field of the selected step element, search for and select the name of the object alias to view the object's field aliases.
            
            ![Field aliases search results.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/object_alias_formula_field.png)
            
            ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_tip.png)
            
            Tip To see the object aliases available in an expression set, click ![Resource manager icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/resource_manager.png), and then expand Object Aliases.
        2. Select a field alias.
        3. Select an output variable.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)
        
        Note You can’t use field aliases as output variables.
    - Use field aliases in conditions:
        1. In the Resource field of the selected step element, scroll down to the Object Aliases section.
        2. To view the field aliases under an object alias, select the object alias.
        3. Select a field alias.
        4. Select an operator.
        5. In the Value field, enter a supported variable, constant, or field alias.
4. Save your changes.