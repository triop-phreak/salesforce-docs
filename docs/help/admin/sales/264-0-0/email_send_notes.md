---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a00e0c2aeb2f74fc47cc86c5d370c060c6cb4acbd19277bf52d14a2e03933534
title: Guidelines for Working with Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/email_send_notes.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.email_send_notes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ae5a350514b49ba697189b9d2e6197ea0e0b2cd4ed1f69b0a52ca51f30b04df
description: Consider a few pieces of advice for working with emails, including information for customers that use Email-to-Case and Enhanced Email.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Guidelines for Working with Email

Consider a few pieces of advice for working with emails, including information for customers that use Email-to-Case and Enhanced Email.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

## General

- You can’t use custom currency fields with emails.
- Emails can have only one record type.
- When you send an email using the docked email composer, only a partial page refresh occurs.
- If you turn on Compliance BCC Email, each outgoing email is automatically copied to a compliance email address. In this case, your emails don’t have a BCC option.
- When you click a custom email field on a standard contact, lead, or person account, the email composer opens with the custom email address in the To: field. However, the email isn’t logged against the contact, lead, or person account record.
- You can select email address pills by clicking them, unless you use Safari.
- When you rename the Activity Subject field label, the change also affects the field in the email composer. Renaming this field also affects the outbound email Original Message and Forwarded Message sections, and the Subject field label in the email template editor. The change doesn't appear in the Email Message detail page. Before you change the Activity Subject field label, review your email templates and outbound email formatting.

## Default Fonts

Everywhere the email composer is used, the default font in your email composer reflects your browser’s default. Similarly, email recipients see the email in the default font set for their browser.

To ensure email recipients read text in the same font, use the email composer toolbar and explicitly select a font for the content they send. This choice overrides the default browser font for the sender and the recipient.

## Email Statistics

- The HTML Email Status related list, which is only available in Salesforce Classic, shows
    
    - the date when an email was first opened
    - the number of times the email was opened
    - the date when the email was most recently opened
    
    The HTML Email Status related list includes automatic emails such as those sent through Web-to-Lead and Web-to-Case response rules.
- To report on the statistics in the HTML Email Status related list, use the HTML Email Status Report that’s available from the Reports tab.

## File Attachments

- In Lightning Experience, you can customize whether to send files as links or attachments, depending on the total size of all attached files. From Setup, enter Email Attachments in the Quick Find box, then select **Email Attachments** under Email. Attach files as links, link files over 3 MB, or attach files if under the Salesforce email size limit.
    - If you opt to include files as links when the email and attachments exceed 3 MB, or if you use list email, a link to each file is attached to the email. When a recipient clicks a link, it opens the corresponding attachment in Salesforce Files. For example, if you attach two 1.7-MB files to an email and send it, the recipient receives the email with two links attached to it.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
        
        Note An email attachment sent as a link becomes publicly accessible. Anyone with the link can view, share, and download the file.
    - Links to attachments in Salesforce Classic expire after 30 days. You can expire the link manually.
    - Links to attachments in Lightning Experience don't expire automatically. You can expire the link manually.

## Choosing a Default Email Composer

In your personal email settings in Lightning Experience, you can choose which email composer opens when you click an email address.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Before using the personal email setting When you click an email address to compose an email, which email editor do you want to use?, confirm that the Global Publisher Layout has the email action in the **Salesforce Mobile and Lightning Experience Action** section.

- Clicking an email address opens the Salesforce email composer by default.
- When you click a custom email field on a custom object, the default desktop email client opens with the custom email address in the To: field. The desktop email client opens regardless of the user’s setting.
- When you click an email address in a report, the default desktop email client opens, regardless of the user’s setting.
- You can’t open an email composer by clicking email addresses in the List Email home page and the Email Message.

## Read-Only Recipient Fields

- In a read-only field, you can't delete the existing email address and you can't add email addresses.
- If the Cc: or Bcc: fields are disabled and empty, the fields aren’t shown in the email composer.

## For Organizations That Use Email to Case

- To show email messages in communities, you must associate the emails with cases.
- Review triggers and workflow rules that use the Email Message object.
    
    For Email Message records associated with cases, the ParentID field is always populated. With Enhanced Email, Email Message records can be associated with other records and the ParentID field can be blank. To handle email messages with a blank ParentID field, update your triggers and workflow rules.

## For Organizations That Use Enhanced Email

- An email is stored as both an Email Message record and a Task record. However, the email detail page only shows the Email Message record—not the Task record.
- If your organization uses business logic that incorporates tasks and emails:
    - Recreate any custom Task fields on the Email Message object.
    - Migrate any Task object triggers to the Email Message object.

## Copying and Pasting Tables

Results from copying and pasting tables can differ among browsers.

- When copying tables from Quip, font color and table border styling isn’t supported when pasting in the Salesforce email composer. Other styling, such as bold fonts and background color, is preserved.
- We support copying from the native Excel app only. Copying from the online version of Office 365 Excel isn’t supported.

#### See Also

- [Considerations for Using Email to Salesforce](https://help.salesforce.com/s/articleView?id=sales.email_my_email_2_sfdc_considerations.htm&release=264.0.0&type=5 "Before you use Email to Salesforce, consider a few key points.")
- [File Size and Sharing Limits](https://help.salesforce.com/s/articleView?id=experience.collab_files_size_limits.htm&type=5&language=en_US)