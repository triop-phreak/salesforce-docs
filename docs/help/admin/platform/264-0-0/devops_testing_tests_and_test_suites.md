---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf16be00b0fb2243eacb731d2712854649339dd53a1ffc3d4c1e9b47fd5abe50
title: Tests and Test Suites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_testing_tests_and_test_suites.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_testing_tests_and_test_suites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a35bf1e293daab4396d0e8190743826a094160e8f15e5487d695414eb6e95da
description: Tests and test suites are the building blocks of your software testing lifecycle. They ensure quality and reliability of your work items. With DevOps Testing, you can easily view and manage your tests and test suites across multiple test providers.
products:
  - Salesforce Platform
release: "264"
---
# Tests and Test Suites

Tests and test suites are the building blocks of your software testing lifecycle. They ensure quality and reliability of your work items. With DevOps Testing, you can easily view and manage your tests and test suites across multiple test providers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong> (API access required), <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

After you configure a test provider, its test and test suites are automatically synced with DevOps Testing. You can access them on the Tests and Test Suites tabs, respectively. Make sure your test assets remain up-to-date by syncing any changes made to tests or test suites in the test provider.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note DevOps Testing syncs a maximum of 10,000 test suites and test records from a test provider.

Throughout this guide, we use the term test suite execution groups. A test suite execution group is a collection of test suites run for a particular pipeline stage in the DevOps process.

- **[View Your Tests](https://help.salesforce.com/s/articleView?id=platform.devops_testing_view_and_manage_your_tests.htm&release=264.0.0&type=5)**  
    View your tests in a single, unified summary. On the Tests tab, you can see the test details, including the type of test, severity, DevOps Center project, programming language, and the test provider from which it was synced. From the Tests tab, you can change the test severity and mark tests as essential. All other test changes must be made within the test provider.
- **[Change the Test Severity Level](https://help.salesforce.com/s/articleView?id=platform.devops_testing_change_the_test_severity_level.htm&release=264.0.0&type=5)**  
    From the Tests tab, you can change the severity level of tests. Severity levels prioritize failing tests based on their potential impact. DevOps Testing evaluates the quality gate rules according to these severity levels. When creating a quality gate rule, you can set severity-level threshold criteria. If a test with a severity equal to or higher than the threshold fails, the quality gate rule also fails.
- **[Mark a Test as Essential](https://help.salesforce.com/s/articleView?id=platform.devops_testing_mark_a_test_as_essential.htm&release=264.0.0&type=5)**  
    From the Tests tab, you can mark tests as essential. When you mark a test as essential, the corresponding quality gate rule fails if the essential test fails. This helps to prioritize critical tests and make sure that essential tests are always validated.
- **[View Your Test Suites](https://help.salesforce.com/s/articleView?id=platform.devops_testing_view_and_manage_your_test_suites.htm&release=264.0.0&type=5)**  
    View your test suites in a single, unified summary. On the Test Suites tab, you can see the test suite details, including the last-run timestamp, status, DevOps Center project, environment, and the test provider from which it was synced. The Related tab on the test suite record page lists the tests included in the test suite.
- **[Create a Test Suite](https://help.salesforce.com/s/articleView?id=platform.devops_testing_create_a_test_suite.htm&release=264.0.0&type=5)**  
    You can create new test suites directly from within DevOps Testing if your test provider supports it. After creating a new test suite, you can start a manual sync to make sure it's synced with your test provider.

#### See Also

- [View Your Tests](https://help.salesforce.com/s/articleView?id=platform.devops_testing_view_and_manage_your_tests.htm&release=264.0.0&type=5 "View your tests in a single, unified summary. On the Tests tab, you can see the test details, including the type of test, severity, DevOps Center project, programming language, and the test provider from which it was synced. From the Tests tab, you can change the test severity and mark tests as essential. All other test changes must be made within the test provider.")
- [View Your Test Suites](https://help.salesforce.com/s/articleView?id=platform.devops_testing_view_and_manage_your_test_suites.htm&release=264.0.0&type=5 "View your test suites in a single, unified summary. On the Test Suites tab, you can see the test suite details, including the last-run timestamp, status, DevOps Center project, environment, and the test provider from which it was synced. The Related tab on the test suite record page lists the tests included in the test suite.")