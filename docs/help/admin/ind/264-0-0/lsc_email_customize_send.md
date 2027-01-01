---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98616a41e6bda5a9c44c07d95f61d9d2c619e2bb3b7a5e125f5ff150819dc842
title: Customize and Send Emails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_email_customize_send.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_email_customize_send.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27bee8151b4557b9e2e67c90065d87b31a5c651080ede99d519aa3d19e034648
description: Send emails to healthcare professionals (HCPs) and healthcare organizations (HCOs) from any point in your workflow. Easily select an email template from a preapproved list, add relevant attachments, and use fragments to personalize the email content for your audience. Track key performance metrics such as opens and clicks so you can monitor and optimize email campaigns.
products:
  - Life Sciences
release: "264"
---
# Customize and Send Emails

Send emails to healthcare professionals (HCPs) and healthcare organizations (HCOs) from any point in your workflow. Easily select an email template from a preapproved list, add relevant attachments, and use fragments to personalize the email content for your audience. Track key performance metrics such as opens and clicks so you can monitor and optimize email campaigns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Depending on where you start an email from, the Send Email window is filtered automatically based on your context. For example, start an email directly from the content library to share a specific presentation for HCPs to review at their convenience.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important To send email from Salesforce, Life Sciences Emails requires domain-level and user-level email verification. Email delivery fails if either the user's email address or the email-sending domain is unverified. See [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&language=en_US).

## Send Emails

In the Life Sciences Cloud mobile app, you can send emails from:

- The home page
- Visit and account records
- The content library
- The presentation player
- The Next Best Action component
- The Next Best Customer component
- The Accounts lists and filters page
- Remote engagements

On desktop, you can send emails from accounts and visits, and from the Accounts lists and filters page.

## Customize Emails

The Email button opens the Send Email window. The options in the Send Email window depend on your Salesforce admin’s configuration. You can:

- View and filter templates: See a list of available templates, and filter them by brand, category, and language. Depending on where you are in the app, the list of templates is filtered to your context automatically.
- Select a template: Search through the list of available templates, or filter by product, topic, or language. Before you select a template, you can preview it to make sure it’s the one you need.
- Add attachments: Preview PDFs and JPG attachments, and select up to 12 attachments associated with the template to include in your email. Attachments with the `required` prefix are added to the email by default, you can't remove them.
- Send presentations as links: If you share presentations as links in email content from the content library or the presentation player, you can see the presentation names and links, reorder them, and delete them in the Send Email window.
- Customize email content: Select the email subject. Add fragments to customize the text from the email template. The fragments available to you depend on your Salesforce admin's configuration.
- Preview the email: See how the email looks to recipients. To make changes, you can return to the previous pages.
- Add email recipients: Select whom to send the email to, including individual HCPs and HCOs. Add your colleagues as CC recipients. Depending on your Salesforce admin's configuration, you can enter other email addresses manually.
- Verify consent: Verify and capture consent from recipients before sending emails.
- Schedule or send the email: Send the email automatically, or schedule it to send later.

After you send the email, Salesforce validates that recipients have consented to receive emails about this topic. Emails to recipients who opt out are canceled automatically. To see sent emails and their details, go to the App Launcher, and then find and select **Life Sciences Emails**.

When you send or schedule an email, Salesforce adds it to the email queue and sets the **Urgency Type** to Scheduled on the Life Science Email record. If you send the email immediately, it sends when the next Send Email job runs. If you schedule the email for a specific date and time, it sends when the next Send Email job runs after the scheduled time. Only Life Science Email records for remote engagement invitation emails use the Immediate urgency type, because those emails bypass the email queue.

## Track Email History

To track communications and get insights about the emails you sent, open the account record and go to the Activity Timeline. In the Activity Timeline, you can see the status and the email attachments. By accessing previous communications, you can easily follow up or resend important information without needing to create the message again from scratch.

#### See Also

- [Emails and Templates](https://help.salesforce.com/s/articleView?id=ind.lsc_email.htm&release=264.0.0&type=5 "Configure email templates and fragments that streamline email communication between sales reps and healthcare professionals (HCPs). Manage and capture consent to help make sure that your organization meets relevant compliance requirements, and monitor email analytics to optimize campaign performance. Sales reps can send emails to HCPs by using preapproved templates throughout Life Sciences Cloud for Customer Engagement and the Life Sciences Cloud mobile app.")