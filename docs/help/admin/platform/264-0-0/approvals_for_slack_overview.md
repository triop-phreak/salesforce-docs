---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef4646470a4c20777945082faa24e12938703379532c1f53eebaedb4672c54b8
title: Where Do Slack Classic Approval Notifications for Classic Approval Processes Appear?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/approvals_for_slack_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.approvals_for_slack_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acf24c347b6e314301a0cf536e892629957c55533d6f64df5aa6921e256d6a99
description: When you have Approvals in Slack enabled, approval notifications are sent to the approver via the Salesforce Digital HQ app as a direct message in Slack. To see the approval request post, you must have access to Slack.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Where Do Slack Classic Approval Notifications for Classic Approval Processes Appear?

When you have Approvals in Slack enabled, approval notifications are sent to the approver via the Salesforce Digital HQ app as a direct message in Slack. To see the approval request post, you must have access to Slack.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class="" id="approvals_for_slack_overview__d4356e54"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Try [Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals.htm&release=264.0.0&type=5 "As your company grows, so does the complexity of your approvals, often requiring input from multiple people in different departments across different time zones. This complexity can mean that you spend more time waiting for each person to complete their review in the right order. Flow Approval Processes helps you coordinate multistep reviews that involve users, systems, and conditional paths."), a modern alternative to Classic Approval Processes. This new feature provides a more flexible, user-friendly flow-based interface, and it can trigger on record changes, supporting Apex extensibility and detailed logging for compliance and audit trails. It supports dynamic routing based on data and business rules, unlike Classic Approval Processes, which are tied to specific objects and offer limited support for processes by using conditions. With Flow Approval Processes, you can monitor submitted records and quickly identify bottlenecks, giving you unprecedented visibility into approval workflows. And, like Classic Approval Processes, Flow Approval Processes don’t consume automation credits or orchestration runs.

- Users review the request, and select **Approve** or **Reject**, or select **Show More** to be directed to the Salesforce app to view details.
    
    ![An approval request in Slack](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/approvals_on_slack_request.png)
- Users can continue to receive email, Lightning Experience, and mobile notifications about approval requests.