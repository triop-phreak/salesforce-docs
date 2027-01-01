---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe06d2baa5d9c14a4144a5f1367729b2bd667a4e76659622e265c8af3897898e
title: Setting Up an Attribute Configuration Rule to Modify Attributes Across Line Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_setting_up_a_vlocity_attribute_configuration_rule_to_modify_attributes_across_line_items.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_setting_up_a_vlocity_attribute_configuration_rule_to_modify_attributes_across_line_items.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7cdae57592586d6f7c8d7019584416ddb99fb38d2fdb85b915fa9eff93643728
description: This topic provides an example of how to define a configuration rule in which a parent line item modifies the attributes of a child line item.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Setting Up an Attribute Configuration Rule to Modify Attributes Across Line Items

This topic provides an example of how to define a configuration rule in which a parent line item modifies the attributes of a child line item.

In this example, the parent must have a quantity greater than one and an attribute memory size of 16GB.

![Attribute Modification Rule](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/vlocity_rule__attribute_modification_rule_salesforce_developer_edition.jpg)

In this example, you create a configuration rule with one action. Pair the action with a filter to qualify the triggering product that checks the quantity and the memory attribute value. Create configuration rules against the Line item objects (Opportunity Line Item, Quote Line Item, or Order Item). This example is for the Order Item, with a product relationship of type Modify Attributes, and an action parameter JSON describing the actions to be against the target line item.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note Ensure that the Has Rule flag is enabled for each attribute that has a rule. If the flag isn’t enabled for an attribute, the runtime user interface bypasses the required APIs and the rule doesn’t apply to the attribute. You can enable the Has Rule flag from Vlocity Product Designer. For more information, see [Enable the Has Rule flag](https://help.salesforce.com/s/articleView?id=ind.comms_attribute_and_picklist_overrides_for_the_object_type_and_at_the_product_level.htm&release=264.0.0&type=5 "An attribute can be associated with a picklist that has possible values for the attribute. You can set the default value of an attribute. When you associate the attribute with an object type, child object types and products inherit the attribute but can override it.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note You must set the CPQ Configuration Setup setting 'ResetUserValueForPCP=true’, while migrating to Standard Cart APIs. This verifies both the Include and Exclude Constraint rules function correctly at runtime, especially if you're switching between multiple rules.

Verify that the has rule flag is enabled for each attribute with a rule. Failure to set that flag results in the runtime user interface bypassing the required APIs, so the rule will not apply.

![Product Detail](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/product_test_attribute_config_prod__salesforce.jpg)

Product relationship of type Modify Attributes considerations:

- The rule supports two attribute modification contexts: Bundle and Cart. Selecting **Bundle** causes the rule to apply the actions to the related product within the same bundle of the triggering line item. Selecting **Cart** applies the actions to the related product within the cart.
- The action parameters JSON can be created using the product configuration procedure editor. Once created the JSON can be moved to the product relationship. Make sure to delete the mock product configuration procedure once the JSON is copied.
- The rule supports a self action by leaving the related product field empty, the actions are applied to the triggering product.

To create the rule:

1. Verify the Prerequisites are Configured.
2. Create the Product Relationship.
3. Create the Entity Filter.
4. Create the Rule in the Vlocity Rule Builder.

## Verify the Prerequisites are Configured

Before configuring the rule:

- Create all the entity filters used within the rule actions.
- Create all the action procedures used within the rule actions.

## Create the Product Relationship

This product relationship defines the triggering product Test Attribute Config Prod which modifies the attributes of the related product Test Attribute Config Prod Child1 in the context of the cart applying the defined action parameters.

![Test Attribute Config Prod](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/product_relationship__test_attribute_config_prod_modifies_test_attribute_config_prod_child_1.jpg)

For the Actions Parameter field, see Create Action Parameter JSON with Product Configuration Procedure.

## Create the Entity Filter

This entity filter is associated with the rule action to qualify the triggering line item that checks if the memory size is equal to 16GB and the quantity is larger than 1.

![Entry Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/vlocity_entity_filter__memory_size_is_16gb_and_quantity___1___salesforce___developer_edition.jpg)

## Create the Rule in the Vlocity Rule Builder

To create the rule:

1. Navigate to the Rules tab.
2. Click **New**.
3. Associate all the elements with one another.

## Create Action Parameter JSON with Product Configuration Procedure

Product relationships use JSON for the action parameters. To generate this JSON, create a product configuration procedure.

Before You Begin

- Create the required product.
- Create the required attributes and, if applicable, picklists.

After you save the product configuration procedure, you can view the **Action Parameters** code on its Details tab. You can copy the code and paste it into a product relationship's **Action Parameters** field.

1. In the Product Configuration Procedures tab, click **New**.
    
    To open the Product Configuration Procedures tab, search for it from the App Launcher.
2. Enter a name for the configuration, and select a product.
    
    To search for a product, you must enter at least one character, and then click the magnifying glass icon. You can then select a product from the results, and click **Save**.
3. Select an attribute to modify.
4. Click the **+** button to add a configuration line for the attribute.
5. Click **Add Action**.
6. Select an applicable action.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146315e410">
                      <p style="margin-bottom:0;">Action</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146315e416">
                      <p style="margin-bottom:0;">Description</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d146315e410 ">
                      <p style="margin-bottom:0;">Constrain</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d146315e416 ">
                      <p style="margin-bottom:0;">Include or exclude certain picklist entries.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d146315e410 ">
                      <p style="margin-bottom:0;">Assign</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d146315e416 ">
                      <p style="margin-bottom:0;">Assign a value to any type of attribute.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d146315e410 ">
                      <p style="margin-bottom:0;">Disable</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d146315e416 ">
                      <p style="margin-bottom:0;">Disable an attribute of any type.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d146315e410 ">
                      <p style="margin-bottom:0;">Require</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d146315e416 ">
                      <p style="margin-bottom:0;">Mark an attribute of any type as required.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d146315e410 ">
                      <p style="margin-bottom:0;">Hide</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d146315e416 ">
                      <p style="margin-bottom:0;">Hide attribute in the UI. The attribute definition is still in the JSON, but it's hidden from the user.</p>
                    </td>

                  </tr>
                </tbody>
              </table>
7. Select the action type, which varies depending on the action.
    
    - Disable, Require, and Hide have Yes and No options.
    - Constrain has Exclude and Include options.
    - Assign has no action types.
8. Select an attribute value.
    
    - For Constrain, select the attribute to include or exclude.
    - For Assign, enter the value to set for the attribute.
    - Disable, Require, and Hide require no attribute value.
9. Click **Save** after you specify all the attribute actions and values for a product.
10. In the Details tab for the saved configuration, copy the JSON for the **Action Parameters** field, and paste it to your Product Relationship.
    
    ![Action Parametrs field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_adv_rules_json_prod_config_procedure.png)