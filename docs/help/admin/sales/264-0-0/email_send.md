---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56bbb98f4f4d5dda9c6bc5dc3921fd579ba560e973c16a8cb3cf6a03a7ae27e5
title: Send Email in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/email_send.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.email_send.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82d19dc5d5686f3c7259b6017a8b9fdc396a4f169d61f701064a29af99ceb3cf
description: Email your contacts, leads, person accounts, and coworkers directly from account, contact, lead, opportunity, case, campaign, or custom object pages in Salesforce Classic.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Send Email in Salesforce Classic

Email your contacts, leads, person accounts, and coworkers directly from account, contact, lead, opportunity, case, campaign, or custom object pages in Salesforce Classic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except <strong>Essentials</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50373e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50373e66 ">To send email:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50373e66 ">Send Email</td>

          </tr>
        </tbody>
      </table>

1. On the Activity History related list of a record, click **Send an Email**.
2. To change formatting type, click **Text-Only** or **Switch to HTML**.
3. To use a [predefined email template](https://help.salesforce.com/s/articleView?id=sales.admin_emailtemplates.htm&release=264.0.0&type=5 "Use email templates to increase productivity and ensure consistent messaging. Email templates with merge fields let you quickly send emails that include field data from Salesforce records."), click **Select Template**.
4. Complete the fields.
5. Click **Send**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note When you send an email to a Contact or Lead through the Send an Email composer, it checks the recipients' email opt-out preference. If any recipients have opted out, you see a warning banner. When you enter an email address into the **Additional To**, **CC**, or **BCC** field, the composer doesn't check the email opt-out preference and no warnings are shown.

#### See Also

- [Considerations for Sending Email in Salesforce Classic](https://help.salesforce.com/s/articleView?id=sales.email_send_considerations.htm&release=264.0.0&type=5 "Before you send email, consider a few key points.")
- [Guidelines for Working with Email](https://help.salesforce.com/s/articleView?id=sales.email_send_notes.htm&release=264.0.0&type=5 "Consider a few pieces of advice for working with emails, including information for customers that use Email-to-Case and Enhanced Email.")
- [Send Mass Email in Salesforce Classic](https://help.salesforce.com/s/articleView?id=sales.email_mass.htm&release=264.0.0&type=5 "Send an email to a group of contacts, leads, person accounts, or coworkers.")
- [Send Email from a Record in Lightning Experience](https://help.salesforce.com/s/articleView?id=sales.send_email_directly_from_crm_record.htm&release=264.0.0&type=5 "Send rich-text email, including attachments, directly from the record you’re on. Send to customers, colleagues, or any valid email address.")