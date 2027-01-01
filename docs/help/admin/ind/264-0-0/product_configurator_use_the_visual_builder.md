---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8abaf1910a7dd23bd66544c236d232bdcdaec6d60040e44a686420434c22bc9b
title: Define Constraints and Rules with the Visual Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_use_the_visual_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_use_the_visual_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81c3e58491b3ce7588b733037cfba0bae9596d9f3e9494b8f6be4376ad8a7591
description: In the Constraint Builder, use point-and-click tools in the Visual Builder to define the constraints and rules for a constraint model. Add constraints and rules to easily configure products or product bundles.
products:
  - Revenue Cloud
release: "264"
---
# Define Constraints and Rules with the Visual Builder

In the Constraint Builder, use point-and-click tools in the Visual Builder to define the constraints and rules for a constraint model. Add constraints and rules to easily configure products or product bundles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d137391e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d137391e79 ">To create a constraint model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d137391e79 ">Product Configuration Constraints Designer permission set</td>

          </tr>
        </tbody>
      </table>

Complete the steps for Constraint Rules Engine setup before you work with constraint models. See [Set Up Configurator With Constraint Rules Engine](https://help.salesforce.com/s/articleView?id=ind.product_configurator_set_up_advanced_configurator.htm&type=5&language=en_US).

When you import a bundle with the Visual Builder, product classes are imported, but the class attributes aren't imported. You can add attributes manually in the CML Editor. For more information on working in the CML Editor, see [Use Code to Define Constraints and Rules in the CML Editor](https://help.salesforce.com/s/articleView?id=ind.product_configurator_use_the_cml_editor.htm&type=5&language=en_US).

1. [Create a constraint model.](https://help.salesforce.com/s/articleView?id=ind.product_configurator_create_a_constraint_model.htm&release=264.0.0&type=5 "To create a constraint model, in the Constraint Models app, name the constraint model and specify a context definition.")
2. In the Constraint Models app, select the constraint model you want to modify.
3. On the Details page, select the version name of the constraint model.
4. To add a new item, click **Add Item**, select **Product**, and then click **Next**.
5. Select the item or items that you want to add to the constraint model, and then save your changes.
    
    When you add a bundle, its product component groups and their cardinality are automatically imported from Product Catalog Management (PCM). The entire bundle structure is visible in the left panel, with child products and product classifications grouped into the respective product component groups. However, you can’t define constraints or rules at the group level.
6. Under Products, select the item that you want to add a constraint or rule to.
7. In the Visual Builder window, click ![Plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/constraint-builder-plus-icon.png).
8. Select a constraint or rule type.
9. To define the constraint or rule for the selected item, add one or more expressions.
10. To create more advanced conditions, you can also group multiple expressions. To do this, define a grouping logic. Use expression numbers within parentheses ‘()’ to form groups, and connect them with 'and', 'or', or 'xor' operators.
    
    For example, (1 and 2) or (3 and 4).
    
    If you don’t define a specific grouping logic, all expressions are by default combined using an ‘and’ operator.
11. Add more constraints or rules as needed, and add expressions to them.
12. Save the constraint model.
13. To make the constraint model available for use, select **Activate**.

After you save a constraint model, you can switch back and forth between the Visual Builder and the CML Editor. Use the CML Editor to view and edit code for the constraint model. For more information on CML, see the [Constraint Modeling Language (CML) User Guide](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/cml_what_is_constraint_modeling_language.htm).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Some constraints and rules you create in the CML Editor can't be changed in the Visual Builder because they aren't part of the Visual Builder tools. These are labeled in the Visual Builder as not editable.