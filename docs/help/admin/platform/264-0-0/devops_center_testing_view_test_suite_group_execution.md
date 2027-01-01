---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 637645b78b776174b0d2c2753f355c65f69ded67f6dde96dac1eb29df7d92b1e
title: View Test Suite Group Execution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_testing_view_test_suite_group_execution.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_view_test_suite_group_execution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91c89a557ecca18979d19661084fb7b59b4f677352cbddad54de8e846d8dc994
description: Monitor the live status and results of all test suites running as a group during a review or promotion event.
products:
  - Salesforce Platform
release: "264"
---
# View Test Suite Group Execution

Monitor the live status and results of all test suites running as a group during a review or promotion event.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not Available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren't part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8661e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8661e92 ">To monitor test suite group execution:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8661e92 ">Lifecycle Center Testing Manager OR Lifecycle Center User OR Lifecycle Center Deployment
              Manager</td>

          </tr>
        </tbody>
      </table>

1. Trigger a Test Suite Group Execution by initiating a review or a promotion.
    
    - To initiate a review, create a review in DX Inspector.
    - To initiate a promotion, mark a work item as **Ready to Promote** and click **Promote** from any non-development stage to the next stage.
2. Navigate to the **Test Suite Group Executions** tab to see the live status of the run.
3. Review the group execution status.
    
    The group execution displays a status of **In Progress**, **Passed**, or **Failed**.
4. Click a specific execution record — for example, TSGE-000000019 — to view details.
5. Navigate to the individual test suite executions from the **Related** tab.

#### See Also

- [Add Test Suites to a Stage](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_add_test_suites_to_stage.htm&release=264.0.0&type=5 "Assign test suites to a pipeline stage to automate quality checks when a Review Event or Pre-Promotion Event is triggered for that stage.")
- [Unassign Test Suites from a Stage](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_remove_test_suites_from_stage.htm&release=264.0.0&type=5 "Unassign a test suite from a stage when it's no longer relevant or when you need to streamline testing for a faster deployment. Removing an assignment does not delete the test suite — it remains available to reassign at any time.")