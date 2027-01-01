---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9ae2667149f521aaac500b531cc0cb4b85eb1e210ad73b6ba00ea3cf59dd9c9
title: Considerations for Evaluation Flows for Flow Approval Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_considerations_evaluation_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_considerations_evaluation_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5701d38aadf1070dd03765006a2bca19a0185695e0e0e8349aa03addb5475c06
description: An evaluation flow is an autolaunched flow with a process type of Evaluation Flow that contains a predefined Boolean output variable. Use evaluation flows to define complex entry or exit conditions in flow approval processes. Before you use an evaluation flow, review the general guidelines and how to manage the predefined output variable.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Considerations for Evaluation Flows for Flow Approval Processes

An evaluation flow is an autolaunched flow with a process type of Evaluation Flow that contains a predefined Boolean output variable. Use evaluation flows to define complex entry or exit conditions in flow approval processes. Before you use an evaluation flow, review the general guidelines and how to manage the predefined output variable.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

## General Guidelines

Use an evaluation flow when you can't clearly define your entry or exit criteria with 10 requirements.

In evaluation flows, don’t loop through records or make external callouts.

To pass variables from the flow approval process associated with an approval submission into an evaluation flow, use evaluation flow input variables.

## Output Variable

An evaluation flow has one output variable named isOrchestrationConditionMet.

The isOrchestrationConditionMet output variable must be Boolean and initialized to `false`.

The values of all output variables other than isOrchestrationConditionMet are discarded and aren't used by the flow approval process.