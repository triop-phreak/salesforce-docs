---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09fdf358877ddfd1b6f410355644138568f58b30034e976970fc7eb2c6d73c54
title: Prepare to Create a Classic Approval Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/approvals_checklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.approvals_checklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ee7d057ba54059376918e4c9d40ea2fd0c5cbe8368e2163fccd7749602f26aa
description: Plan each classic approval process carefully to ensure a successful implementation.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Prepare to Create a Classic Approval Process

Plan each classic approval process carefully to ensure a successful implementation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class="" id="approvals_checklist__d5266e54"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Try [Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals.htm&release=264.0.0&type=5 "As your company grows, so does the complexity of your approvals, often requiring input from multiple people in different departments across different time zones. This complexity can mean that you spend more time waiting for each person to complete their review in the right order. Flow Approval Processes helps you coordinate multistep reviews that involve users, systems, and conditional paths."), a modern alternative to Classic Approval Processes. This new feature provides a more flexible, user-friendly flow-based interface, and it can trigger on record changes, supporting Apex extensibility and detailed logging for compliance and audit trails. It supports dynamic routing based on data and business rules, unlike Classic Approval Processes, which are tied to specific objects and offer limited support for processes by using conditions. With Flow Approval Processes, you can monitor submitted records and quickly identify bottlenecks, giving you unprecedented visibility into approval workflows. And, like Classic Approval Processes, Flow Approval Processes don’t consume automation credits or orchestration runs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note It isn’t possible to create approval processes on the User object with Classic Approval Processes. However, you can create approval processes on the User object by using [Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals.htm&release=264.0.0&type=5 "As your company grows, so does the complexity of your approvals, often requiring input from multiple people in different departments across different time zones. This complexity can mean that you spend more time waiting for each person to complete their review in the right order. Flow Approval Processes helps you coordinate multistep reviews that involve users, systems, and conditional paths.").

Review the following checklist before creating your classic approval process.

- [Prepare an approval request email template.](https://help.salesforce.com/s/articleView?id=platform.approvals_checklist.htm&release=264.0.0&type=5)
- [Prepare an approval request post template.](https://help.salesforce.com/s/articleView?id=platform.approvals_checklist.htm&release=264.0.0&type=5)
- [Determine the approval request sender.](https://help.salesforce.com/s/articleView?id=platform.approvals_checklist.htm&release=264.0.0&type=5)
- [Determine the assigned approver.](https://help.salesforce.com/s/articleView?id=platform.approvals_checklist.htm&release=264.0.0&type=5)
- [Determine the delegated approver.](https://help.salesforce.com/s/articleView?id=platform.approvals_checklist.htm&release=264.0.0&type=5)
- [Decide if your approval process needs a filter.](https://help.salesforce.com/s/articleView?id=platform.approvals_checklist.htm&release=264.0.0&type=5)
- [Design initial submission actions.](https://help.salesforce.com/s/articleView?id=platform.approvals_checklist.htm&release=264.0.0&type=5)
- [Decide if users can approve requests from a wireless device.](https://help.salesforce.com/s/articleView?id=platform.approvals_checklist.htm&release=264.0.0&type=5)
- [Determine if users can edit records that are awaiting approval.](https://help.salesforce.com/s/articleView?id=platform.approvals_checklist.htm&release=264.0.0&type=5)
- [Decide if records should be auto-approved or rejected.](https://help.salesforce.com/s/articleView?id=platform.approvals_checklist.htm&release=264.0.0&type=5)
- [Determine how many levels your process has.](https://help.salesforce.com/s/articleView?id=platform.approvals_checklist.htm&release=264.0.0&type=5)
- [Determine the actions when an approval request is approved or rejected.](https://help.salesforce.com/s/articleView?id=platform.approvals_checklist.htm&release=264.0.0&type=5)

## Which email template do you want to use for approval requests?

The email template you specify on an approval process is used when notifying users that an approval request is assigned to them. You can use the Salesforce default email template or create your own template. Include the appropriate approval process merge fields to link directly to the approval request. Does your org have email approval response enabled? If so, the default email template includes instructions for replying to an approval request. Type approve, approved, yes, reject, rejected, or no in the first line of the email body and add comments in the second line.

## Which Chatter post template do you want to use for approval requests?

If your org has Approvals in Chatter enabled, specify an approval post template to use when notifying a user via Chatter about an assigned approval request. You can use the Salesforce default post template or create your own.

## Who is the sender of approval requests?

Approval request notifications are sent from the user who submitted the record for approval. When you configure an email alert, you can add a different return email address for these notifications. You can choose the email address of the default workflow user or a previously configured and verified org-wide address. Determine which email address to use.

## Who can approve requests?

Any of the following can approve or reject a request.

- A user or queue that the approval request submitter chooses.
- A queue specified by the administrator.
- A user listed in the Manager standard field on the submitter’s user detail page.
- A user listed in a custom hierarchy field on the submitter’s user detail page.
- Any combination of users and related users (users listed in a standard or custom field on the submitted record) specified by the administrator.

## Do you want approval requests delegated to another user for approval?

An approver can designate a delegate to approve requests, but you can disable this option. To assign delegates, populate the Delegated Approver field for each user’s detail page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Internal Salesforce users are listed by and can be added using the Delegated Approver lookup field. Use Data Loader and a comma-delineated (CSV) file to add users with communities licenses as Delegated Approvers. The CSV uses the CommunityUserId rather than the UserId for DelegatedApproverId. Communities licenses are used with Experience Cloud sites and legacy portals.

## Which records are included in this process?

Determine what attributes a record must have to be included in your approval process. If necessary, create the custom fields to store this information so that you can use it in your filter criteria. For example, if you want to include expense records from your headquarters office only, create a custom picklist field called Office Location that has two options: “HQ” and “Field.” Then, you would specify in your filter criteria that records must have “HQ” in the Office Location field to be included in the approval process.

## What happens when a record is first submitted for approval?

When users submit a record for approval, Salesforce automatically locks the record so that other users can’t change it while it’s awaiting approval. You can still add campaign members to campaigns locked for approval.

Decide if you want other workflow actions to happen when a record is first submitted, such as email alerts, tasks, field updates, and outbound messages. These actions become your initial submission actions.

## Can users approve requests from a mobile device?

Determine if you want to require users to log in to Salesforce to approve requests. You can also set up your approval process to allow users to approve requests remotely using a mobile browser.

## Who can edit records that are awaiting approval?

Records submitted for approval are locked. Users with the “Modify All Records” object-level permission for the given object or the “Modify All Data” permission can always unlock a record and edit it. You can also specify that the currently assigned approver can edit the record. You can still add campaign members to campaigns locked for approval.

## Can records be automatically approved, rejected, or skipped based on certain criteria?

You can set entry criteria for each step of your process. Configure Salesforce to approve, reject, or skip the process if a record doesn’t meet the criteria. For example, all expenses submitted with an Amount less than $15 are automatically approved.

## How many people have to approve these requests?

An approval process can have several layers of approvals. Determine how many users have to approve requests and in what order.

## What happens when a request is approved or rejected?

When a request is recalled, approved, or rejected, Salesforce can perform up to 10 instances of each of the following types of actions—up to 40 actions total. You can also configure up to 40 actions to occur when a record has received all necessary approvals or is rejected.

#### See Also

- [Set Up a Classic Approval Process](https://help.salesforce.com/s/articleView?id=platform.approvals_getting_started.htm&release=264.0.0&type=5 "If classic Approval Processes is the right automation tool for your business process, follow these high-level steps to create one for your org.")
- [Limits and Considerations for Classic Approval Processes](https://help.salesforce.com/s/articleView?id=platform.approvals_considerations.htm&release=264.0.0&type=5 "Before you automate something with a classic approval process, be aware of the limits and considerations.")
- [Sample Classic Approval Processes](https://help.salesforce.com/s/articleView?id=platform.approvals_useful_approval_processes.htm&release=264.0.0&type=5 "Review samples of common classic approval processes to help you get started creating your own.")