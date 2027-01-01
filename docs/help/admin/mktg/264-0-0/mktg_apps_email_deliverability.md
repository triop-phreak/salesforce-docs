---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0bd9910658998bcb472c54eb4571fe1d754ab8ac73395e309f98d7a2817b9852
title: Email Deliverability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_apps_email_deliverability.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_email_deliverability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0e0b13e0a7046d4038f628641c8d22f617f48c761cc65dc3dcfd1dd4b4d52a7
description: A lot happens between clicking Send and an email arriving in someone’s inbox. The exact sending infrastructure and tooling varies by product, but the overall process is similar for most email sends. Understanding these actions can help you plan ahead or troubleshoot potential issues later.
products:
  - Marketing
release: "264"
---
# Email Deliverability

A lot happens between clicking Send and an email arriving in someone’s inbox. The exact sending infrastructure and tooling varies by product, but the overall process is similar for most email sends. Understanding these actions can help you plan ahead or troubleshoot potential issues later.

## What Happens After You Click Send

In the preparation phase, we analyze your email to understand the type of content that it contains and identify recipients. Then, we start building the structure of the email: the subject line, preheader, body, and footer.

If you include any personalization, such as merge fields or dynamic content, we locate the required data and recipient details that are needed to create the right content. When everything is identified and prepared, the email comes together as an HTML package that typically also includes a text version.

Next, Salesforce bundles the messages into batches, and starts distributing the messages to the mail servers that deliver them. Each receiving server checks for authentication and reputation, and scans the message content before it decides whether to accept the email or send it to a spam folder.

Finally, depending on your tracking settings and recipients' privacy preferences, Salesforce monitors how recipients interact with your emails and logs that data for your reports.

- **[Deliverability Fundamentals](https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_email_delivery_basics.htm&release=264.0.0&type=5)**  
    Effective email marketing starts with good deliverability, which means that the messages you send are reliably arriving in recipients' email inboxes. Mailbox providers (MBPs) and spam filters evaluate the emails that you send. Part of an email sender's job is to keep data updated and create relevant content that supports a positive reputation.
- **[Data Quality](https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_email_best_practices_data_hygiene.htm&release=264.0.0&type=5)**  
    Like other areas of marketing strategy, your messaging efforts are only as good as your data. Target your audiences effectively by ensuring your underlying lists, groups, and segments are built on recent, relevant, and permission-based data.
- **[Content Quality](https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_email_best_practices_content.htm&release=264.0.0&type=5)**  
    Learn how email content quality and legal compliance impact your email deliverability. Some of the most basic elements of an email can indicate to a spam filter or its recipients whether your message is trustworthy. Spam filters can flag messages that just "look spammy," such as containing a lot of capital letters or exclamation points.
- **[Monitoring, Reporting, and Optimization](https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_email_reporting.htm&release=264.0.0&type=5)**  
    Salesforce Marketing apps provide tools and features that help you monitor your deliverability and performance. Beyond best practices for tracking and optimizing your marketing efforts, you can learn more about specific features that are available in each marketing product.
- **[Marketing Email: Frequently Asked Questions](https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_email_faq.htm&release=264.0.0&type=5)**  
    Answers to your questions about messaging with Marketing Cloud Next, Marketing Cloud Engagement, and Marketing Cloud Account Engagement.