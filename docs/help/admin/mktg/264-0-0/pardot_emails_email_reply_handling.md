---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62256304dc7c6a48cc581ba2c44e0771bbd3b03c0f989c3434146185a042b11f
title: Handling Email Replies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_emails_email_reply_handling.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_emails_email_reply_handling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a26e12a990d7b437258d750ff8a3e364872f3922073c61d5603da0940286bba5
description: When sending an email, you can designate a sender and a Reply To email address. Selecting a Reply To address affects where replies to emails are sent.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Handling Email Replies

When sending an email, you can designate a sender and a Reply To email address. Selecting a Reply To address affects where replies to emails are sent.

## No Reply-To Address Selected

Replies to emails sent without a designated Reply-To address, including out-of-office notifications, are sent to the address the email appeared to come from. The original sender can be a specific user in your account, a general email address, or the prospect’s assigned user. You select the sender on the Sending tab when creating emails and email templates.

For example, if an email’s sender is info@company.com, replies to that email are sent to info@company.com. If the sender is set to the prospect’s assigned user, and the assigned user’s email is jim@company.com, replies to the email are sent to jim@company.com.

## Reply-To Address Selected

Replies to emails sent with a Reply-To address, including out-of-office notifications, are sent to the designated Reply-To address. You select the custom Reply-To address on the Sending tab when creating emails and templates.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note It’s up to the prospect’s email server (for out-of-office notifications) or email client (for replies from the prospect’s inbox) to send replies to the Reply-To address.