---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d0b63d8d9bf2e59a33c5f52ffbaeb3cd53be33bc43e7014c86ad335335e21fc
title: Run Rules with the Run Config Rules Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_invocable_action_to_run_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_invocable_action_to_run_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f982e779feb552bf301ebed2dc3b51e31bc69ca12c79c81ad244865727dab68
description: Use the Run Config Rules invocable action to run Hide/Disable, Message, and Recommend rules.
products:
  - Revenue Cloud
release: "264"
---
# Run Rules with the Run Config Rules Action

Use the Run Config Rules invocable action to run Hide/Disable, Message, and Recommend rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

Use an Apex call, an API call, or a screen flow to run the Run Config Rules invocable action.

- Run the action with the Hide/Disable rule to hide an element or to prevent a user from selecting it ins the selection menu in Product Configurator.
- Run the action with the Message rule to show a message to users in Product Configurator.
- Run the action with the Recommend rule to show recommended products associated with the product the user is configuring in Product Configurator.

For more information on working with these rules, see the section for each rule in the [CML User Guide](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/cml_what_is_constraint_modeling_language.htm). For more information on the invocable action, see [Run Config Rules Action](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/actions_obj_run_config_rules.htm) in the Revenue Cloud Developers Guide.

- **[Use an Apex Call to Run the Run Config Rules Action](https://help.salesforce.com/s/articleView?id=ind.product_configurator_invocable_action_apex_call.htm&release=264.0.0&type=5)**  
    Use an Apex call to run the Run Config Rules invocable action with the Hide/Disable, Message, or Recommend rule.
- **[Use an API Call to Run the Run Config Rules Action](https://help.salesforce.com/s/articleView?id=ind.product_configurator_invocable_action_api_call.htm&release=264.0.0&type=5)**  
    Use an API call to run the Run Config Rules invocable action with the Hide/Disable, Message, or Recommend rule.
- **[Use a Screen Flow to Run the Run Config Rules Action](https://help.salesforce.com/s/articleView?id=ind.product_configurator_invocable_action_screen_flow.htm&release=264.0.0&type=5)**  
    Use a screen flow to run the Run Config Rules invocable action with the Hide/Disable, Message, or Recommend rule.