---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9382811f67653feffc09c8566b8aebb670f9024c01570a19eb6ae45b6443653
title: Flow Orchestration MuleSoft Steps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_concepts_steps_mulesoft.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_concepts_steps_mulesoft.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8530ae6c9cd88f3b323a4ebd67e44a1dbe70ea9adec0a6583383e68821c5d4a
description: A MuleSoft step asynchronously runs an operation imported from a MuleSoft API and has no user interaction. You can control when a MuleSoft step is ready to start.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Flow Orchestration MuleSoft Steps

A MuleSoft step asynchronously runs an operation imported from a MuleSoft API and has no user interaction. You can control when a MuleSoft step is ready to start.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note The Step resource in Flow Orchestration isn't related to the discontinued Step element in flows.

## MuleSoft Step Work Cycle

![The workflow for a MuleSoft step in an orchestration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/orchestration/orchestrator_mulesoft_step_work_cycle.png)

## When to Start the Step

To control when a MuleSoft step starts, under Select When to Start the Step, select a condition.

 
| Step Condition | Requires |
| --- | --- |
| **When the stage starts, the step starts** | — |
| **When another step is marked Completed, the step starts** | The name of the step that must be completed before the step can start |
| **When the specified requirements are met, the step starts** | Up to 10 requirements that determine whether the step can start |
| **When the specified evaluation flow returns True, the step starts** | The name of the active evaluation flow that determines whether the step can start |

## Running Context of a MuleSoft Action Called by a MuleSoft Step

For API version 60.0 and later, by default, a MuleSoft action called by a MuleSoft step runs in the context of the Automated Process User. To run a MuleSoft action in the context of a different user, use the Select Who to Run the Action As section in the MuleSoft step's Properties panel.

For API version 59.0 and earlier, a MuleSoft action called by a MuleSoft step runs in the context of the user that the orchestration ran as before the MuleSoft step starts.

#### See Also

- [Evaluation Flows in Orchestrations](https://help.salesforce.com/s/articleView?id=platform.orchestrator_concepts_flows_evaluation_flows.htm&release=264.0.0&type=5 "When you need more than 3 requirements to control stage and step execution, use an evaluation flow. Select the Evaluation Flow tile in the New Flow window to create an evaluation flow.")