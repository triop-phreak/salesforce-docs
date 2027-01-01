---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0dc32f8cfe74980ab811ca4884b4e02e057524b893a4f8544dfb57fc95a7576
title: Define Variables for Transaction-Scope or Group-Scope Constraints or Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_constraint_studio_define_transaction_variables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_define_transaction_variables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d97fe1fa94b42c11ef62013c32048ba109e540b911f26ff8160808ddb543f0f
description: To aggregate values across products in the transaction or group, add variables. For example, use a variable to specify total memory across all bundles, or the total number of servers in a region.
products:
  - Revenue Cloud
release: "264"
---
# Define Variables for Transaction-Scope or Group-Scope Constraints or Rules

To aggregate values across products in the transaction or group, add variables. For example, use a variable to specify total memory across all bundles, or the total number of servers in a region.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d38517e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38517e81 ">To set up transaction and group-scope rules in Constraint Studio:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38517e81 ">Product Configuration Constraints Designer permission set</td>

          </tr>
        </tbody>
      </table>

Variables for transaction-scope or group-scope rules are similar to variables for simple and bundled products, but for a transaction-scope or group-scope rule variable, you specify a scope. See [Define Variables for a Simple or Bundled Product](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_define_product_variables.htm&release=264.0.0&type=5 "Create variables to calculate or reuse values in your rules, in addition to the attributes already defined in PCM.").

1. In the left column, click the Variables icon (![Variables icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_constraint_studio_variables_icon.png)).
2. Enter a variable name. Use only letters, numbers, and underscores.
3. Select the scope.
    - Transaction: the rule applies across the entire transaction.
    - Group: the rule applies within a group of line items. To apply the rule only when the group is ramped, select **Ramped Groups**.
    - Both: the rule applies at both the transaction and group levels.
4. Select an option for Evaluation Timing to specify when the variable is evaluated: before configuration, during configuration, after configuration, or never.
    
    The default setting is None.
5. Select the data type.
6. Select the variable type, and then enter the required information for the selected type.
    
    - Domain: an allowed set of values
    - Value: a single literal value
    - Expression: a calculated value
    
    Optionally, enter a default value.
7. Add the variable.