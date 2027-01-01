---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6b6028985bdb9a8b98f0c8b64b0a0fcd8da414dd538d5f99c93b21cd9c2c3cc
title: Let Users Respond to Approvals Requests from Classic Approval Processes in Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/approvals_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.approvals_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99b6abe9ae310f09a1d53b4b7c3b9fab4b54ca20a003b25a7257cb075d0cf4a3
description: If your users don’t need in-depth information to decide how to respond to an approval request, and they have a connection to Slack, enable Approvals in Slack. That way, a user can simply respond to the Slack notification.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Let Users Respond to Approvals Requests from Classic Approval Processes in Slack

If your users don’t need in-depth information to decide how to respond to an approval request, and they have a connection to Slack, enable Approvals in Slack. That way, a user can simply respond to the Slack notification.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Try [Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals.htm&release=264.0.0&type=5 "As your company grows, so does the complexity of your approvals, often requiring input from multiple people in different departments across different time zones. This complexity can mean that you spend more time waiting for each person to complete their review in the right order. Flow Approval Processes helps you coordinate multistep reviews that involve users, systems, and conditional paths."), a modern alternative to Classic Approval Processes. This new feature provides a more flexible, user-friendly flow-based interface, and it can trigger on record changes, supporting Apex extensibility and detailed logging for compliance and audit trails. It supports dynamic routing based on data and business rules, unlike Classic Approval Processes, which are tied to specific objects and offer limited support for processes by using conditions. With Flow Approval Processes, you can monitor submitted records and quickly identify bottlenecks, giving you unprecedented visibility into approval workflows. And, like Classic Approval Processes, Flow Approval Processes don’t consume automation credits or orchestration runs.

- **[Considerations for Classic Approval Processes in Slack](https://help.salesforce.com/s/articleView?id=platform.approvals_for_slack_considerations.htm&release=264.0.0&type=5)**  
    Find out more about Approvals in Slack, before you enable it.
- **[Enable Approval Notifications for Classic Approval Processes in Slack](https://help.salesforce.com/s/articleView?id=platform.approvals_for_slack_enabling.htm&release=264.0.0&type=5)**  
    If your org uses both classic Approval Processes and Salesforce Digital HQ app, approval notifications are automatically enabled in Slack. Users receive approval requests as messages on the Salesforce Digital HQ’s Messages tab.
- **[Where Do Slack Classic Approval Notifications for Classic Approval Processes Appear?](https://help.salesforce.com/s/articleView?id=platform.approvals_for_slack_overview.htm&release=264.0.0&type=5)**  
    When you have Approvals in Slack enabled, approval notifications are sent to the approver via the Salesforce Digital HQ app as a direct message in Slack. To see the approval request post, you must have access to Slack.