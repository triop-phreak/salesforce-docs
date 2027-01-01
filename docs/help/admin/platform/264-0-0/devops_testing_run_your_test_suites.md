---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a6ad95895cb9b66be26aab29259420d9cca9eb0701292ea336e5bfd6d44d0da
title: Run Your Test Suites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_testing_run_your_test_suites.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_testing_run_your_test_suites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f19eff1c12329f4193b04f4b978db4b76440a98f5ed0d9a76e8173a7f33a4628
description: With DevOps Testing, you can run test suites for any test provider. You can run these test suites manually as needed, or automatically based on specific DevOps Center events. After each test suite run, DevOps Testing automatically generates comprehensive test results, which you can review.
products:
  - Salesforce Platform
release: "264"
---
# Run Your Test Suites

With DevOps Testing, you can run test suites for any test provider. You can run these test suites manually as needed, or automatically based on specific DevOps Center events. After each test suite run, DevOps Testing automatically generates comprehensive test results, which you can review.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong> (API access required), <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note DevOps Testing runs a maximum of 10,000 records, including both test suites and tests. Records exceeding this limit are ignored.

You can run your test suites in one these ways:

- **[Run Test Suites Manually](https://help.salesforce.com/s/articleView?id=platform.devops_testing_run_test_suites_manually.htm&release=264.0.0&type=5)**  
    Run test suites manually against various pipeline stages in DevOps Center. You can manually run test suites and quality gate rules at any time, independently of when DevOps Center events occur. You can easily identify a manual test suite run from the Event column in the Test Suite Executions tab.
- **[Run Test Suites Triggered by DevOps Center Events](https://help.salesforce.com/s/articleView?id=platform.devops_testing_run_test_suites_triggered_by_devops_center_events.htm&release=264.0.0&type=5)**  
    Automatic test suite runs streamline the continuous delivery process by minimizing manual intervention. Test suites and quality gate rules assigned to a pipeline stage are automatically run when a create review or promote event occurs in that stage.
- **[Reevaluate Quality Gate Rules](https://help.salesforce.com/s/articleView?id=platform.devops_testing_re_evaluate_quality_gate_rules.htm&release=264.0.0&type=5)**  
    You can reevaluate failed quality gate rules without rerunning the test suites. Reevaluate these rules after you address an issue and want to quickly verify the quality gate rule results.
- **[Analyze Test Reports to Identify Failures](https://help.salesforce.com/s/articleView?id=platform.devops_testing_analyze_test_reports_to_identify_failures.htm&release=264.0.0&type=5)**  
    Test reports show you which test suites passed and, more importantly, which ones failed. Use the insights from these reports to proactively address and fix root causes, and improve the quality of your work items.

#### See Also

- [Run Test Suites Manually](https://help.salesforce.com/s/articleView?id=platform.devops_testing_run_test_suites_manually.htm&release=264.0.0&type=5 "Run test suites manually against various pipeline stages in DevOps Center. You can manually run test suites and quality gate rules at any time, independently of when DevOps Center events occur. You can easily identify a manual test suite run from the Event column in the Test Suite Executions tab.")
- [Run Test Suites Triggered by DevOps Center Events](https://help.salesforce.com/s/articleView?id=platform.devops_testing_run_test_suites_triggered_by_devops_center_events.htm&release=264.0.0&type=5 "Automatic test suite runs streamline the continuous delivery process by minimizing manual intervention. Test suites and quality gate rules assigned to a pipeline stage are automatically run when a create review or promote event occurs in that stage.")