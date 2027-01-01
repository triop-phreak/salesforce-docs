---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca2f5989e186272e5f9bc6d7ea5efc2b6a1d18fed78efcb9017cc9bb707e0158
title: Flow Orchestration Connectors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_ref_connectors.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_ref_connectors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 396fdf4027187839fd04922430e5dc08b55c2d0b739948087ed5b58f421e66ab
description: Connectors determine the available paths that an orchestration can take at run time. On the canvas in Flow Builder, a connector looks like a line that connects one element to another.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Flow Orchestration Connectors

Connectors determine the available paths that an orchestration can take at run time. On the canvas in Flow Builder, a connector looks like a line that connects one element to another.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

## Connector Types

An orchestration can contain different types of connectors.

Default

![Example of unlabeled connector](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/connector_default.png)

Has no label and identifies which element to execute next.

Decision Outcome

![Example of outcome connector](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/connector_decision_outcome.png)

Uses the label defined in the corresponding decision element outcome and identifies which element to execute when the decision outcome criteria are met.

Fault

![Example of fault connector](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/connector_fault.png)

Is labeled **Fault** and identifies which element to execute when the attached stage or a step within the attached stage results in an error.

Incoming Go To (Decision)

![Example of incoming go to connector for a decision element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/automated_approvals/flow_approval_process_connector_go_to_incoming_decision.png)

Is labeled **\+ x connections** and identifies how many incoming go to connections a decision element has.

Incoming Go To (Stage)

![Example of incoming go to connector for a stage element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/automated_approvals/flow_approval_process_connector_go_to_incoming.png)

Is labeled **\+ x connections** above the steps and identifies how many incoming go to connections a stage element has.

[Outgoing Go To](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_build_logic_route.htm&release=264.0.0&type=5 "Flow approval processes use Auto-Layout in Flow Builder. In Auto-Layout, elements on the canvas are spaced and connected automatically. Use Go To connectors when you have elements that don’t follow the usual consecutive auto-layout path.")

![Example of outgoing go to connector](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/orchestration/connector_got_to_outgoing.png)

Is labeled with the name of the connected element and identifies which element to go to and execute next. Use to create loops in an orchestration.