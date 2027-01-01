---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d35f592b9a65f5a26ecf6bd38b5813322a6c3bf6cbbcc0642a4d6fa665765018
title: Set Up a Constraint or Rule for a Simple or Bundled Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_constraint_studio_set_up_product_constraint.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_set_up_product_constraint.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3be21881836aae03516e58159986ae3044f67801c895603ca711581c4917db40
description: Add a constraint or rule on the Constraints tab to control how sales reps configure a simple or bundled product.
products:
  - Revenue Cloud
release: "264"
---
# Set Up a Constraint or Rule for a Simple or Bundled Product

Add a constraint or rule on the Constraints tab to control how sales reps configure a simple or bundled product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d122318e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122318e81 ">To set up rules and constraints in Constraint Studio:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122318e81 ">Product Configuration Constraints Designer permission set</td>

          </tr>
        </tbody>
      </table>

Define your products, bundles, and attributes in Product Catalog Management (PCM), and complete the setup steps for Constraint Rules Engine. See [Set Up Constraint Rules Engine for Product Configurator](https://help.salesforce.com/s/articleView?id=ind.product_configurator_set_up_constraints_engine.htm&release=264.0.0&type=5 "Before you define product configuration rules and constraints by using Constraint Rules Engine, set up Constraint Rules Engine for Product Configurator.").

1. From the App Launcher, find and select **Products**.
2. In the Products list view, select the product you want to define rules for.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note To define a constraint for an individual product in a bundle, open the Structure tab and select a child product.
3. Navigate to the **Constraints** tab.
4. In the left column of the Constraints tab, click the Constraints icon (![Constraints icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_constraint_studio_constraints_icon.png)).
5. Next to the constraint type you want to add, click Add (+).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note For simple products, only the Constraint, Message, and Rule constraint types are available.
6. Enter a constraint name and description.
7. For a term-defined product, enter the start date and end date.
8. Add expressions to define attributes and formulas for the product.
    
    - To prevent the constraint rules engine from changing an element, select **Protect**. This option is available only for a Constraints type rule.
    - To build advanced logic, add more expressions and define grouping logic, connected with `and`, `or`, or `->` (implies). For example, `(1 and 2) or 3`. For more information on expressions and logic, see [How Constraint Studio Works](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_how_it_works.htm&release=264.0.0&type=5 "A constraint model is made up of the rules, constraints, variables, and controls that the Constraint Rules Engine uses to keep each product configuration valid. Learn how these elements fit together, how a rule's scope determines where it applies, and how your changes take effect when you publish, so that your configuration logic behaves the way you intend.").
9. Choose options for the selected constraint type.
    - Auto-Exclude: select a target product to exclude
    - Auto-Include: specify the included product as required or default, and select a product to include
    - Constraints: select a constraint type to define how the constraint is applied
    - Message: select message severity and enter message text
    - Recommend: select a product or product component to recommend
    - Rule: select an action to hide, disable, or show, and select a product or product component
10. For Auto-Exclude, Auto-Include, Constraint, Recommend, and Rule, enter an optional message to display at run time.
11. To include the constraint when you publish the constraint model, turn on **Activate**.
    
    For more information on publishing a constraint model, see [Validate and Publish the Constraint Model](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_validate_and_publish.htm&release=264.0.0&type=5 "Review everything defined in the constraint model and publish the model to put your activated rules and constraints into effect.").
12. Save the constraint.

For more information on constraint types, see [Rule and Constraint Types in Constraint Studio](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_rule_and_constraint_types.htm&release=264.0.0&type=5 "Constraint Studio provides several rule and constraint types, each of which controls a product configuration in a different way. Review what each type does so you can choose the right one.").