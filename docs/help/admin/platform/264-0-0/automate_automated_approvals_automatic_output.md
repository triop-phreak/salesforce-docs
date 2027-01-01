---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1a267ddbd673bec81e5d4096e9e929fc6c931c83b4ef6c5523d5f1bdcf372d7
title: Automatic Output in Flow Approval Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_automatic_output.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_automatic_output.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2578843e4a5d1ea1252b0bc666c7eaeef97c36b60c8916ba95a3fdf685703e3f
description: Flow approval processes reference the status of stages and steps and output from referenced flows using automatic output.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Automatic Output in Flow Approval Processes

Flow approval processes reference the status of stages and steps and output from referenced flows using automatic output.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

Flow Builder allows you to reference all automatic output resources anywhere in your flow approval process. When the flow approval process runs, however, it must process an element or resource before associated automatic output can be referenced. So when creating a flow approval process, make sure to reference automatic output resources only when they can be expected to have assigned values.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note To allow a flow approval process access to a user-defined output variable in a flow called by a step, mark it as **Available for output** in the flow.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note A flow approval process uses the isOrchestrationConditionMet output variable in evaluation flows. All other user-defined output variable values from evaluation flows are discarded.

Orchestration Run Access to Automatic Output  
| Automatic Output | Run-Time Availability |
| --- | --- |
| Stage Status | After the stage is in progress |
| Step Status | After the parent stage is in progress |
| Flow Output Variable | After the parent step has been completed |