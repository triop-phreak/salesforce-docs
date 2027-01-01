---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e3da720e978345baa8b5bfc98f137874defbe588d7a3218df6c4d1b76f7d2fb
title: Clean Data Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_apps_email_best_practices_engagement.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_email_best_practices_engagement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19f1adcc7b6031af4d0f75c5158d0376eef6cfc0b9ce5977d61c417e95226812
description: The right tools and processes help you build a clean database, maintain good data, and request the necessary updates.
products:
  - Marketing
release: "264"
---
# Clean Data Recommendations

The right tools and processes help you build a clean database, maintain good data, and request the necessary updates.

## Configure Confirmed Opt-In

The gold standard for messaging consent is a type of explicit consent called confirmed opt-in or double opt-in. After someone submits your form, they receive a confirmation email that verifies the email address and asks the recipient to click a link indicating that they want to share their information with you.

Using a confirmed opt-in process prevents fraudulent signups and reduces the chances of invalid email addresses entering your database. It also gives recipients a chance to confirm their interest in your brand, which can lead to higher engagement, and lower negative engagement, in the future.

## Capture Data with Signup Forms

Create transparent, honest signup forms. Make sure that the signup checkbox is unchecked by default and that it only controls consent for marketing messages. Never combine a consent agreement with another action, such as a purchase or whitepaper request.

Instead, use a consent-specific checkbox. It helps to manage the person’s expectations: describe what’s typically included in your messages and how often you send them. You can even link to an example.

- Marketing Cloud Next: [Create and Manage a Form](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_form_create.htm&type=5&language=en_US)
- Marketing Cloud Account Engagement: [Capture Leads with Forms and Form Handlers](https://help.salesforce.com/s/articleView?id=mktg.pardot_forms.htm&type=5&language=en_US)
- Marketing Cloud Engagement: [Create a SmartCapture Form in CloudPages](https://help.salesforce.com/s/articleView?id=mktg.mc_cp_create_a_smart_capture_form_in_cloudpages.htm&type=5&language=en_US)

## Protect Signup Forms from Bots

Bots crawl webpages and submit invalid data to signup forms. Bot-provided email addresses are often invalid, and can quickly lead to negative deliverability and reputation results.

To prevent these invalid signups, add CAPTCHA, reCAPTCHA, or another verification tool on your forms.

- Marketing Cloud Next: [Protect Forms with reCAPTCHA](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_form_lp_recaptcha.htm&type=5&language=en_US)
- Marketing Cloud Account Engagement: [Bot Protection and Forms](https://help.salesforce.com/s/articleView?id=mktg.pardot_forms_bot_protection.htm&type=5&language=en_US)
- Marketing Cloud Engagement: [CloudPages Security Best Practices](https://help.salesforce.com/s/articleView?id=002743057&type=1&language=en_US)

## Ask Recipients to Allowlist You

In addition to authentication tools, you can always ask your recipients to add your sending email address to their contact list or address book. By allowlisting your email address in this way, they tell their mailbox provider to send your messages to their inbox.

Include this recommendatinos in the footer of every message, or include the request periodically in one of your email body components.

## Review Data Regularly

Monitor your engagement metrics at least monthly, or even weekly to quickly identify potential issues in your data or content. Look at your positive and negative outcomes for trends. For example, falling open rates and rising email bounces can suggest a stale data issue. Or, low clicks and high unsubscribes might mean that the content no longer feels relevant.

See [Monitoring, Reporting, and Optimization](https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_email_reporting.htm&release=264.0.0&type=5 "Salesforce Marketing apps provide tools and features that help you monitor your deliverability and performance. Beyond best practices for tracking and optimizing your marketing efforts, you can learn more about specific features that are available in each marketing product.").

## Remove Hard Bounces Quickly

When a receiving email server rejects a message because the address is invalid for any reason, we call it a hard email bounce. Keeping email addresses in your data that hard bounce can negatively affect your reputation, and fast.

See [Hard Bounce Management](https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_email_best_practices_remove_bounces.htm&release=264.0.0&type=5 "Salesforce marketing apps automatically suppress hard bounces to prevent sends to invalid addresses. Although suppression protects your sender reputation while retaining the record data for reporting and analytics, it's not intended to replace long-term data hygiene. Plan to remove hard-bounced email addresses from your data regularly.").

## Ask for Preference Updates

It’s common for someone to sign up for an email list because they’re planning an event or trip, or they’re looking for the perfect item. But after they finish that task, they may not want to hear from you as often or about the same things.

Create a preferences form, share it periodically, and remind recipients that they can update it at any time. When you know more about what someone needs over time, you can send them more relevant content, and increase your chances of high engagement.

See [Preference Management and Segmentation](https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_email_best_practices_preference_management.htm&release=264.0.0&type=5 "When you capture subscriber choices, you can create better targeted segments and deliver more relevant content. Proper preference management can also help you honor opt-ins and maintain regulatory compliance.").