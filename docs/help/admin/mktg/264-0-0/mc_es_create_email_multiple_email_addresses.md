---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 971ac2e59f51cf899a2e83635707ae61f6f1dc3882e4af49d9d74985e15694bb
title: Create an Email Message to Send from Multiple Email Addresses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_create_email_multiple_email_addresses.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_email_multiple_email_addresses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e66687dfb218bef8a600a6d4b6f115539356369d1d5b9f8b4af762ec60b73dc
description: Follow these steps in Email Studio to create the email to send from multiple email addresses. Use the sender profile and send classification you created within Marketing Cloud Engagement Setup for this process.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create an Email Message to Send from Multiple Email Addresses

Follow these steps in Email Studio to create the email to send from multiple email addresses. Use the sender profile and send classification you created within Marketing Cloud Engagement Setup for this process.

1. Click **Interactions** | **Messages** | **Email** | **User-initiated**.
2. Enter the name for your email send in the Name field.
3. Enter the external key for your email send.
4. Enter the description for your email send.
5. Select the email message to send in the Message field.
6. Enter %%Value%% in the Subject line. This string retrieves the value of the Value field from the list or data extension and uses it in the subject line of your email.
7. Select the send classification you created in the Send Classification dropdown.
8. Click **Edit Audience** and select the list or data extension that contains the subscriber information for this send.
9. Save the message, and then send it.