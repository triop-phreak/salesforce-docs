---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82ac897c43ebdfbd2a6362640179ba952daa5399c1a9477103b337b59c7270e6
title: Manage Qualification Rule Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_manage_qual_rule_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_manage_qual_rule_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d12b6a8631b69ce7cac99eb8b692443020895e9613470b0043954fa7f5cc9f56
description: To fine-tune your qualification rules, modify or deactivate its components.
products:
  - Revenue Cloud
release: "264"
---
# Manage Qualification Rule Components

To fine-tune your qualification rules, modify or deactivate its components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

#### See Also

- [Simulate and Active a Qualification Rule Procedure](https://help.salesforce.com/s/articleView?id=ind.product_catalog_simulate_and_activate_a_qualification_rule_procedure.htm&release=264.0.0&type=5 "Before you activate your qualification rule procedure, run simulations to test whether the rules you defined in the decision table are accurate and give you the desired output. If your rule procedure doesn’t work as expected, edit the values and simulate again. When you’re satisfied, activate the rule procedure version.")

## Deactivate a Qualification Rule Procedure Version

You can’t edit active rule procedures. To edit a rule procedure, first deactivate the version.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74833e111">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74833e111 ">To deactivate a qualification rule procedure:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74833e111 ">
                <span>Manage Product Catalog</span>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74833e111 ">To use a decision table: </td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74833e111 ">Rules Engine Runtime</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74833e111 ">To create a context definition:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74833e111 ">
                <span>Context Service Admin</span>
              </td>

            </tr>
          </tbody>
        </table>

1. From the Product Catalog Management app’s home page, click **Qualification Rules Procedures**.
2. From the Qualification Procedures list view, click a qualification.
3. On the Qualification Procedures details page, click the qualification procedure under Qualification Procedure Versions.
4. On the expression set builder page, click **Deactivate**.
    
    You can now edit the qualification rule procedure. After you save your changes, activate the rule procedure.

## Edit a Qualification Rule Procedure

Edit a qualification rule procedure, or add new fields in the associated decision table and context definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74833e218">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74833e218 ">To create a qualification rule procedure:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74833e218 ">
                <span>Manage Product Catalog</span>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74833e218 ">To use a decision table: </td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74833e218 ">Rules Engine Runtime</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74833e218 ">To create a context definition:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74833e218 ">
                <span>Context Service Admin</span>
              </td>

            </tr>
          </tbody>
        </table>

1. [Add Custom Fields](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US) to the qualification rule objects as necessary.
2. Modify or add nodes and attributes in an active context definition.
    1. Deactivate the qualification and pricing procedures that are using the context definition.
    2. Deactivate the context definition.
    3. Edit the nodes and attributes.
    4. Activate the context definition.
3. To add nodes and attributes to a context definition, [edit the context definition](https://help.salesforce.com/s/articleView?id=ind.context_service_view_edit_saved_context_definitions.htm&type=5&language=en_US).
4. Deactivate the decision table, update the decision table to use the new fields, and then activate the decision table.
5. To create a new version of the qualification rule procedure, update the qualification rule procedure and add mappings to the new fields.
6. Simulate the updated qualification procedure version, and then activate it if it meets your requirements.

## Deactivate a Decision Table in Revenue Cloud

You can’t edit active decision tables. Deactivate a decision table, add new rules or modify existing rules, and then activate the decision table. The changes don't take effect until you deactivate and activate the decision table.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74833e364">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74833e364 ">To deactivate the decision table:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74833e364 ">
                <p>
                  <span>Manage Product Catalog</span>
                </p>
                <p>AND</p>
                <p>Rules Engine Designer</p>
                <p>AND</p>
                <p style="margin-bottom:0;">Context Service Runtime</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74833e364 ">To use a decision table: </td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74833e364 ">Rules Engine Runtime</td>

            </tr>
          </tbody>
        </table>

1. From the Product Catalog Management app’s home page, click **Qualification Rules**.
2. From the Qualification Decision Tables list view page, click the decision table that you want to deactivate.
3. Click **Deactivate**.
    
    You can now edit the decision table to add new qualification rules, or delete or edit existing qualification rules. After you save your changes, activate the decision table. When you activate the decision table, the changes to the rules are applied to the objects, and the decision table shows the new rules.