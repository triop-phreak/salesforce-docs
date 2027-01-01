---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c017060bb3ac4fe1e1dd59b463e2ad2faa9b8d23a2813d4c6e3ec7f2eebfd769
title: Classic Approval Processes Terminology
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/approvals_terminology.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.approvals_terminology.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e1c2c29a8def0ca539f410a5b7ab4fc278c2c0c5dccd418a13177208881131d
description: Salesforce uses this terminology for classic approval processes.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Classic Approval Processes Terminology

Salesforce uses this terminology for classic approval processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class="" id="approvals_terminology__d4379e54"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Try [Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals.htm&release=264.0.0&type=5 "As your company grows, so does the complexity of your approvals, often requiring input from multiple people in different departments across different time zones. This complexity can mean that you spend more time waiting for each person to complete their review in the right order. Flow Approval Processes helps you coordinate multistep reviews that involve users, systems, and conditional paths."), a modern alternative to Classic Approval Processes. This new feature provides a more flexible, user-friendly flow-based interface, and it can trigger on record changes, supporting Apex extensibility and detailed logging for compliance and audit trails. It supports dynamic routing based on data and business rules, unlike Classic Approval Processes, which are tied to specific objects and offer limited support for processes by using conditions. With Flow Approval Processes, you can monitor submitted records and quickly identify bottlenecks, giving you unprecedented visibility into approval workflows. And, like Classic Approval Processes, Flow Approval Processes don’t consume automation credits or orchestration runs.

## Approval Actions

An approval action for classic Approval Processes occurs when all required approvers approved a step.

## Approval Process

A classic approval process automates how records are approved in Salesforce. A classic approval process specifies each step of approval, including from whom to request approval and what to do at each point of the process.

## Approval Request

An approval request for a classic approval process is an email, Salesforce app notification, Lightning Experience notification, or Chatter post. The approval request notifies the recipients that a record was submitted for them to approve.

## Approval Steps

Approval steps in a classic approval process define the chain of approval for a particular approval process. Each step determines:

- Which records can advance to that step
- Who to assign approval requests to
- Whether to let each approver’s delegate respond to the requests

The first step specifies what to do if a record doesn’t advance to that step. Later steps specify what happens if an approver rejects the request.

## Assigned Approver

The assigned approver in a classic approval process is the user responsible for responding to an approval request.

## Delegated Approver

A delegated approver in a classic approval process is someone appointed by an assigned approver as an alternate for approval requests.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Internal Salesforce users are listed by and can be added using the Delegated Approver lookup field. Use Data Loader and a comma-delineated (CSV) file to add users with communities licenses as Delegated Approvers. The CSV uses the CommunityUserId rather than the UserId for DelegatedApproverId. Communities licenses are used with Experience Cloud sites and legacy portals.

## Email Approval Response

Email approval response lets users respond to approval requests by replying to an email notification.

## Initial Submission Actions

An initial submission action for a classic approval process occurs when a user first submits a record for approval using a classic approval process. By default, the record is locked.

## Final Approval Actions

Final approval actions for classic approval processes occur when all required approvals were obtained.

## Final Rejection Actions

A final rejection action for a classic approval process occurs when an approver rejects the request and it moves to the final rejection state.

## Outbound Message

An outbound message in a classic approval process sends information to a designated endpoint, like an external service. You can configure outbound messages from Setup. Configure the external endpoint and use SOAP API to create a listener for the messages.

## Process Instance

A process instance represents one instance of a classic approval process. A new process instance is created each time a record is submitted for approval using a classic approval process.

## Process Instance Node

A process instance node represents an instance of an approval step in a classic approval process. The system creates a process instance node each time a record enters a step in a classic approval process. The system doesn’t create a process instance node when the record doesn’t meet the step criteria, or the classic approval process instance is completed without entering the step.

## Recall Actions

A recall action occurs when a submitted approval request of a classic approval process is recalled. By default, the record is unlocked.

## Record Locking

Record locking prevents users from editing a record, regardless of field-level security or sharing settings. By default, Salesforce locks records that are pending approval using classic approval processes. Only admins can edit locked records.

#### See Also

- [Classic Approval Processes](https://help.salesforce.com/s/articleView?id=platform.what_are_approvals.htm&release=264.0.0&type=5 "It’s likely that you’re familiar with process automation in the form of workflow rules. Approval processes take automation one step further, letting you specify a sequence of steps that are required to approve a record.")
- [Automated Actions](https://help.salesforce.com/s/articleView?id=platform.customize_automatedactions.htm&release=264.0.0&type=5 "An automated action is a reusable component that performs some sort of action behind the scenes—like updating a field or sending an email. After you create an automated action, add it to a process, milestone, or other automated process.")
- [Set Up a Classic Approval Process](https://help.salesforce.com/s/articleView?id=platform.approvals_getting_started.htm&release=264.0.0&type=5 "If classic Approval Processes is the right automation tool for your business process, follow these high-level steps to create one for your org.")