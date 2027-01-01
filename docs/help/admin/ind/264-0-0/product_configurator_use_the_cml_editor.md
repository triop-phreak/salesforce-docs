---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8075bbf36aafbf788c059a5212567f0cd393968cd8a1acb7c395090acda0e0c
title: Use Code to Define Constraints and Rules in the CML Editor
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_use_the_cml_editor.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_use_the_cml_editor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 767aacc0ae81db7094799f37bfbff66e9cca22d4bc2a06f7ca4fcfd5b7fe9178
description: In the Constraint Builder, use Constraint Modeling Language (CML) code to define constraints and rules for a constraint model.
products:
  - Revenue Cloud
release: "264"
---
# Use Code to Define Constraints and Rules in the CML Editor

In the Constraint Builder, use Constraint Modeling Language (CML) code to define constraints and rules for a constraint model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d204228e83">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d204228e83 ">To create a constraint model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d204228e83 ">Product Configuration Constraints Designer permission set</td>

          </tr>
        </tbody>
      </table>

Complete the steps for Constraint Rules Engine setup before you work with constraint models. See [Set Up Configurator With Constraint Rules Engine](https://help.salesforce.com/s/articleView?id=ind.product_configurator_set_up_advanced_configurator.htm&type=5&language=en_US).

In the CML Editor, you add types for a constraint model to define constraints and rules. A type corresponds mainly to a product, product bundles, or product classification. There are also special types that work differently from the main types —  imported types from linked constraint models, and types corresponding to product component groups imported from Product Catalog Management (PCM). The CML Editor uses constraint modeling language (CML) to define constraint models. For more information on CML, see the [Constraint Modeling Language (CML) User Guide](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/cml_what_is_constraint_modeling_language.htm).

You can import data from Salesforce objects to include in CML code. See [Import Data from Salesforce Objects to Use in Constraint Models](https://help.salesforce.com/s/articleView?id=ind.product_configurator_import_object_data.htm&release=264.0.0&type=5 "Import data from a standard or custom Salesforce object to use in a table constraint in a constraint model. The imported data populates the columns and rows in the table constraint in CML, and saves you the step of manually entering the data.").

1. [Create a constraint model.](https://help.salesforce.com/s/articleView?id=ind.product_configurator_create_a_constraint_model.htm&release=264.0.0&type=5 "To create a constraint model, in the Constraint Models app, name the constraint model and specify a context definition.")
2. In the Constraint Models app, select the constraint model you want to modify.
3. On the Details page, select the version name of the constraint model.
4. In the Constraint Builder header in the upper left corner, select **CML Editor**.
5. To create a new constraint model, select **New Type**.
6. Give the type a name that refers to the product, product bundle, or product classification it modifies, such as Laptop. To make the new type a child of an existing type, select a parent type.
7. Select **Create**.
8. In the left pane, select the type name.
9. To define variables, relationships, or associations for the selected type, go to the tabs for Variables, Relationships, or Associations, and follow the prompts to enter and save the required information.
10. To edit existing variables, relationships, or associations in the respective tabs, from the quick-action menu, click **Edit**, and then make the needed changes.
11. To write or edit CML code directly and define your constraints and rules, work in the CML Editor code window.
12. Save your changes.
13. To make the constraint model available for use, select **Activate**.

After you save a constraint model, you can switch back and forth between the CML Editor and the Visual Builder. Use the Visual Builder to add or edit constraints and rules with point-and-click tools.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Some constraints and rules that you create in the CML Editor can't be edited in the Visual Builder because they're not part of the Visual Builder tools. If you try to edit one of those constraints or rules in the Visual Builder, a message prompts you to return to the CML Editor.