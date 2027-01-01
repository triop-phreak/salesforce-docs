---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fbf19c93ea35ff27f3a17665ee4cc6b243829c32c81ccef976cc5ffaa66b32e
title: Manage Configuration Rules with Business Rules Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_create_a_configuration_rule.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_create_a_configuration_rule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1ac97510bd9693803d8fbfd2714a0938d064557e175317bda31d27dde6c04cd
description: Reduce configuration errors, and easily manage product validation and compatibility by using configuration rules.
products:
  - Revenue Cloud
release: "264"
---
# Manage Configuration Rules with Business Rules Engine

Reduce configuration errors, and easily manage product validation and compatibility by using configuration rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91542e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91542e79 ">To manage configuration rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91542e79 ">Manage Configurator with Business Rules Engine</td>

          </tr>
        </tbody>
      </table>

Before you create configuration rules, make sure that your Salesforce admin has [set up Business Rules Engine for Product Configurator](https://help.salesforce.com/s/articleView?id=ind.product_configurator_set_up_business_rules_engine.htm&release=264.0.0&type=5 "Before you define product configuration rules by using Business Rules Engine, set up Business Rules Engine for Product Configurator.").

Keep these considerations in mind when defining configuration rules.

- If you deactivate a child product, remove all the references to the product in configuration rules to prevent errors.
- If you have an active rule on a product attribute or product bundle, and modify the attribute or bundle in the product catalog, the Product Configurator fails if the rule and the catalog are out of sync. To correct this error, deactivate the rule, update it to be consistent with product catalog data, and then activate the rule.
- If you create a configuration rule on a product bundle to run on a product, such as adding the product to the bundle, the configuration rule fails if the product has default attribute values that prevent the user from configuring the product.
- For configuration rules created before Summer '25 and containing a condition with the NetUnitPrice sub-condition, the name of the NetUnitPrice sub-condition appears as ItemDetailNetUnitPrice from Summer '25.

## Create a Rule

Create rules to validate configurations of products, product bundles, or transactions.

1. From the home page of the Product Catalog Management app, click **Product Configuration Rules**.
2. Click **New**.
3. In the Rules Details page, specify these details:
    1. Enter a name for the configuration rule.
        
        The API name automatically populates.
    2. Enter a description for the configuration rule.
    3. Enter the rule duration.
    4. Select the rule status.
    5. To determine when this rule runs, enter the rule sequence.
        
        When multiple rules trigger together, rules with lower numbers run first.
4. Click **Next**.
5. In the Rule Criteria page, specify these details:
    1. Select the rule scope. See [Rule Scope](https://help.salesforce.com/s/articleView?id=ind.product_configurator_configuration_rule_details.htm&release=264.0.0&type=5 "Configuration rules streamline the product configuration experience and reduce configuration errors.").
    2. Specify the conditions to run the rule.
        
        To further refine a condition, add sub-conditions. A sub-condition evaluates a field or product attribute for the item in the parent condition. Select **Add Field** to add a field sub-condition, or select **Add Attribute** to add a product attribute sub-condition.
        
        For example, a condition can identify a product or product classification, and its sub-conditions can limit the rule to items with specific field values or product attribute values.
        
        Each rule supports up to three conditions and nine sub-conditions. Currently, the system supports only the AND logical operand between conditions. So, the rule runs only when all the conditions are met
    3. Specify the action to take when the conditions are met. See [Actions](https://help.salesforce.com/s/articleView?id=ind.product_configurator_configuration_rule_details.htm&release=264.0.0&type=5 "Configuration rules streamline the product configuration experience and reduce configuration errors.").
        
        Each rule supports up to three actions. You can add a message for each action. The type of message depends on the type of action.
6. Save your changes.

## Edit a Rule

To add, update, or delete rule conditions and actions, modify the rule details or the rule criteria.

1. From the home page of the Product Catalog Management app, click **Product Configuration Rules**.
2. From the quick action menu next to the configuration rule that you want to edit, select **Edit Rule**.
3. On the Rule Details page, update the necessary details.
4. Click **Next**.
5. On the Rule Criteria page, update the necessary details.
6. Save your changes.

## Delete a Rule

Delete a configuration rule when you no longer need it.

1. From the home page of the Product Catalog Management app, click **Product Configuration Rules**.
2. From the quick action menu next to the configuration rule that you want to delete, select **Delete**, and confirm your action.

After you create configuration rules, make sure that [you validate them to maintain rule integrity](https://help.salesforce.com/s/articleView?id=ind.product_configurator_validate_a_configuration_rule.htm&release=264.0.0&type=5 "Rules are complex and can become outdated due to catalog changes. To maintain rule integrity, validate a configuration rule and identify the potential errors caused by catalog changes.").