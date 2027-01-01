---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7792fa8c7bccfb046a67e8b4937d3193c60915e992e00cf586abbf83393ee631
title: Analyze Test Reports to Identify Failures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_testing_analyze_test_reports_to_identify_failures.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_testing_analyze_test_reports_to_identify_failures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8f54c73c9bf7156688d473180c13bc5817a5c5f27931d523006e265a94bdc8a
description: Test reports show you which test suites passed and, more importantly, which ones failed. Use the insights from these reports to proactively address and fix root causes, and improve the quality of your work items.
products:
  - Salesforce Platform
release: "264"
---
# Analyze Test Reports to Identify Failures

Test reports show you which test suites passed and, more importantly, which ones failed. Use the insights from these reports to proactively address and fix root causes, and improve the quality of your work items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong> (API access required), <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28195e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28195e77 ">To view test results:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28195e77 ">DevOps Testing Manager OR DevOps Testing User</td>

          </tr>
        </tbody>
      </table>

When you run test suites manually or automatically, the ideal scenario is that the test suites and quality gate rules pass, and your work item is promoted in DevOps Center. However, if a quality gate rule or test suite run fails, use the Test Suite Execution Groups, Test Suite Executions, and Test Executions tabs to identify and resolve issues.

1. Go to the Test Suite Execution Groups tab.
2. Identify failed test suite execution groups from the Status and Quality Gate Rules Status columns.
    
    ![Summary of test suite group run](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/devops_testing_test_suite_execution_group.png)
3. Select the test suite execution group record that you want to analyze, and then select the **Related** tab.
    
    This tab lists all test suites that are part of the test suite execution group.
4. Select the test suite that you want to analyze.
    
    You’re redirected to the test suite executions record page.
5. From the Overview tab, review the Quality Gate Status (1) and Quality Gate Rules (2) to assess quality gate rule and test performance.
    
    ![Overview of test suite run result](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/devops_testing_test_suite_execution.png)
6. Analyze the donut chart to determine the overall pass and fail ratio of tests within the test suite, and assess the performance of your tests.
7. Analyze the bar chart to identify the number of tests that passed or failed, categorized by severity level. Use this information to prioritize fixing test failures.
8. Select the **Full Results** tab to view a list of all test results.
    
    Each test result includes a link to the individual test record page, where you can see detailed test run information.
9. Select the **Details** tab to view additional information about the test suite run, including code coverage (for Apex Unit Testing), pass and fail rate, start and end times, report URL, and result details.
10. Select the **Related** tab to view details such as test names, severity levels, and whether the tests are marked as essential.
11. To identify test-level issues, complete these steps.
    1. Select the test record under the Test Failures section.
        
        You’re redirected to the Tests tab.
    2. Select the **Details** tab to identify the exact point and reason for the test failure.