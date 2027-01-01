---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a57a2b686e59c21e44fa09bc64b35b0b31f285fa9dc1354731df9880068ba18
title: Use a Screen Flow to Run the Run Config Rules Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_invocable_action_screen_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_invocable_action_screen_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 239366e6356636ec061f5c25535d1ea4d91d45f3f8b9b2ec9c0a0cbd465d7ce9
description: Use a screen flow to run the Run Config Rules invocable action with the Hide/Disable, Message, or Recommend rule.
products:
  - Revenue Cloud
release: "264"
---
# Use a Screen Flow to Run the Run Config Rules Action

Use a screen flow to run the Run Config Rules invocable action with the Hide/Disable, Message, or Recommend rule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d231698e83">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d231698e83 ">To work with configuration rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d231698e83 ">Manage Configurator with Constraint Rules Engine</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d231698e83 ">To use the Run Config Rules invocable action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d231698e83 ">Product Configuration Rules User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d231698e83 ">To create a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d231698e83 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

For information on the Run Config Rules invocable action, see [Run Config Rules Action](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/actions_obj_run_config_rules.htm) in the Revenue Cloud Developers Guide. For information on working with flows, see [Define Product Configuration Flows](https://help.salesforce.com/s/articleView?id=ind.product_configurator_create_a_product_configuration_flow.htm&type=5&language=en_US).

1. Create a screen flow.
2. Add the Run Config Rules action and give it a name.
    
    ![Run Config Rules action in flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_flow_config_rule.png)
3. Pass the quote Transaction ID.
    
    ![Quote transaction ID in flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_flow_transaction_id.png)
4. To identify any errors, turn on debug options and run the flow. See [Debug a Screen Flow with the Debugger Example](https://help.salesforce.com/s/articleView?id=platform.flow_test_debug_example_screen_flow.htm&type=5&language=en_US).