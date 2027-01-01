---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c7c85183ec53bbf16a6cf5bb6e700bc361bbbf2456625762a2c94c97537e91f
title: Approval Process Execution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/approvals_approval_process_execution.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.approvals_approval_process_execution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20509643d68fcbe9d9919cfe5688a56c03e43f9bb4aff05a410ebff77a840af8
description: This section covers errors and expected behaviors that occur after a flow is activated and in use.
products:
  - Revenue Cloud
release: "264"
---
# Approval Process Execution

This section covers errors and expected behaviors that occur after a flow is activated and in use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Advanced Approvals is enabled</td></tr></tbody></table>

## Execution Errors

When a flow execution results in an errored state, this is often due to multiple steps trying to lock the same record simultaneously or because of issues rendering the Work Item screen guide. Administrators should be directed to review the flow in **Paused and Failed Interviews** within Setup or check the error email sent to the admin user for specific troubleshooting details.

## Multiple Reviewers Conflict

A user may receive an error stating a work item is already completed if they attempt to review it at the same time as another member of their group or queue. The system correctly processes the first user's completion request and rejects the second user's request. No action is required as this is normal system operation.