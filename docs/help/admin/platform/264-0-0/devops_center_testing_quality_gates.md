---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a60e1cd661c063fa8c60abd6e285cdcbb1cf3efde8f1e626681fac5ba45fc8f3
title: Quality Gates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_testing_quality_gates.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_quality_gates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1128f54b44d84661ee47951d6de7ce9700a8c324935c409968973718a3280e1d
description: Quality gates define the pass thresholds, severity limits, and essential test requirements that changes must meet before advancing in your pipeline.
products:
  - Salesforce Platform
release: "264"
---
# Quality Gates

Quality gates define the pass thresholds, severity limits, and essential test requirements that changes must meet before advancing in your pipeline.

Quality gates are automated checkpoints that make sure work items meet your quality standards before they progress through the pipeline. Rather than relying on manual sign-off, quality gates apply your defined rules to every test run — automatically blocking a work item from advancing if results fall short of your standards.

Quality gates are attached to test suites and enforced at the pipeline stage level. Each stage can have its own quality gate rules, allowing you to apply progressively stricter standards as work items move closer to Production.

## How Quality Gates Fit into the Pipeline

When a Test Suite Group Execution completes — whether triggered by a Review Event or a Pre-Promotion Event — quality gates evaluate the results. If all gate criteria are met, the work item is cleared to proceed. If any gate fails, the work item is blocked and the developer receives the details needed to investigate and resolve the issue.

## Quality Gate Criteria

Lifecycle Center Testing evaluates quality gates based on three criteria. You can configure any combination of these when creating a quality gate rule:

 
| Criteria | How It Works |
| --- | --- |
| Severity Level Threshold | The gate fails if any test at or above your defined severity level fails. For example, setting the threshold to 1 — Critical blocks the work item if any critical-severity test fails, regardless of overall pass rate. |
| Test Pass Percentage | The gate fails if the overall percentage of passed tests in the suite falls below your defined value. For example, a threshold of 85% means at least 85 out of 100 tests must pass. |
| Essential Test Failures | The gate fails if any test marked as Essential fails — regardless of severity level or overall pass percentage. Use this for high-stakes tests where failure is always a blocker, such as payment processing or security validation logic. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note Use all three criteria together for the strongest enforcement. Severity thresholds catch high-impact failures, pass percentages enforce overall suite health, and essential test checks protect your most critical logic.

1. **[Create a Quality Gate Rule](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_create_quality_gate_rule.htm&release=264.0.0&type=5)**  
    Define a quality gate rule that sets the pass threshold, severity limits, or essential test requirements for a test suite.
2. **[Add a Quality Gate to a Test Suite](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_add_quality_gate_to_test_suite.htm&release=264.0.0&type=5)**  
    Attach a quality gate rule to a test suite to enforce pass criteria before work items can be promoted.
3. **[Remove a Quality Gate from a Test Suite](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_remove_quality_gate_from_test_suite.htm&release=264.0.0&type=5)**  
    Detach a quality gate rule from a test suite to remove the enforcement criteria for that suite.

#### See Also

- [Create a Quality Gate Rule](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_create_quality_gate_rule.htm&release=264.0.0&type=5 "Define a quality gate rule that sets the pass threshold, severity limits, or essential test requirements for a test suite.")
- [Add a Quality Gate to a Test Suite](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_add_quality_gate_to_test_suite.htm&release=264.0.0&type=5 "Attach a quality gate rule to a test suite to enforce pass criteria before work items can be promoted.")
- [Remove a Quality Gate from a Test Suite](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_remove_quality_gate_from_test_suite.htm&release=264.0.0&type=5 "Detach a quality gate rule from a test suite to remove the enforcement criteria for that suite.")