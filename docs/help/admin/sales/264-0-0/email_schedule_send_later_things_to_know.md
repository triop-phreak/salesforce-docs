---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e11ccb0e92c947ff8a7c076bb8212fe15b0908ecc14484cc0ab0edb2673c94c
title: Things to Know About Using Send Later
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/email_schedule_send_later_things_to_know.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.email_schedule_send_later_things_to_know.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6f9e118d46dc17afeaed5fbb4c8113f940e59dd36a5df485d523756f7b20bb9
description: Review these considerations about scheduling emails and list emails to be sent later in Lightning Experience.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Things to Know About Using Send Later

Review these considerations about scheduling emails and list emails to be sent later in Lightning Experience.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud and included in <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance,</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- You can’t schedule an email reply.
- You can’t schedule an email being sent from an organization-wide email address.
- You can schedule an email for up to two months later.
- Email recipient addresses are saved when an email (or list email) is scheduled. Even if a recipient is deleted from Salesforce, the email is still sent. You can delete scheduled emails from the Scheduled Emails list. Delete scheduled list emails from the List Emails home page.
- If an email is scheduled from a cadence, and the contact is either removed from the cadence or moved to another cadence, the scheduled email isn’t sent. The cadence step returns to an active state. The draft email is deleted and no longer appears on the Scheduled Emails component.
- When scheduling an email to send later, use a Classic text email template, a Lightning email template, or an Email Template Builder email template.
- Merge fields are resolved right before an email is sent, not when an email is scheduled. Field values can change after an email is scheduled.
- Emails scheduled in Lightning Experience can be edited before they’re sent.
    - The send date and time can be edited regardless of where the email was scheduled.
        - For emails sent to individuals, use the Scheduled Emails list.
        - For list emails, use the List Emails object home.
    - If the email was scheduled from Lightning Experience, you can edit the email content in Lightning Experience.
    - If the email was scheduled in Outlook or Gmail, edit the email content by opening the draft email in those products.
- The actual send time can vary within a few minutes of the scheduled time.
- Send Later creates an email draft as soon as an email is scheduled to be sent later.
    - If you’re sending email with Einstein Activity Capture, the draft is deleted after the email is sent. The sent email is in your email application’s Sent Items folder and streams back on related records in Salesforce.
    - If you’re sending email with Inbox (email capture off) the email’s status is updated from draft to sent.
- Updating a send later email via Apex deletes the task associated to that email.
- When introducing custom logic, such as triggers, that prevents the deletion or update of email message records, ensure that the Send Later function can still delete or update emails.

#### See Also

- [Salesforce Sales Engagement Documentation](https://help.salesforce.com/s/articleView?id=sales.high_velocity_sales.htm&release=264.0.0&type=5 "Accelerate your inside sales process with a high-productivity workspace. With cadences, managers can create custom sales processes that guide sales reps through handling different types of prospects. The outreach steps from those cadences appear for sales reps in the Work Queue and To Do List. Other features, such as Salesforce Voice, Sales Dialer, Lead Scoring, Automated Actions, and included reports, boost productivity. Your sales teams have everything they need to handle prospects faster.")
- [Set Up Send Later for Your Sales Reps](https://help.salesforce.com/s/articleView?id=sales.email_schedule_send_later.htm&release=264.0.0&type=5 "As sales reps send emails to leads and contacts, they can schedule the emails so that they arrive at the most optimal time. Set up Scheduled Emails in Lightning Experience so that reps can update the content of a scheduled email and change its scheduled date and time.")
- [Organization-Wide Email Addresses](https://help.salesforce.com/s/articleView?id=sales.orgwide_email.htm&release=264.0.0&type=5 "To enable users to send emails on behalf of a team or department, instead of using their individual email addresses, set up an organization-wide email address. Specify which user profiles or permission sets can use each address, and select one organization-wide address as your no-reply email address. With the required permissions, both users and system-generated emails can use an organization-wide address to send email from Salesforce.")
- [Types of Classic Email Templates](https://help.salesforce.com/s/articleView?id=sales.email_templates_classic_types.htm&release=264.0.0&type=5 "In Salesforce Classic, you can create four different types of email templates: text, HTML with Classic Letterhead, custom, and Visualforce. All of these email templates can include text, merge fields, and attached files.")