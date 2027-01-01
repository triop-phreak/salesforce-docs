---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f7735a4734a7b9e7435ee8875e5275c35b50cb699b6eb17ec5ef5aecb75369b
title: Create a Configuration Rule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_create_configuration_rule.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_create_configuration_rule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96b0e6eb348f4658284d0078b1dc0c10a08a29a92e51f7dac8659c5fa6fa1472
description: Reduce configuration errors and easily manage product validation and compatibility by applying configuration rules.
products:
  - Insurance
release: "264"
---
# Create a Configuration Rule

Reduce configuration errors and easily manage product validation and compatibility by applying configuration rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Digital Insurance Platform where Product Configurator is enabled with the Revenue Lifecycle Management add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67233e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67233e70 ">To create a configuration rule:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67233e70 ">Product Configuration Rules User</td>

          </tr>
        </tbody>
      </table>

Configuration rules define product behavior through scope, conditions, and actions. Each rule supports up to 3 conditions, 8 subconditions, and 3 actions.

- Rule Scope: When the rule scope is Bundle, the configuration rule executes within the boundaries of the root product of the bundle. When the Rule Scope is Product, the configuration rule executes for the product irrespective of where the product is in the root product hierarchy. When the rule scope is Transaction, the configuration rule executes at the transaction level (quote) beyond the existing bundle or product.
- Conditions: Only the AND logical operator is supported between conditions. The rule executes only when all the conditions are met.
- Actions: The Lock option restricts changes to the attribute or field at runtime. You can add a message for each action. The type of message depends on the type of action.

1. From App Launcher, find and select **Product Catalog Management**.
2. From the Product Catalog Management app’s home page, click **Product Configuration Rules**.
3. Click **New**.
4. In the Rules Details page, specify these details:
    1. Enter a name and description for the configuration rule.
    2. Enter the rule duration.
    3. Select the rule status. Set the status to Active for the rule to take effect.
    4. To determine when this rule runs, enter the rule sequence.
        
        Rules with lower numbers run first when multiple rules are triggered at once.
5. Click **Next**.
6. In the Rules Criteria page, specify rule scope, conditions, and actions.
    1. Select the Rule Scope.
    2. Specify the condition to execute the rule.
        
        When configuring rule conditions in Insurance, the resource type for each condition must be set to Product. Product Classification isn't supported.
    3. Specify the action to be taken when the conditions are met.
7. Save your changes.

- **[Example: Automatically add a Required Product](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_example_add_required_product.htm&release=264.0.0&type=5)**  
    The admin wants to automatically add comprehensive coverage to the quote if the driver belongs to the state of Texas and prevent users from removing it.
- **[Example: Set an Attribute Value](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_example_set_attribute_value.htm&release=264.0.0&type=5)**  
    The admin creates a SetAttribute rule to set the Collision Coverage Deductible to $500 when the Collision Coverage BI Person Limit exceeds $10,000.
- **[Example: Create a User Profile-Based Rule](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_example_create_user_profile_rule.htm&release=264.0.0&type=5)**  
    The admin creates a UserProfileRule to automatically set the Comprehensive Coverage Deductible to $250 when a user with the Broker profile selects Comprehensive Coverage.