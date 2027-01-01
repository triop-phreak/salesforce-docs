---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66bc2e09adfddc6a633ca56e3df448c99a01cda3b8ebe37a3a5c96e8ab962723
title: Manage Expression Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/bre_manage_expression_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.bre_manage_expression_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 154f4aa2575c0cf58124105cf0a8ac1ac95a438ce0add39113e67129d94ae34c
description: Learn how to clone an expression set, open an expression set version in the builder, and deactivate an expression set version.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Manage Expression Sets

Learn how to clone an expression set, open an expression set version in the builder, and deactivate an expression set version.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12060e73">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12060e73 ">To create, edit, activate, and delete an expression set and its versions:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12060e73 ">Rule Engine Designer</td>

            </tr>
          </tbody>
        </table>

- **[Clone an Expression Set](https://help.salesforce.com/s/articleView?id=ind.bre_manage_expression_sets.htm&release=264.0.0&type=5)**  
    To copy an expression set along with all its versions, use the Clone option on the record detail page of an expression set. When you clone an expression set, all the cloned versions are in an inactive state.
- **[Open an Expression Set Version in Expression Set Builder](https://help.salesforce.com/s/articleView?id=ind.bre_manage_expression_sets.htm&release=264.0.0&type=5)**  
    Open an expression set version in Expression Set Builder to view the version steps, modify the configuration, or simulate the version to test whether the version steps work as expected. You can modify only inactive expression set versions.
- **[Save an Expression Set Version in Expression Set Builder](https://help.salesforce.com/s/articleView?id=ind.bre_manage_expression_sets.htm&release=264.0.0&type=5)**  
    Save an expression set version within a new expression set or as a new version within the existing expression set. This allows you to make updates without cloning the entire set and its versions, and customize the name and version number for easier identification.
- **[Deactivate an Expression Set Version](https://help.salesforce.com/s/articleView?id=ind.bre_manage_expression_sets.htm&release=264.0.0&type=5)**  
    Active expression set versions can’t be edited. To edit an expression set version, deactivate the version first.

## Clone an Expression Set

To copy an expression set along with all its versions, use the Clone option on the record detail page of an expression set. When you clone an expression set, all the cloned versions are in an inactive state.

1. Click ![App explorer icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/app_explorer.png), and then find and select **Business Rules Engine**.
2. Click the app navigation menu, and then select **Expression Sets**.
3. Select an expression set from the list.
4. On the record detail page of the selected expression set, click **Clone**.
5. To prevent naming conflict, enter a unique name for the cloned expression set.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_warning.png)
    
    Warning To retain the object field aliases or business elements associated with the expression set's usage type, don't change the usage type while cloning the expression set.
6. Save the expression set.

## Open an Expression Set Version in Expression Set Builder

Open an expression set version in Expression Set Builder to view the version steps, modify the configuration, or simulate the version to test whether the version steps work as expected. You can modify only inactive expression set versions.

1. Click ![App explorer icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/app_explorer.png), and then find and select **Business Rules Engine**.
2. Click the app navigation menu, and then select **Expression Sets**.
3. Select an expression set from the list.
4. On the Details tab, in the Expression Set Versions area, select the version.
    
    The version opens in the expression set builder.

## Save an Expression Set Version in Expression Set Builder

Save an expression set version within a new expression set or as a new version within the existing expression set. This allows you to make updates without cloning the entire set and its versions, and customize the name and version number for easier identification.

1. Click ![App explorer icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/app_explorer.png), and then find and select **Business Rules Engine**.
2. Click the app navigation menu, and then select **Expression Sets**.
3. Select an expression set from the list.
4. On the Details tab, in the Expression Set Versions area, select the version.
    
    The version opens in the expression set builder.
5. Click **Save As**.
    
    You can either save the version in a new expression set or as a new version in the current expression set.
    
    ![Save as Expression Set and Expression Set Version](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/save_as_es_version.png)
6. To save the selected version in a new expression set, click **New Expression Set**.
    1. Enter the expression set name.
    2. Select the context definition.
    3. Enter the rank and select the activate checkbox.
    4. Save the selected expression set version in the new expression set.
        
        The expression set version is now ready to be invoked.
    5. To make changes, deactivate the expression set version, make the desired changes, and activate it again.
7. To save the selected version as a new version in the same expression set, click **New Expression Set Version**.
    1. Enter the expression set version name.
    2. Enter the expression set version number.
    3. Save the new expression set version in the current expression set.
    4. Make the desired changes in the expression set version and activate it.

## Deactivate an Expression Set Version

Active expression set versions can’t be edited. To edit an expression set version, deactivate the version first.

1. From the app navigation menu of Business Rules Engine, select **Expression Sets**.
2. From the expression set list, click the expression set that has the version that you want to deactivate.
3. On the Details tab, in the Expression Set Versions area, select the version.
    
    The version opens in the expression set builder.
4. Click **Deactivate**.