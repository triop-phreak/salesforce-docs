---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd701114638d30bbc8a81735364f84f5a76e04aeb5ddcd1cdf4ded3ee7bce4f0
title: Define Transaction-Scope and Group-Scope Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_constraint_studio_define_transaction_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_define_transaction_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7bbb6ac3bb7615bef5c15c1690414d8dedf6cf15e0e71843ee97759ebb44c248
description: Define rules that span multiple products, bundles, or product classes across a whole transaction, or that apply to a group of line items within the transaction.
products:
  - Revenue Cloud
release: "264"
---
# Define Transaction-Scope and Group-Scope Rules

Define rules that span multiple products, bundles, or product classes across a whole transaction, or that apply to a group of line items within the transaction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d247416e79">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d247416e79 ">To set up transaction and group-scope rules in Constraint Studio:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d247416e79 ">Product Configuration Constraints Designer permission set</td>

        </tr>
      </tbody>
    </table>

When you need logic across products, a bundle of bundles, or an entire transaction, use transaction-scope or group-scope rules. For example, define a rule across several products, or aggregate a value across bundles.

- **[Select Products or Product Classes for Transaction-Scope or Group-Scope Rules](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_select_products_for_transaction_rules.htm&release=264.0.0&type=5)**  
    Select the products and product classes that you want to apply rules to.
- **[Set Up a Transaction-Scope or Group-Scope Constraint or Rule](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_set_up_transaction_rule.htm&release=264.0.0&type=5)**  
    Add a constraint or rule that applies across a transaction, within a group of line items, or both.
- **[Define Variables for Transaction-Scope or Group-Scope Constraints or Rules](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_define_transaction_variables.htm&release=264.0.0&type=5)**  
    To aggregate values across products in the transaction or group, add variables. For example, use a variable to specify total memory across all bundles, or the total number of servers in a region.