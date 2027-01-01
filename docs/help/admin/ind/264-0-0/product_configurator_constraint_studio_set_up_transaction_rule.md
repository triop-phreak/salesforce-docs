---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1acecce0113e5e3f2c8483688623177d2c2d79ace27badc4e93a4ab9ca101861
title: Set Up a Transaction-Scope or Group-Scope Constraint or Rule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_constraint_studio_set_up_transaction_rule.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_set_up_transaction_rule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24acfed057895bf0936b99cfaef3abe136e84b859956fd8262c895da423db509
description: Add a constraint or rule that applies across a transaction, within a group of line items, or both.
products:
  - Revenue Cloud
release: "264"
---
# Set Up a Transaction-Scope or Group-Scope Constraint or Rule

Add a constraint or rule that applies across a transaction, within a group of line items, or both.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d80095e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80095e81 ">To set up transaction and group-scope rules in Constraint Studio:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80095e81 ">Product Configuration Constraints Designer permission set</td>

          </tr>
        </tbody>
      </table>

1. In the left column, click the Constraints icon (![Constraints icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_constraint_studio_constraints_icon.png)).
2. Next to the constraint type you want to add, click Add (+).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note For simple products, only Constraint, Message, and Rule constraint types are available.
3. Enter a constraint name and description.
4. For a term-defined transaction or group, enter the start date and end date.
5. Select the scope.
    - Transaction: the rule applies across the entire transaction.
    - Group: the rule applies within a group of line items. To apply the rule only when the group is ramped, select **Ramped Groups**.
    - Both: the rule applies at both the transaction and group levels.
6. Add expressions to define attributes and formulas for the product.
    
    - To prevent the constraint rules engine from changing an operand, select **Protect**.
    - To build advanced logic, add more expressions and define grouping logic, connected with `and`, `or`, or `->` (implies). For example, `(1 and 2) or 3`. For more information on expressions and logic, see [How Constraint Studio Works](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_how_it_works.htm&release=264.0.0&type=5 "A constraint model is made up of the rules, constraints, variables, and controls that the Constraint Rules Engine uses to keep each product configuration valid. Learn how these elements fit together, how a rule's scope determines where it applies, and how your changes take effect when you publish, so that your configuration logic behaves the way you intend.").
7. Choose options for the selected constraint type.
    - Auto-Exclude: select a target product to exclude
    - Auto-Include: specify the included product as required or default, and select a product to include
    - Constraints: select a constraint type to define how the constraint is applied
    - Message: select message severity and enter message text
    - Recommend: select a product or product component to recommend
    - Rule: select an action to hide, disable, or show, and select a product or product component
8. For Auto-Exclude, Auto-Include, Constraint, Recommend, and Rule, enter an optional message to display at run time.
9. To include the constraint when you publish the constraint model, turn on **Activate**.
    
    For more information on publishing a constraint model, see [Validate and Publish the Constraint Model](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_validate_and_publish.htm&release=264.0.0&type=5 "Review everything defined in the constraint model and publish the model to put your activated rules and constraints into effect.").
10. Save the constraint.