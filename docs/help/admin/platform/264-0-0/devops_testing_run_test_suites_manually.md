---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6edec678470b17be10bfc1f6dd4188be716dde3935625b9ccc965e98f7003e1
title: Run Test Suites Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_testing_run_test_suites_manually.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_testing_run_test_suites_manually.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8cd80625892f2a80f8384824dbe79f07b2e48ff36c59e41b7a3bc206bea8bb5
description: Run test suites manually against various pipeline stages in DevOps Center. You can manually run test suites and quality gate rules at any time, independently of when DevOps Center events occur. You can easily identify a manual test suite run from the Event column in the Test Suite Executions tab.
products:
  - Salesforce Platform
release: "264"
---
# Run Test Suites Manually

Run test suites manually against various pipeline stages in DevOps Center. You can manually run test suites and quality gate rules at any time, independently of when DevOps Center events occur. You can easily identify a manual test suite run from the Event column in the Test Suite Executions tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong> (API access required), <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14681e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14681e77 ">To run test suites manually:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14681e77 ">DevOps Testing Manager OR DevOps Testing User</td>

          </tr>
        </tbody>
      </table>

1. Go to the Test Suites tab.
2. Select a test suite to access its record page.
3. Click **Run Test Suite**.
4. Select the ‌pipeline stages for which you want to initiate a run of the test suite, and then click **Run**.
5. To monitor the status of the newly created execution records, go to the Test Suite Execution Groups tab, where all the results are listed.

#### See Also

- [Run Test Suites Triggered by DevOps Center Events](https://help.salesforce.com/s/articleView?id=platform.devops_testing_run_test_suites_triggered_by_devops_center_events.htm&release=264.0.0&type=5 "Automatic test suite runs streamline the continuous delivery process by minimizing manual intervention. Test suites and quality gate rules assigned to a pipeline stage are automatically run when a create review or promote event occurs in that stage.")
- [Analyze Test Reports to Identify Failures](https://help.salesforce.com/s/articleView?id=platform.devops_testing_analyze_test_reports_to_identify_failures.htm&release=264.0.0&type=5 "Test reports show you which test suites passed and, more importantly, which ones failed. Use the insights from these reports to proactively address and fix root causes, and improve the quality of your work items.")