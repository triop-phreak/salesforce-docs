---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31e713da7d1faec9d344e8aca0ec44ffbced8ce20a24442a869d532b275210c0
title: Create Approval Alert Content Definition Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/approvals_create_approval_alert_content_definition_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.approvals_create_approval_alert_content_definition_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53ae2899bf6f733576875c76d84b1313d2022bbbb3b92b809e8ff6e2c548115c
description: To map a custom email template to notification reasons, create an approval alert content definition.
products:
  - Revenue Cloud
release: "264"
---
# Create Approval Alert Content Definition Records

To map a custom email template to notification reasons, create an approval alert content definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Advanced Approvals is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d97330e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97330e71 ">To turn on email settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97330e71 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97330e71 ">To create approval alert content definition records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97330e71 ">
              <p>Approval Admin</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Approval Designer</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that you complete these prerequisites.

- Create email templates for different notification reasons for a given record. You can use a [Lightning email template](https://help.salesforce.com/s/articleView?id=sales.email_create_a_template.htm&type=5&language=en_US) or a [Visualforce email template](https://help.salesforce.com/s/articleView?id=sales.creating_visualforce_email_templates.htm&type=5&language=en_US). If you’re using a Visualforce email template, the recipient type must be User.
- [Turn on email notification settings](https://help.salesforce.com/s/articleView?id=ind.approvals_set_up_advanced_approvals.htm&type=5&language=en_US).
- [Review these considerations](https://help.salesforce.com/s/articleView?id=ind.approvals_email_notification_behavior.htm&language=en_US) for approval emails.

1. From the App Launcher, find and select **Approvals**.
2. Click **Configure Approval Alerts**.
3. Click **New**.
4. Enter a name for the record.
5. Enter your approval flow API name and the step API name.
    
    If your email template is associated with the Approval Creation Success and the Approval Submission Approved or Rejected Status Update notification reasons, leave the step API name empty. These notification reasons apply to the entire workflow, not an individual step.
6. Under Email Template, enter the API name of your email template.
7. Select a notification reason.
8. Save your changes.