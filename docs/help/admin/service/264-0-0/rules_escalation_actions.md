---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a00e1ccc326abd6543fcd2fe05751f6773f88e4cec0aefb1c34fa0a74a73afc
title: Escalation Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/rules_escalation_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.rules_escalation_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90f0e2f408c6e43e163cc8c76a105e63db3ef293e5ca217924c8850aebbd8d92
description: Escalation actions specify when the case escalates and what happens when the case escalates. An escalation rule can reassign the case to another support rep (user) or support queue (queue). An escalation rule also can send notification emails to the new assignee, to the current case owner, and to other recipients.
products:
  - Service Cloud
release: "264"
---
# Escalation Actions

Escalation actions specify when the case escalates and what happens when the case escalates. An escalation rule can reassign the case to another support rep (user) or support queue (queue). An escalation rule also can send notification emails to the new assignee, to the current case owner, and to other recipients.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Let’s break down the parts of an escalation action and go over best practices for each step:

![Screenshot showing Escalation Actions page with boxes around the Auto-reassign cases section and the Select users to notify section](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/rules/rules_escalation_actions_boxes.png)

Age Over

Salesforce escalates the case if the case hasn’t been closed within this time period \[1\]. For example, escalate the case if it hasn’t been closed within five hours.

This time is calculated from the date field set in the Specify how escalation times are set field in the rule entry. No two escalation actions can have the same number in this field.

The Age Over field is required, because escalation rules are time-based.

Auto-Reassign Cases

When a case escalates, Salesforce can reassign the case to a different user or queue \[2\].

- Queue or User—Select a user or queue to reassign the case to. When a case is reassigned, the queue or user becomes the new case owner. Companies typically reassign cases to a queue instead of a specific user. For example, if Level 1 support doesn’t resolve a case within 24 hours, the case is reassigned to the Level 2 support queue.
- Notification Template—Select a notification template to use to send a notification email to the assignee.

If you select a Notification Template, then Salesforce sends a notification email to the new case owner. The template controls which fields are included in the notification email. For example, the email template might include the case number, case contact, account name, and case reason so that the new case owner can quickly understand the situation.

Notify Users

When a case escalates, Salesforce can send a notification email so that a user, the current case owner, or other email recipients know that the case is escalating \[3\].

- Notify This User—Select a user to notify. For example, you might want to notify the support manager.
- Notify Case Owner—Send an email to the current case owner to remind them that the case is escalating. Select this checkbox when you want to notify the case owner but haven’t reassigned the case.
- Additional Emails—You can send notification emails to other people when a case is escalated. Enter up to five email addresses, each on a separate line. For example, you can set up an escalation rule to notify support managers or executives so that they know that a case is escalating.
- Notification Template—If you select Notify This User, Notify Case Owner, or Additional Emails, then you must select a notification template to send a notification email to the user, case owner, or additional recipients. The template controls which fields are included in the notification email.

#### See Also

- [Set Up Escalation Rules](https://help.salesforce.com/s/articleView?id=service.rules_escalation_create.htm&release=264.0.0&type=5 "Escalation rules automatically escalate cases when the case meets the criteria defined in the rule entry. You can create rule entries, which define criteria for escalating a case, and escalation actions, which define what happens when a case escalates.")
- [Escalation Rule Entries](https://help.salesforce.com/s/articleView?id=service.rules_escalation_rule_entry.htm&release=264.0.0&type=5 "Escalation criteria specify the conditions under which a case escalates. We store your criteria in a rule entry.")