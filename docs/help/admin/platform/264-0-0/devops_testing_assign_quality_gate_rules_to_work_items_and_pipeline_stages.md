---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a754bab603d1d1878f636796a2fc89d451d1802936b91284493473af5f0c3772
title: Assign Quality Gate Rules to Work Items and Pipeline Stages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_testing_assign_quality_gate_rules_to_work_items_and_pipeline_stages.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_testing_assign_quality_gate_rules_to_work_items_and_pipeline_stages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1f44448b10a9789de0c233a244850696c1dc6bb5e4143a346af7961fc8b53dd
description: Set up quality gate rules for specific events on pipeline stages to ensure that only work items meeting the set quality criteria move to the next stage.
products:
  - Salesforce Platform
release: "264"
---
# Assign Quality Gate Rules to Work Items and Pipeline Stages

Set up quality gate rules for specific events on pipeline stages to ensure that only work items meeting the set quality criteria move to the next stage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong> (API access required), <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5164e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5164e77 ">To assign quality gate rules to work items and pipeline stages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5164e77 ">
              <p style="margin-bottom:0;" dir="ltr">DevOps Testing Manager </p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that you created quality gate rules. See [Create a Quality Gate Rule](https://help.salesforce.com/s/articleView?id=platform.devops_testing_create_quality_gate_rules.htm&release=264.0.0&type=5 "Create a quality gate rule based on your testing goals. We recommend establishing criteria that are realistic yet strict enough to maintain quality.").

1. Go to the Stage Assignments tab.
2. On the pipeline stage record, click **View**.
3. Click **Assign Quality Gate Rules**.
4. Select the quality gate rules to assign to the pipeline stage.
5. Select the test suites to which the quality gate rule is applied.
6. Save your work.
    
    The quality gate rules are enabled by default.