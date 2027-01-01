---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ed865014a9828b9aca23f6dfa51018c129bc12fac3099233faccc1b044932f0
title: Email Studio Welcome Emails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_welcome_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_welcome_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7350956f8842bdf6cb4780a4168242e1428c9370db9532b4a457a1ba4ff026d3
description: Welcome emails are the most opened emails among subscribers and often the first impression of your company's email marketing. Send an Email Studio welcome email when a subscriber is added or joins a list. The Welcome Email feature doesn’t support imports, manually created subscribers, Smart Capture, or API.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Email Studio Welcome Emails

Welcome emails are the most opened emails among subscribers and often the first impression of your company's email marketing. Send an Email Studio welcome email when a subscriber is added or joins a list. The Welcome Email feature doesn’t support imports, manually created subscribers, Smart Capture, or API.

For example, automatically send a welcome email when a subscriber joins a list. You can either create the email and assign it to the list or assign the welcome email later by using Manage Welcome Email. Welcome email sends use the Default Transactional send classification.

You can also attach a general welcome email to your All Subscribers list. Then, if someone subscribes to a list that doesn’t have an assigned welcome email, the All Subscribers email is sent instead. Make sure that the All Subscribers welcome email can be sent to any subscriber on any list.

The welcome email is sent via a triggered send, which is created, activated, and published when the list is created. The triggered send is in the Welcome Email Triggers folder under Triggered Sends.

We recommend including this information in the email:

- Topic of the list
- How often you intend to email the subscriber
- Reminder that they opted in