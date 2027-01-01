---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40451c5e989d7ebe8c2f0bc7590603a4fe63d575d257217caf7e70d8bbeb1a9b
title: $Flow Global Variables Flow Approval Processes Resource
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_ref_resources_system_variables.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_ref_resources_system_variables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9ed9b95818f1bda1a6614069735e0e8e6c2afe639af54a9c13232e0ce0e2dc5
description: Some $Flow global variables provide information about the orchestration run associated with a parent approval submission. Some variables contain system-provided values. You can update the other variables throughout the flow approval process by storing output values in the variables. Because flow approval processes don't support Assignment elements, flow approval processes don't support any global variables that are assigned values with the Assignment element.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# `$Flow` Global Variables Flow Approval Processes Resource

Some `$Flow` global variables provide information about the orchestration run associated with a parent approval submission. Some variables contain system-provided values. You can update the other variables throughout the flow approval process by storing output values in the variables. Because flow approval processes don't support Assignment elements, flow approval processes don't support any global variables that are assigned values with the Assignment element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

  
| Global Variable | Label | Description |
| --- | --- | --- |
| `$Flow.CurrentDate` | Running Flow Interview > CurrentDate | Date when the flow interview executes the element that references the global variable. |
| `$Flow.CurrentDateTime` | Running Flow Interview > CurrentDateTime | Date and time when the flow interview executes the element that references the global variable. |
| `$Flow.CurrentRecord` | Running Flow Interview > CurrentRecord | Not supported for Flow Approval Processes. |
| `$Flow.CurrentStage` | Running Flow Interview > CurrentStage | Not supported for Flow Approval Processes. |
| `$Flow.FaultMessage` | Running Flow Interview > FaultMessage | System fault message that can help flow administrators troubleshoot run-time issues. |
| `$Flow.InterviewGuid` | Running Flow Interview > InterviewGuid | Unique identifier for the interview. |
| `$Flow.InterviewStartTime` | Running Flow Interview > InterviewStartTime | Date and time when the flow interview started. For a flow launched by a Subflow element, `$Flow.InterviewStartTime` indicates when the initial parent flow started. |