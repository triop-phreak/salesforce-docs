---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdf821d0d7cdd5863b809da1f67d88d5c3d50ee6efb2ef5e972adf23daef90e7
title: Automated Flow Testing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_test_record_data_cloud_triggered.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_test_record_data_cloud_triggered.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef983e4df27c333b8ca2747d0b893dfdd8ed60ff1ad6f8dbe5d16b8fa2d1ebe4
description: Understand assertions, flow versions, and test data before you set up an automated test scenario through Test Mode or for a Data Cloud-triggered flow.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Automated Flow Testing

Understand assertions, flow versions, and test data before you set up an automated test scenario through Test Mode or for a Data Cloud-triggered flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d305114e55">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d305114e55 ">To open, edit, create, activate, or
            deactivate a flow using all flow types, elements, and features available in Flow
            Builder, including AI:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d305114e55 ">Manage Flow</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d305114e55 ">To view test run details in Flow Builder:</td>
          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d305114e55 ">View All Data</td>
        </tr>
      </tbody>
    </table>

## Why Automate Testing

Automated testing saves you time and improves your flow's reliability. Configure a test scenario once, and each automated run reuses the same inputs and assertions. You're not limited to one test scenario per flow. Create as many test scenarios as you want to cover different paths and conditions.

Automated test scenarios are especially valuable when you deploy a flow from sandbox to production. Use isolated test data so that your test scenarios aren't tied to records in a specific org and run consistently across environments.

We recommend creating a test scenario for every path that the flow can take.

For autolaunched and record-triggered flows, automated testing is one capability in Test Mode. Turn on Scenario Testing Automation when you configure a test scenario. See [Testing Your Flow in Test Mode](https://help.salesforce.com/s/articleView?id=platform.automate_flow_test_mode.htm&release=264.0.0&type=5 "Use Test Mode to configure, save, and run test scenarios for autolaunched and record-triggered flows. To use automated testing in Test Mode, turn on Scenario Testing Automation and add assertions to evaluate expected results automatically."). For Data Cloud-triggered flows, see [Test a Data Cloud-Triggered Flow](https://help.salesforce.com/s/articleView?id=platform.flow_test.htm&release=264.0.0&type=5 "Create, save, and run automated tests for a Data Cloud-triggered flow. Each time you modify the flow, run the test again to verify its behavior.")

## How Assertions Work

An assertion checks that a resource's value matches what you expect, using an operator such as Equals. After the test scenario runs, each assertion evaluates to pass or fail, based on whether the actual value matches the condition you set. A test scenario passes only when all its assertions pass.

## Interpreting Test Results

After a test scenario runs, each assertion shows its status along with two values: the condition, which is the expression you configured, and the condition evaluation, which is the actual runtime value. Expand an assertion to see both values.

When an assertion fails, compare its condition and condition evaluation to find the mismatch. Fix the responsible element in the flow, and then rerun the test scenario to confirm the fix.

Learn more in [Interpret Test Scenario Results in Test Mode](https://help.salesforce.com/s/articleView?id=platform.automate_flow_test_mode_interpret_results.htm&release=264.0.0&type=5 "In Test Mode, review the Details and Expected Results tabs after you run a test scenario, and troubleshoot failed assertions.") or [Interpret Data Cloud-Triggered Flow Test Results](https://help.salesforce.com/s/articleView?id=platform.flow_test_interpret_results.htm&release=264.0.0&type=5 "Review the results of a Data Cloud-triggered flow test and troubleshoot failed assertions.").

## Selecting Flow Versions to Test

You can choose which flow version or versions a test scenario runs against. The default selection differs depending on where you configure the test scenario.

For a Data Cloud-triggered flow, a test scenario runs against the flow's active version by default, or its latest version if no version is active.

In Test Mode, a test scenario selects all flow versions by default. Remove versions until only the ones you want to test remain, including down to a single version. For example, if you add new logic to a later version, run the test scenario only against the versions that include that logic.

## How Test Runs Affect Your Data

Rollback behavior depends on the testing experience and the scenario configuration. In Test Mode, rollback is on by default. It's required for scenarios with assertions and for record-triggered scenarios where you evaluate expected results manually. A Data Cloud-triggered flow test creates a temporary copy of the triggering record, and the copy isn't saved to the database.

Only Test Mode supports isolated test data. For record-triggered and autolaunched flows, you can use an Apex class with a `@testSetup` method to create dedicated test records in a data silo.

IN THIS SECTION:

- **[Test a Data Cloud-Triggered Flow](https://help.salesforce.com/s/articleView?id=platform.flow_test.htm&release=264.0.0&type=5)**  
    Create, save, and run automated tests for a Data Cloud-triggered flow. Each time you modify the flow, run the test again to verify its behavior.
- **[Test a Flow for Error Handling](https://help.salesforce.com/s/articleView?id=platform.automate_flow_test_error_handling.htm&release=264.0.0&type=5)**  
    Configure negative assertions to verify that a flow handles errors gracefully when you use automated testing.
- **[Interpret Data Cloud-Triggered Flow Test Results](https://help.salesforce.com/s/articleView?id=platform.flow_test_interpret_results.htm&release=264.0.0&type=5)**  
    Review the results of a Data Cloud-triggered flow test and troubleshoot failed assertions.
- **[Automated Flow Testing Limits and Limitations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_feature_testing.htm&release=264.0.0&type=5)**  
    Understand the limits and limitations of automatically evaluated flow test scenarios, whether you test through Flow Builder's Test Mode or with a Data Cloud-triggered flow.