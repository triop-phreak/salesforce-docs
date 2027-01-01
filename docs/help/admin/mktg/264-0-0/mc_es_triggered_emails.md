---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84f8b8fae2d7954eb588805f2ba2a38ff8beae87b634dd8146e4aaac99504f2f
title: Triggered Emails in Email Studio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_triggered_emails.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_triggered_emails.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af0d5106d2595411816d65cea46af9643996a684e5a01eef5a0fdc2e9ca9660a
description: Use triggered emails in Email Studio to respond to email replies and to send email list opt-in confirmation messages. To use triggered emails for other needs, you must implement the Email Studio app and SOAP API. This guide covers the tools in the application interface.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Triggered Emails in Email Studio

Use triggered emails in Email Studio to respond to email replies and to send email list opt-in confirmation messages. To use triggered emails for other needs, you must implement the Email Studio app and SOAP API. This guide covers the tools in the application interface.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note This documentation only applies to triggered sends managed in Email Studio. For information about using the SOAP API to trigger emails, see _Salesforce Developers_: [Working with Triggered Emails in Email Studio](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/triggered_email_scenario_guide_for_developers.html). For information about using the REST API to trigger emails, see _Salesforce Developers_: [Transactional Messaging API](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/transactional-messaging-api.html).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note You can create up to 500 total email triggered send definitions plus email transactional send definitions in a 7-day period for one business unit. This limit applies to send definitions created Marketing Cloud Engagement and its API. It doesn’t apply to the Journey Builder email activity triggered send definition.

## Overview

A triggered email is a message that's sent to an individual subscriber in response to a subscriber action. For example, sending a confirmation message after a customer makes a purchase is a triggered email.

A triggered email has two components: content and interaction. The triggered email interaction controls when the triggered email is sent. Pause the interaction to cause triggered messages to queue while you change the email content. Publish the interaction to begin sending emails again. When you define a triggered email interaction, you provide information about the message and its behavior that the interaction uses each time it’s triggered.

The definition of what triggers the interaction to send the email content is maintained outside of the application using API calls. The API uses the information created in the interface when an email is triggered. If events on your website trigger the email, those events must be defined using API calls outside of the application.

Use triggered emails to provide automated, personalized responses to your customers' activities on your website. Emails are trackable, targeted, and sent in real time.

- Define and send a message triggered by an event within the system or by an event outside of the system.
- Track opens, clicks, and emails.
- Capture subscribers to give the option to opt in to mailing lists.
- Target the content of emails using personalization, dynamic content, and AMPscript.
- Achieve high deliverability and scalability.
- Change content over time.
- Use auto-forward and auto-reply with messages processed by Reply Mail Management.

## Send Classifications

When you define a triggered email interaction, you select a send classification. A send classification lets you define parameters for an email job in a central location and reuse those parameters for multiple email send definitions. For example, an administrator creates a send classification to use each time a catalog is sent because the parameters are the same each time.

## Destination Management

You can select a subscriber list for the triggered send when you create the triggered email interaction. When a subscriber who isn’t already on the selected list triggers the interaction, you can add the subscriber to the list. When a subscriber who is already on the selected list triggers the interaction, you can update subscriber information.

If you use data extensions, you can select a data extension for the triggered send instead of a subscriber list. The data extension behaves the same way as the list, except that the required subscriber fields are based on the data extension instead of subscriber attributes.

## Send Options

When you create a triggered email interaction, choose whether to track links in the email or suppress triggered send activity from reports. Use these options to prevent test triggered sends from affecting tracking.

You can choose to send the message as multipart MIME. Multipart MIME format delivers an HTML email message to subscribers whose email clients support HTML and a text email message to all other email clients. Use multipart MIME format for international sending because it allows character sets other than US-ASCII.

## List Detective

When a subscriber triggers an email, List Detective scans the email address. List Detective protects deliverability by identifying bad or flagged email addresses. If an email address is identified as bad, the system doesn’t send the email message, so the send doesn’t appear in your tracking. If you collect the triggering email addresses in a data extension, List Detective prevents bad email addresses from being collected.

## Priority

Choose the priority of triggered sends. Set this option for a triggered send definition and all emails sent using that triggered send definition receive the assigned priority.

Triggered Sends Priority  
| Priority | Meaning |
| --- | --- |
| High | Queued immediately |
| Medium | Queued up to 3 minutes by default. It then takes up to 1 minute to send the email. |
| Low | Queued every 5 minutes. It then takes up to 5 minutes to send the email. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note To enable this function in your account, contact your account executive.

## Retention Policy Support for Triggered Sends

When using data extensions as triggered send sources, build them using a Triggered Send Source data extension template. When a triggering API call is made, a row is added to the data extension for each recipient contained in the call. The triggering API call must include all required fields of the data extension that don't have a default value. Depending on configuration, the triggering API call must include all attributes that update the subscriber data.

The data extension used as a triggered send source supports automatic data retention policies. When defining a triggered send with a data extension source, specify how long to retain the data. Select a retention period ranging from 1 day to forever. The default is 6 months. The system deletes the data at the end of the retention period. The data retention policy doesn’t remove subscriber data. Only the data extension data is removed.

Each customer can delete data from the data extension and reimport data using AMPscript.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note To enable this function for your account, contact your account executive.

## Obscuring Data for Triggered Sends

This feature obscures any information permanently stored in your account (other than subscriber key) that personally identifies a subscriber, including email address and subscriber name. The system one-way hashes the information that comes into our system, and Marketing Cloud Engagement has the only hash key. The system encrypts and decrypts data. For future data reconciliation purposes, keep a copy of all subscriber records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note To enable this function for your account, contact your account executive.

- **[Create a Triggered Email Message Interaction](https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_triggered_email_interaction.htm&release=264.0.0&type=5)**  
    Create a triggered email interaction in Email Studio to respond to a subscriber action with an email message. Create your email content before creating the interaction. After completing this procedure, start the interaction.
- **[Start a Message Interaction](https://help.salesforce.com/s/articleView?id=mktg.mc_es_start_a_message_interaction.htm&release=264.0.0&type=5)**  
    Start an Email Studio interaction to send messages when customers trigger it.

#### See Also

- [Reply Mail Management for Marketing Cloud Email](https://help.salesforce.com/s/articleView?id=mktg.mc_es_reply_mail_management.htm&language=en_US)