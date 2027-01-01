---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa8061fe34362701e490aadcadc6f73b50f9106fab45769f1b4983a306958e85
title: Run Test Suites Triggered by DevOps Center Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_testing_run_test_suites_triggered_by_devops_center_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_testing_run_test_suites_triggered_by_devops_center_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f8ee4385edc160f558e014f49f429c23706806dfed4bb2f1901da95535cb307
description: Automatic test suite runs streamline the continuous delivery process by minimizing manual intervention. Test suites and quality gate rules assigned to a pipeline stage are automatically run when a create review or promote event occurs in that stage.
products:
  - Salesforce Platform
release: "264"
---
# Run Test Suites Triggered by DevOps Center Events

Automatic test suite runs streamline the continuous delivery process by minimizing manual intervention. Test suites and quality gate rules assigned to a pipeline stage are automatically run when a create review or promote event occurs in that stage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong> (API access required), <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Create Review Event

When you start the create review process in DevOps Center, DevOps Testing creates a parent-level test suite execution group record. This record includes all associated test suites and their test execution records, with the status set to **In Progress**.

DevOps Testing automatically runs tests for all assigned test suites and updates the corresponding execution records when the run completes. To view the most recent status, refresh the Work Item page in DevOps Center.

The **Ready to Promote** option is disabled while the tests are running. After all quality gate rules pass, refresh the page, and this option becomes available. If the latest test suite execution group record status isn't **In Progress** or if the quality gate rule status isn't **Passed**, a new run starts automatically when you reload the Work Item page.

If you make additional commits to an **In Review** work item, DevOps Testing cancels the previous test suite execution group run. When you refresh the Work Items page in DevOps Center, DevOps Testing automatically starts a new test suite execution group run to get the run details of the latest commit.

## Promote Event

When you promote a work item in DevOps Center, DevOps Testing creates a new parent-level test suite execution group record. This record includes entries for the assigned test suites and individual tests, with the status set to **In Progress**.

Promotion of the selected work items is blocked until DevOps Testing validation is complete. To verify the current promotion status, click **Promote**.

When you promote work items, DevOps Testing runs all test suites assigned to the pipeline stage. The status is updated to **Passed**, **Failed**, **Error**, or **Canceled** after the test suite run is complete.

If a promotion attempt is canceled or results in an error, the next promotion attempt automatically starts a new run. If the run fails, details of the failing test suites are displayed. You can use the **Rerun Test Suites** button to run the test suites again.

You can also go to the test suite execution group record to reevaluate the failed quality gate rules.

#### See Also

- [Reevaluate Quality Gate Rules](https://help.salesforce.com/s/articleView?id=platform.devops_testing_re_evaluate_quality_gate_rules.htm&release=264.0.0&type=5 "You can reevaluate failed quality gate rules without rerunning the test suites. Reevaluate these rules after you address an issue and want to quickly verify the quality gate rule results.")
- [Run Test Suites Manually](https://help.salesforce.com/s/articleView?id=platform.devops_testing_run_test_suites_manually.htm&release=264.0.0&type=5 "Run test suites manually against various pipeline stages in DevOps Center. You can manually run test suites and quality gate rules at any time, independently of when DevOps Center events occur. You can easily identify a manual test suite run from the Event column in the Test Suite Executions tab.")