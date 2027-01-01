---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec614f41c7588e53c1c3f8470fb364fde129bc6628c6b109d8319f4f533e62b4
title: Use an Apex Call to Run the Run Config Rules Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_invocable_action_apex_call.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_invocable_action_apex_call.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 045be522c94266a20535dad387937f4beb417d78643031a7d9f0559889e5a423
description: Use an Apex call to run the Run Config Rules invocable action with the Hide/Disable, Message, or Recommend rule.
products:
  - Revenue Cloud
release: "264"
---
# Use an Apex Call to Run the Run Config Rules Action

Use an Apex call to run the Run Config Rules invocable action with the Hide/Disable, Message, or Recommend rule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d135491e83">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135491e83 ">To work with configuration rules</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d135491e83 ">Manage Configurator with Constraint Rules Engine</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135491e83 ">To use the Run Config Rules invocable action</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d135491e83 ">Product Configuration Rules User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135491e83 ">To work with Apex</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d135491e83 ">Apex Author</td>

          </tr>
        </tbody>
      </table>

For information on the Run Config Rules invocable action, see [Run Config Rules Action](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/actions_obj_run_config_rules.htm) in the Revenue Cloud Developers Guide.

Make an Apex call to create, debug, and execute the Run Config Rules invocable action, similar to this example.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

```
public class RunConfigRulesDebugger {
    public static void debugRunConfigRules(String quoteId) {
        try {
            // Create the invocable action with namespace
            Invocable.Action action = Invocable.Action.createStandardAction('runConfigRules');
            
            System.debug('Setting transactionContextId parameter with value: ' + quoteId);
            
            action.setInvocationParameter('transactionId', quoteId);
            
            // Debug the action parameters
            System.debug('Action parameters: ' + action);
            
            // Execute the action
            System.debug('Invoking action...');
            List<Invocable.Action.Result> results = action.invoke();
            
            System.debug('Number of results: ' + results.size());
            
            // Process the results
            if (!results.isEmpty()) {
                Invocable.Action.Result result = results[0];
                System.debug('Is Success: ' + result.isSuccess());
                System.debug('Results are: ' + results);
                
            } 
         } catch (Exception e) {
            System.debug('=== EXCEPTION ===');
            System.debug('Exception occurred: ' + e.getMessage());
            System.debug('Stack trace: ' + e.getStackTraceString());
        }
       }
}
```