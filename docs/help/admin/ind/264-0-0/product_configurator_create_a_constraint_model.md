---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55d011a726d3fc0154dea7473992adb162592736ae596b1c1e69e4260f88350c
title: Create a Constraint Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_create_a_constraint_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_create_a_constraint_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a68481f95319460a9ae2588309699cb2d1b70d06fffa34c622f4d60821c9492
description: To create a constraint model, in the Constraint Models app, name the constraint model and specify a context definition.
products:
  - Revenue Cloud
release: "264"
---
# Create a Constraint Model

To create a constraint model, in the Constraint Models app, name the constraint model and specify a context definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89966e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89966e67 ">To create a constraint model:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89966e67 ">Product Configuration Constraints Designer permission set</td>
          </tr>
        </tbody>
      </table>

Complete the steps for Constraint Rules Engine setup before you create a constraint model. See [Set Up Configurator With Constraint Rules Engine](https://help.salesforce.com/s/articleView?id=ind.product_configurator_set_up_advanced_configurator.htm&type=5&language=en_US).

1. From the App Launcher, find and select **Constraint Models**.
2. Click **New Constraint Model**.
3. Enter a name and API name for the constraint model.
4. Select the active sales transaction context definition that the cfgStatus node is mapped to.
5. Save the constraint model.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Deleting or restoring constraint models isn't currently supported.

- **[Define Constraints and Rules with the Visual Builder](https://help.salesforce.com/s/articleView?id=ind.product_configurator_use_the_visual_builder.htm&release=264.0.0&type=5)**  
    In the Constraint Builder, use point-and-click tools in the Visual Builder to define the constraints and rules for a constraint model. Add constraints and rules to easily configure products or product bundles.
- **[Constraint and Rule Types in the Visual Builder](https://help.salesforce.com/s/articleView?id=ind.product_configurator_visual_builder_constraint_and_rule_types.htm&release=264.0.0&type=5)**  
    The Visual Builder provides point-and-click tools for you to easily define constraints and rules for a constraint model. Use the basic logic constraint, the conditional logic constraint, the message rule, the require rule, the exclude rule, the hide/disable rule, and the preference rule to author complex configurations for products and product bundles in your catalog.
- **[Use Code to Define Constraints and Rules in the CML Editor](https://help.salesforce.com/s/articleView?id=ind.product_configurator_use_the_cml_editor.htm&release=264.0.0&type=5)**  
    In the Constraint Builder, use Constraint Modeling Language (CML) code to define constraints and rules for a constraint model.
- **[Variables, Relationships, and Associations in Constraint Models](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_model_variables_relationships_associations.htm&release=264.0.0&type=5)**  
    To define how a constraint model configures products, create variables, relationships, and associations for the constraint model.
- **[Set Up Custom Labels for Run-Time Message Translation](https://help.salesforce.com/s/articleView?id=ind.product_configurator_set_up_translation_labels.htm&release=264.0.0&type=5)**  
    Enable translations for run-time messages defined in your constraint model by creating unique, translatable custom labels for the messages. The labels you set up replace the original static message text in the CML to facilitate translation. During run time, the messages appear in different languages, based on the sales reps’ locale and the translation settings of their Salesforce org. With this support, sales reps can see important configuration information in their local languages, which accelerates troubleshooting and improves usability.
- **[Import Data from Salesforce Objects to Use in Constraint Models](https://help.salesforce.com/s/articleView?id=ind.product_configurator_import_object_data.htm&release=264.0.0&type=5)**  
    Import data from a standard or custom Salesforce object to use in a table constraint in a constraint model. The imported data populates the columns and rows in the table constraint in CML, and saves you the step of manually entering the data.
- **[Load Product Defaults from PCM to a Constraint Model](https://help.salesforce.com/s/articleView?id=ind.product_configurator_load_product_defaults.htm&release=264.0.0&type=5)**  
    Include product defaults defined in Product Catalog Management (PCM), such as attributes, attribute values, and custom and standard fields, when you import products to a Constraint Modeling Language (CML) constraint model.