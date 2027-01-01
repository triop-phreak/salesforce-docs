---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b17378f6f9b65fea02ad59421cb2c4ea3214a60deca31f37b0221b20e4889ea
title: Testing Your Flow Before Activation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_concepts_testing.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_concepts_testing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f644bbdce81d22c7dedff2938ba4ebeecaa1409d4b649c01f45f462f180f1e6
description: Test your flow before activation to catch errors, verify every path, and prevent data issues. Depending on the flow type, use Test Mode or the Flow Builder debugger to test different scenarios with sample data.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Testing Your Flow Before Activation

Test your flow before activation to catch errors, verify every path, and prevent data issues. Depending on the flow type, use Test Mode or the Flow Builder debugger to test different scenarios with sample data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

## Test Your Flow in the Debugger

For all flow types except record-triggered and autolaunched flows, use the debug feature in Flow Builder to test your flow before you activate it. The debugger shows you how the flow runs step by step. In the debugger, you see the path that the flow takes, and how resource values change through the flow. If the flow encounters a problem, you can see exactly where the problem is, so you can fix it. Learn more in [Test or Troubleshoot Flows with the Flow Builder Debugger](https://help.salesforce.com/s/articleView?id=platform.flow_test_debug.htm&release=264.0.0&type=5 "For flows that don't use Test Mode, use the Debug option to test or troubleshoot the flow. Review step-by-step details of how the flow runs and the path it takes.") and [Debug a Template-Triggered Prompt Flow Example](https://help.salesforce.com/s/articleView?id=platform.flow_test_debug_example_prompt_flow.htm&release=264.0.0&type=5 "Debug a prompt flow that integrates with a prompt template that generates a list of events.").

## Test Your Flow in Test Mode

For autolaunched and record-triggered flows, use Test Mode to test flows. In Test Mode, you can configure a test scenario with a triggering record or input values, and save the scenario to reuse it. To learn more about Test Mode, see [Testing Your Flow in Test Mode](https://help.salesforce.com/s/articleView?id=platform.automate_flow_test_mode.htm&release=264.0.0&type=5 "Use Test Mode to configure, save, and run test scenarios for autolaunched and record-triggered flows. To use automated testing in Test Mode, turn on Scenario Testing Automation and add assertions to evaluate expected results automatically.").

Optionally, you can use automated testing to evaluate expected results automatically. To use automated testing in Test Mode, turn on Scenario Testing Automation and add assertions. When Scenario Testing Automation is on, you can also use isolated test data. Learn more in [Automated Flow Testing](https://help.salesforce.com/s/articleView?id=platform.automate_flow_test_record_data_cloud_triggered.htm&release=264.0.0&type=5 "Understand assertions, flow versions, and test data before you set up an automated test scenario through Test Mode or for a Data Cloud-triggered flow.").

## Automatically Test Data Cloud-Triggered Flows

For Data Cloud-triggered flows, use automated flow testing to verify expected results and identify runtime failures before you activate the flow. Learn more in [Automated Flow Testing](https://help.salesforce.com/s/articleView?id=platform.automate_flow_test_record_data_cloud_triggered.htm&release=264.0.0&type=5 "Understand assertions, flow versions, and test data before you set up an automated test scenario through Test Mode or for a Data Cloud-triggered flow.").

## Debug and Test Flows as Another User

Turn on an org-wide setting so that admins can debug a flow with the Flow Builder debugger or run a test scenario as a specific user, instead of as themselves. Learn more in [Turn On Debugging and Testing Flows as Another User](https://help.salesforce.com/s/articleView?id=platform.flow_test_debug_as_another_user.htm&release=264.0.0&type=5 "Turn on this org-wide setting once so that admins can debug or test flows as a specific user.").

## Use Sample Data

Avoid using real data during initial testing to prevent accidental record changes or sending a test email to a real customer. Create test records that mimic real-world scenarios without affecting live data.

For example, if your flow is updating contact records, create a few sample contact records before testing your flow, and use those records to test the flow. If your flow runs when a lead record is created, when you test it, make sure you're creating a test lead, not a real one.

If your flow sends an email, make sure that the test email is going to one of your email addresses, not a real person in your org.

## Test Different Scenarios

Account for all possible paths the flow could take based on different inputs and conditions. Consider various inputs and potential edge cases for each scenario. For example, if your flow updates a record based on certain conditions, create test cases that meet and don’t meet those conditions. Here are the most important things to test for.

- Path Coverage: Test all possible paths. For example, if your flow has a Decision element, test each outcome, even the default path.
- Boundary Conditions: Test with minimum, maximum, and unexpected values.
- Error Handling: Make sure that fault paths and error messages work as intended.
- Permission and access: Test as different users to verify that all users have the permissions and data access to successfully run the flow.

## Use a Sandbox

We recommend testing in a sandbox so you can test as much as you want without accidentally modifying your data. Learn how to create a sandbox in [Create a Sandbox](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_create.htm&type=5&language=en_US).

IN THIS SECTION:

- **[Testing Your Flow in Test Mode](https://help.salesforce.com/s/articleView?id=platform.automate_flow_test_mode.htm&release=264.0.0&type=5)**  
    Use Test Mode to configure, save, and run test scenarios for autolaunched and record-triggered flows. To use automated testing in Test Mode, turn on Scenario Testing Automation and add assertions to evaluate expected results automatically.
- **[Test or Troubleshoot Flows with the Flow Builder Debugger](https://help.salesforce.com/s/articleView?id=platform.flow_test_debug.htm&release=264.0.0&type=5)**  
    For flows that don't use Test Mode, use the Debug option to test or troubleshoot the flow. Review step-by-step details of how the flow runs and the path it takes.
- **[Automated Flow Testing](https://help.salesforce.com/s/articleView?id=platform.automate_flow_test_record_data_cloud_triggered.htm&release=264.0.0&type=5)**  
    Understand assertions, flow versions, and test data before you set up an automated test scenario through Test Mode or for a Data Cloud-triggered flow.
- **[Turn On Debugging and Testing Flows as Another User](https://help.salesforce.com/s/articleView?id=platform.flow_test_debug_as_another_user.htm&release=264.0.0&type=5)**  
    Turn on this org-wide setting once so that admins can debug or test flows as a specific user.
- **[Generate Flow Test Scenarios from the Command Line with AI](https://help.salesforce.com/s/articleView?id=platform.automate_flow_test_generate_using_ai.htm&release=264.0.0&type=5)**  
    Skip the manual setup and use AI to draft your test scenarios from the command line, without opening Flow Builder. Generate comprehensive test scenarios for a record-triggered, autolaunched, or Data Cloud-triggered flow, including success, fault, and edge-case paths.
- **[Debug a Template-Triggered Prompt Flow Example](https://help.salesforce.com/s/articleView?id=platform.flow_test_debug_example_prompt_flow.htm&release=264.0.0&type=5)**  
    Debug a prompt flow that integrates with a prompt template that generates a list of events.