---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7836c4dd07a29be5ba303fd1b896dd6a7bed50dfb4e960377412475cde29d995
title: Send Email from a Record in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/send_email_directly_from_crm_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.send_email_directly_from_crm_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a1c09b5c889db0c27edac9f0b5c89c2652b9710782ad2ff068ca5d35da3b050
description: Send rich-text email, including attachments, directly from the record you’re on. Send to customers, colleagues, or any valid email address.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Send Email from a Record in Lightning Experience

Send rich-text email, including attachments, directly from the record you’re on. Send to customers, colleagues, or any valid email address.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d144653e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144653e81 ">To send email:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d144653e81 ">Send Email permission and access to the record that the email is sent
              from.</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144653e81 ">To attach files to email or templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d144653e81 ">Access to the file you’re attaching.</td>

          </tr>
        </tbody>
      </table>

Email is available for all objects with activity enabled, such as leads, contacts, person accounts, opportunities, cases, and custom objects.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note If your company doesn’t have Enhanced Email enabled, Salesforce creates a task record instead of the email record. If you're unsure whether you have Enhanced Email enabled, talk to your Salesforce admin.

1. Open the record from which you want to send the email.
2. Click the **Activity** tab and then click **Email**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_tip.png)
    
    Tip If you prefer to compose from a window, click the arrow button to pop out your email. While the composer window is active, you can scroll the record page to view details and other information or navigate anywhere else in Salesforce.
    
    When you send an email using the docked email composer, only a partial page refresh occurs.
3. If the To: field is blank, add an email address for a contact, lead, or person account.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
    
    Note Whether the first recipient of an email is a contact, lead, or person account has ramifications. For example, some merge fields require a certain recipient type. The first recipient’s type also affects the validation of the Related To field. For example, a lead can’t have a related to entry until it becomes a contact or person account.
4. Write your email, or insert an email template.
5. Add any attachments that you want.
    
    To attach files to an email or use a template with attached files, you need file access. To add multiple attachments from your computer, drag the files into the body of the email.
6. Optionally, click the **Insert Availability** icon to select possible meeting times.
7. Preview and send. Or select **Send Later** to schedule the email so that it arrives at an optimal time.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_example.png)

Example Jane is working on a deal, or opportunity, to sell 600 widgets to Acme Corporation. The contact for Acme is John Stamos and the opportunity record is Acme 600 Widgets. Jane wants to send an email to John, including a term sheet, and she wants that email associated with the 600 widgets opportunity record. It’s also handy to have the email available from John’s contact record.

Jane opens the Acme 600 Widgets record and writes the email, attaching the term sheet. After she sends the email, she can find a link to the email on the Acme 600 Widget opportunity record and the John Stamos contact record.

Find a link to the email in the activity timeline of the current record or the related records. If Automatic BCC is set up in your email settings, you receive a copy of the email in the inbox of your specified return address.

#### See Also

- [Considerations for Insert Availability in Lightning Experience Desktop](https://help.salesforce.com/s/articleView?id=sales.email_insert_availability.htm&release=264.0.0&type=5 "Be aware of these considerations for using Insert Availability in Lightning Experience desktop.")
- [Schedule Emails with Send Later](https://help.salesforce.com/s/articleView?id=sales.email_schedule_send_later_parent.htm&release=264.0.0&type=5 "As sales reps send emails to leads and contacts, they can schedule the emails so that they arrive at the most optimal time. Set up Scheduled Emails in Lightning Experience so that reps can update the content of a scheduled email and change its scheduled date and time.")