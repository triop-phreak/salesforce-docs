---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb5fdf3c45afcfdd29f182a6f5d68afd3dd01c4cdae6d4a5a9a99f80bed9efbd
title: Conversation Data in Salesforce Core Storage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/conversation_transcript_core_storage.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.conversation_transcript_core_storage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce8120f67eed69a1e7c8c9f37ef4a28e02408ce4d8f341e791538361c39ddbac
description: Salesforce core storage is your main database, and it's built for speed. It gives you instant access to information, which is perfect for running your day-to-day reports.
products:
  - Service Cloud
release: "264"
---
# Conversation Data in Salesforce Core Storage

Salesforce core storage is your main database, and it's built for speed. It gives you instant access to information, which is perfect for running your day-to-day reports.

Your data from these channels goes directly to ‌core storage:

- Legacy Chat (retired February 14, 2026)
- Standard Messaging: WhatsApp, SMS, Facebook Messenger (retired February 14, 2026)

In Standard Messaging channels, a ConversationEntry record is created for each message sent by an end user, a service rep, a bot, or an automation. ConversationEntry records (except for the first message) aren’t created until the messaging session ends and the service rep closes the session tab. Each ConversationEntry record is associated with a MessagingSession record, which represents the message interaction between the end user and the business.

You can access and work with ConversationEntry records like any standard object. You can report on ‌messaging activity and track the conversation workflow. You can also download or delete transcripts, redact sensitive text, and customize your workflows with solutions built on the ConversationEntry object.

You can use Salesforce Object Query Language (SOQL) to ask specific questions, connect transcript data to related records (like the Contact's email), and summarize information.

You can use Data Loader or the Salesforce Bulk and REST APIs to download transcripts.