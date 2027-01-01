---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d5c0fba4ee16b78022bcd88ecd0d36e5eba1c8b0144da21ddac37e6d28a0031
title: Considerations for Chatter Post Templates for Approval Requests from Classic Approval Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/approvals_post_templates_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.approvals_post_templates_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2132bc9db046fc97c93b345a629d9ee0c580979845c33b5b13f8fe8d1c019b5
description: Keep these limitations and dependencies in mind when working with post templates.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Considerations for Chatter Post Templates for Approval Requests from Classic Approval Processes

Keep these limitations and dependencies in mind when working with post templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class="" id="approvals_post_templates_considerations__d4456e54"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Try [Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals.htm&release=264.0.0&type=5 "As your company grows, so does the complexity of your approvals, often requiring input from multiple people in different departments across different time zones. This complexity can mean that you spend more time waiting for each person to complete their review in the right order. Flow Approval Processes helps you coordinate multistep reviews that involve users, systems, and conditional paths."), a modern alternative to Classic Approval Processes. This new feature provides a more flexible, user-friendly flow-based interface, and it can trigger on record changes, supporting Apex extensibility and detailed logging for compliance and audit trails. It supports dynamic routing based on data and business rules, unlike Classic Approval Processes, which are tied to specific objects and offer limited support for processes by using conditions. With Flow Approval Processes, you can monitor submitted records and quickly identify bottlenecks, giving you unprecedented visibility into approval workflows. And, like Classic Approval Processes, Flow Approval Processes don’t consume automation credits or orchestration runs.

## Limitations

- The associated object must be enabled for approvals and feed tracking.
- If an approval post template is in use by a classic approval process, you can't delete it.
- Chatter posts for approval requests only appear in Salesforce Classic. To respond to approval requests in Lightning Experience, users go to the Approval Requests tab.

## Dependencies

- Deleting a custom field removes it from any approval post template that references it. Existing posts aren't affected. Undeleting the custom field restores it to the available fields list, but doesn't restore it to any approval post templates that previously contained it.
- Deleting (or undeleting) a custom object also deletes (or undeletes) its associated approval post templates and any of its approval request posts that are already in Chatter feeds.
- If you rename a custom object, approval post templates associated with it update accordingly.

#### See Also

- [Create a Chatter Post Template for Classic Approval Processes](https://help.salesforce.com/s/articleView?id=platform.approvals_post_templates_create.htm&release=264.0.0&type=5 "Identify which fields to display in an approval request post.")
- [Limits and Considerations for Classic Approval Processes](https://help.salesforce.com/s/articleView?id=platform.approvals_considerations.htm&release=264.0.0&type=5 "Before you automate something with a classic approval process, be aware of the limits and considerations.")