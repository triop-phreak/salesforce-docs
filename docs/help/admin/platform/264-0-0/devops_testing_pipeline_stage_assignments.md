---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a06856c4a434cf0c5dcc74ec8af8d77f0939437efc32c6b084be52a24e4413d
title: DevOps Pipeline Stage Assignments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_testing_pipeline_stage_assignments.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_testing_pipeline_stage_assignments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74b3f132a69a428c1bda474087fb0c3010236588568abb35b8d93d623d4e01a3
description: Assign test suites and quality gate rules to your In Progress work items and pipeline stages on the Stage Assignments tab.
products:
  - Salesforce Platform
release: "264"
---
# DevOps Pipeline Stage Assignments

Assign test suites and quality gate rules to your In Progress work items and pipeline stages on the Stage Assignments tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong> (API access required), <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

When you create a review for a work item or promote a work item to the next pipeline stage in DevOps Center, DevOps Testing automatically runs the assigned test suites and quality gate rules. The work item moves to the next pipeline stage only if it meets the defined quality gate rules.

- **[Assign Test Suites to Work Items and Pipeline Stages](https://help.salesforce.com/s/articleView?id=platform.devops_testing_assign_test_suites_to_work_items_and_pipeline_stages.htm&release=264.0.0&type=5)**  
    Set up test suites for specific work items and events on pipeline stages.
- **[Assign Quality Gate Rules to Work Items and Pipeline Stages](https://help.salesforce.com/s/articleView?id=platform.devops_testing_assign_quality_gate_rules_to_work_items_and_pipeline_stages.htm&release=264.0.0&type=5)**  
    Set up quality gate rules for specific events on pipeline stages to ensure that only work items meeting the set quality criteria move to the next stage.
- **[Enable or Disable Quality Gate Rules for Test Suites](https://help.salesforce.com/s/articleView?id=platform.devops_testing_enable_quality_gate_rules_for_test_suites.htm&release=264.0.0&type=5)**  
    Enable or disable quality gate rules after they’re assigned to test suites. While we recommend that you do not disable your quality gate rules, you can temporarily disable them if tests are inconsistent or to speed up deployment. After disabling, reevaluate quality gate rules to promote the changes.

#### See Also

- [Assign Test Suites to Work Items and Pipeline Stages](https://help.salesforce.com/s/articleView?id=platform.devops_testing_assign_test_suites_to_work_items_and_pipeline_stages.htm&release=264.0.0&type=5 "Set up test suites for specific work items and events on pipeline stages.")
- [Assign Quality Gate Rules to Work Items and Pipeline Stages](https://help.salesforce.com/s/articleView?id=platform.devops_testing_assign_quality_gate_rules_to_work_items_and_pipeline_stages.htm&release=264.0.0&type=5 "Set up quality gate rules for specific events on pipeline stages to ensure that only work items meeting the set quality criteria move to the next stage.")
- [Enable or Disable Quality Gate Rules for Test Suites](https://help.salesforce.com/s/articleView?id=platform.devops_testing_enable_quality_gate_rules_for_test_suites.htm&release=264.0.0&type=5 "Enable or disable quality gate rules after they’re assigned to test suites. While we recommend that you do not disable your quality gate rules, you can temporarily disable them if tests are inconsistent or to speed up deployment. After disabling, reevaluate quality gate rules to promote the changes.")