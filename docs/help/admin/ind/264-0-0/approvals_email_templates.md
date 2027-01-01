---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3b0e99d3474bb1be388050ea5d6713a0c4d2211d448a56ad6616d1eb9a3aa97
title: Email Templates in Advanced Approvals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/approvals_email_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.approvals_email_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89a639f127def08b6b52e6a64d9a49ba5696862a686d48ce36dc5825ff20d729
description: In an approval workflow, a request passes through multiple stages and reviewers. To provide reviewers and submitters clear and contextual information in their emails, create custom email templates for different notification reasons.
products:
  - Revenue Cloud
release: "264"
---
# Email Templates in Advanced Approvals

In an approval workflow, a request passes through multiple stages and reviewers. To provide reviewers and submitters clear and contextual information in their emails, create custom email templates for different notification reasons.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Advanced Approvals is enabled</td></tr></tbody></table>

With Lightning or Visualforce email templates, use advanced formatting capabilities that help organize details for complex records, such as quotes. The formatted template helps the reviewer review all the necessary details to act on the request directly from their email.

Create an email template for each of these notification reasons in an approval workflow. The template defines the specific trigger event that sends the email to the reviewer and the submitter. A reviewer can be a user, group, or queue.

 
| Notification reason | Definition |
| --- | --- |
| Approval Step Assignment | The reviewer is notified about the approval step. |
| Approval Step Reassignment | The new reviewer is notified about the approval step. |
| Approval Step Assignment to Delegate | The delegate of the reviewer is notified about the approval step. |
| Approval Step Reassignment to Delegate | The delegate of the newly assigned reviewer is notified about the approval step. |
| Approval Creation Success | The submitter is notified about the creation of the approval submission. |
| Approval Submission Approved or Rejected Status Update | The submitter is notified about the approval or rejection on the related approval submission. |
| Approval Work Item Approved or Rejected Status Update | The submitter is notified about the approval or rejection on the related approval work item. |
| Auto-Approval Confirmation | The reviewer is notified about the auto-approval of the resubmitted record. |

After you create the email templates, create approval alert content definition records. These record defines the association between your email template and notification reason within an approval step or the entire workflow.

- **[Create Approval Alert Content Definition Records](https://help.salesforce.com/s/articleView?id=ind.approvals_create_approval_alert_content_definition_records.htm&release=264.0.0&type=5)**  
    To map a custom email template to notification reasons, create an approval alert content definition.

#### See Also

- [Considerations for Emails in Advanced Approvals](https://help.salesforce.com/s/articleView?id=ind.approvals_email_notification_behavior.htm&release=264.0.0&type=5 "Keep these considerations in mind when working with approval emails and notifications.")