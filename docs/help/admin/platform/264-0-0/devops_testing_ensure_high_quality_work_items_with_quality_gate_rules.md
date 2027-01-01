---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c47656f3a901cfbf143b7b823972c87594f23815bc9b764338c6f4da2c89b88a
title: Quality Gate Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_testing_ensure_high_quality_work_items_with_quality_gate_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_testing_ensure_high_quality_work_items_with_quality_gate_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80576c85a128e8de8822050ac45b09a4350070868c4d40e86dfdc0ccf111ff71
description: Quality gate rules are checkpoints that make sure only work items that meet your quality criteria move to the next pipeline stage. Use quality gate rules to maintain code quality, ensure reliable deployments, and identify issues early in the application lifecycle. When a quality gate rule fails, you can analyze the reason and resolve any issues before attempting to promote the work item again.
products:
  - Salesforce Platform
release: "264"
---
# Quality Gate Rules

Quality gate rules are checkpoints that make sure only work items that meet your quality criteria move to the next pipeline stage. Use quality gate rules to maintain code quality, ensure reliable deployments, and identify issues early in the application lifecycle. When a quality gate rule fails, you can analyze the reason and resolve any issues before attempting to promote the work item again.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong> (API access required), <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Quality gate rules use any of these criteria:

- Severity level threshold – If any test with a severity equal to or higher than the threshold fails, the quality gate rule fails. For example, if the severity threshold is set to 3, test failures of severity 1, 2, or 3 cause this quality gate rule to fail.
- Test pass percentage – If the overall test pass rate is below the set percentage, the quality gate rule fails. For example, if the test pass percentage is 90% and fewer than 90% of the tests in the test suite pass, this quality gate rule fails.
- Check for essential test failures – If any test fails that's marked as essential, the quality gate rule fails.

You can assign quality gate rules to each test suite assigned to a pipeline stage. When a work item is promoted, DevOps Testing runs the test suites and evaluates the quality gate rules. If all quality gate criteria are met, the work items containing the changes are moved to the next pipeline stage. If any criterion isn't met, the test suite run automatically fails.

- **[Create a Quality Gate Rule](https://help.salesforce.com/s/articleView?id=platform.devops_testing_create_quality_gate_rules.htm&release=264.0.0&type=5)**  
    Create a quality gate rule based on your testing goals. We recommend establishing criteria that are realistic yet strict enough to maintain quality.

#### See Also

- [Assign Quality Gate Rules to Work Items and Pipeline Stages](https://help.salesforce.com/s/articleView?id=platform.devops_testing_assign_quality_gate_rules_to_work_items_and_pipeline_stages.htm&release=264.0.0&type=5 "Set up quality gate rules for specific events on pipeline stages to ensure that only work items meeting the set quality criteria move to the next stage.")