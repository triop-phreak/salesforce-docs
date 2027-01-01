---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95833cdffec842fbb1cd18b8d023584954e61ef7d7020d50cc2badba827ab820
title: Specify Rejection Behavior for an Approval Step in a Classic Approval Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/approvals_step_rejection.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.approvals_step_rejection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69bd6c35869cf629277c6726a6db0c6e3783921d70a1cc5590bde9f089d1cc8a
description: Configure what happens if an approver rejects a request. The final rejection actions for the classic approval process determine the first step’s rejection behavior.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Specify Rejection Behavior for an Approval Step in a Classic Approval Process

Configure what happens if an approver rejects a request. The final rejection actions for the classic approval process determine the first step’s rejection behavior.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class="" id="approvals_step_rejection__d4850e54"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Try [Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals.htm&release=264.0.0&type=5 "As your company grows, so does the complexity of your approvals, often requiring input from multiple people in different departments across different time zones. This complexity can mean that you spend more time waiting for each person to complete their review in the right order. Flow Approval Processes helps you coordinate multistep reviews that involve users, systems, and conditional paths."), a modern alternative to Classic Approval Processes. This new feature provides a more flexible, user-friendly flow-based interface, and it can trigger on record changes, supporting Apex extensibility and detailed logging for compliance and audit trails. It supports dynamic routing based on data and business rules, unlike Classic Approval Processes, which are tied to specific objects and offer limited support for processes by using conditions. With Flow Approval Processes, you can monitor submitted records and quickly identify bottlenecks, giving you unprecedented visibility into approval workflows. And, like Classic Approval Processes, Flow Approval Processes don’t consume automation credits or orchestration runs.

 
| Option | Description |
| --- | --- |
| **Perform all rejection actions...** | Rejects the request even if previous steps were approved. Salesforce performs all rejection actions specified for this step and all final rejection actions. |
| **Perform ONLY the rejection actions for this step...** | Rejects the request, and returns the approval request to the previous approver. Salesforce performs all rejection actions specified for this step. |