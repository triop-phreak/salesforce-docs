---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed05e8f68daf73224fd3accee58c2905e0081e89804eb06207ae979165a3f3ac
title: Interpret Data Cloud-Triggered Flow Test Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_test_interpret_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_test_interpret_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee4214a5fff76ff132fb7c2bd324bc02ad6266dc075211886918d8753e7c0a0c
description: Review the results of a Data Cloud-triggered flow test and troubleshoot failed assertions.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Interpret Data Cloud-Triggered Flow Test Results

Review the results of a Data Cloud-triggered flow test and troubleshoot failed assertions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d154621e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d154621e59 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d154621e59 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

Review the results after testing a flow to make sure that the flow operates as intended under various conditions.

This procedure applies to Data Cloud-triggered flows. To interpret test scenario results for a record-triggered or autolaunched flow instead, see [Interpret Test Scenario Results in Test Mode](https://help.salesforce.com/s/articleView?id=platform.automate_flow_test_mode_interpret_results.htm&release=264.0.0&type=5 "In Test Mode, review the Details and Expected Results tabs after you run a test scenario, and troubleshoot failed assertions.").

1. To view the test run details, click ![Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_distribute_security_dropdown.png), and select **Run Test and View Details**.
    
    The All Details tab under Test Run Details shows the results for the entire test run. If a flow fails, [troubleshoot the flow errors](https://help.salesforce.com/s/articleView?id=platform.flow_troubleshoot_email.htm&language=en_US).
2. To check the status of the flow tests, under Test Run Details, select the **Assertions** tab, and then expand each assertion.
    
    ![Test run details with the Assertions tab selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_test_run_details.png)
    
    The Flow Builder highlights the path of the test run (1). In the Test Run Details, each assertion tells you what condition it was looking for (2), the values that those conditions were checked against (in parentheses) (3), and the custom error message that you defined for that assertion (4).
3. Interpret the failed flow test.
    1. Check the condition and the condition evaluation of the failed assertion.
        
        In this example, for the Set Priority to High element, the failed assertion looks for the value of the field $Record’s Priority to be set to High.
    2. To change the value, click the element, and then click **Edit Element**.
        
        In this example, to fix the failed assertion, edit the Set Priority to High element and change the priority for $Record to High.
    3. Save the flow, and then run the flow test that failed.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_example.png)

Example

This test verifies the flow when an object is updated.

![The New Test window with sample test configurations.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_test_create.png)

The test includes fields to set the initial and updated values for the triggering record, which is the same record that triggers the flow to run. The test creates a copy of the record to use only for the test. The record isn’t saved to the database.

The test evaluates each assertion to verify that the flow runs as expected. A test can evaluate only whether a flow element ran and whether flow resource values are set as expected. The test evaluates the flow based on the existing data in your Salesforce database and customizations, such as rules and restrictions.

![The Set Assertions section, showing the assertions and their values](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_test_assertion.png)

When a flow includes tests, the Tests list view shows all tests for a flow and associated test results.

![The Tests list view, showing the created tests](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_test_listview.png)

After a test is run, Test Run Details shows how each assertion was evaluated. If a condition evaluates to false, the assertion and test fail. If all assertions pass, the test passes.

![The Flow Builder, showing the Assertions tab under Test Run Details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_test_assertions.png)

The All Details tab shows the results for the entire test run. Assertions are evaluated at the end of the test run.

![The Test Run Details section, showing the All Details tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_test_all_details.png)

When you’re confident that your flow is working as expected, activate the version that you tested and distribute the flow.