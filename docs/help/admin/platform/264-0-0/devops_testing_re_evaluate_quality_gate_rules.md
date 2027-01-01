---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be064328f6d65a243552af8effb7f8beea64f00ec5b86c4bf134f3100df43436
title: Reevaluate Quality Gate Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_testing_re_evaluate_quality_gate_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_testing_re_evaluate_quality_gate_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1dacb518a7660e8e7676dce1f1121033813bc91fcd1ef686e80a1b2045c71628
description: You can reevaluate failed quality gate rules without rerunning the test suites. Reevaluate these rules after you address an issue and want to quickly verify the quality gate rule results.
products:
  - Salesforce Platform
release: "264"
---
# Reevaluate Quality Gate Rules

You can reevaluate failed quality gate rules without rerunning the test suites. Reevaluate these rules after you address an issue and want to quickly verify the quality gate rule results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong> (API access required), <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20231e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20231e71 ">To run test suites automatically:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20231e71 ">DevOps Testing Manager OR DevOps Testing User</td>

          </tr>
        </tbody>
      </table>

1. Go to the Test Suite Execution Groups tab.
2. Identify the failed test suite execution group from the Status and Quality Gate Rules Status columns.
3. Select the test suite execution group record that you want to analyze.
4. Click **Re-Evaluate Quality Gate**.
    
    DevOps Testing lists quality gate rules that are reevaluated.
5. Click **Confirm**.

#### See Also

- [Quality Gate Rules](https://help.salesforce.com/s/articleView?id=platform.devops_testing_ensure_high_quality_work_items_with_quality_gate_rules.htm&release=264.0.0&type=5 "Quality gate rules are checkpoints that make sure only work items that meet your quality criteria move to the next pipeline stage. Use quality gate rules to maintain code quality, ensure reliable deployments, and identify issues early in the application lifecycle. When a quality gate rule fails, you can analyze the reason and resolve any issues before attempting to promote the work item again.")
- [Create a Quality Gate Rule](https://help.salesforce.com/s/articleView?id=platform.devops_testing_create_quality_gate_rules.htm&release=264.0.0&type=5 "Create a quality gate rule based on your testing goals. We recommend establishing criteria that are realistic yet strict enough to maintain quality.")