---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f85c12e8af3de6b0c332a2ef8c7f89ebd0dec0b2dc7f47d52874d983d9c5acf0
title: Interpret Test Scenario Results in Test Mode
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_test_mode_interpret_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_test_mode_interpret_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cde6d5667a4cb3a42991a1eb4127bf794d5e1a9fc5a0361894d722e5bc8e7e38
description: In Test Mode, review the Details and Expected Results tabs after you run a test scenario, and troubleshoot failed assertions.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Interpret Test Scenario Results in Test Mode

In Test Mode, review the Details and Expected Results tabs after you run a test scenario, and troubleshoot failed assertions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d354239e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d354239e59 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d354239e59 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

After a test scenario runs, review its results to confirm that the flow behaved as expected, or to find the cause of a failure. To set up and run a scenario first, see [Set Up and Run a Test Scenario](https://help.salesforce.com/s/articleView?id=platform.automate_flow_test_mode_scenario.htm&release=264.0.0&type=5 "Configure test data and run options, and then run the scenario in Test Mode.").

1. Review the **Details** tab.
    
    The Details tab shows the run's execution path and any errors, similar to the Flow Builder debugger. For a manually evaluated scenario, this is the only results tab.
    
    ![Details panel in Test Mode](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow_test_mode_details.png)
2. For an automatically evaluated scenario, click the **Expected Results** tab.
    
    The Expected Results tab lists every assertion that you defined for the scenario.
    
    ![Expected results tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow_test_mode_expected_results.png)
3. Expand an assertion to review its status, condition, and actual value.
    
    The condition is the expression that you configured. The actual value is what the assertion evaluated to when the scenario ran. A scenario passes only when every assertion passes.
4. When an assertion fails, compare its condition and actual value to find the mismatch.
5. Fix the responsible element in the flow.
6. Open the test scenario, and click **Run Scenario** again to confirm the fix.

For the concepts behind assertions and expected results, see [Automated Flow Testing](https://help.salesforce.com/s/articleView?id=platform.automate_flow_test_record_data_cloud_triggered.htm&release=264.0.0&type=5 "Understand assertions, flow versions, and test data before you set up an automated test scenario through Test Mode or for a Data Cloud-triggered flow."). To interpret results for a Data Cloud-triggered flow test instead, see [Interpret Data Cloud-Triggered Flow Test Results](https://help.salesforce.com/s/articleView?id=platform.flow_test_interpret_results.htm&release=264.0.0&type=5 "Review the results of a Data Cloud-triggered flow test and troubleshoot failed assertions.").

#### See Also

- [Automated Flow Testing](https://help.salesforce.com/s/articleView?id=platform.automate_flow_test_record_data_cloud_triggered.htm&release=264.0.0&type=5 "Understand assertions, flow versions, and test data before you set up an automated test scenario through Test Mode or for a Data Cloud-triggered flow.")
- [Interpret Data Cloud-Triggered Flow Test Results](https://help.salesforce.com/s/articleView?id=platform.flow_test_interpret_results.htm&release=264.0.0&type=5 "Review the results of a Data Cloud-triggered flow test and troubleshoot failed assertions.")