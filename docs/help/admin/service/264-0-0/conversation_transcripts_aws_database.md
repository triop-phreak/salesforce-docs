---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b05107fdf2c46fd1c5c62ea1f3bdcb286eb591ef44062b461a9483338b80d3a
title: Conversation Data in Amazon Web Services Database
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/conversation_transcripts_aws_database.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.conversation_transcripts_aws_database.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e115163de3a1e6ca3b48769a64b28e288e630d8cb3475435c97f9e01f8aeeed4
description: Amazon Web Services Database (AWS Database) is a separate, high-capacity database designed for modern, high-volume communication channels. It prevents performance slowdowns in your main Salesforce environment. If you're a new customer, you are set up to use this system by default. You can also use Lightning web components to monitor service rep and customer messages in real time.
products:
  - Service Cloud
release: "264"
---
# Conversation Data in Amazon Web Services Database

Amazon Web Services Database (AWS Database) is a separate, high-capacity database designed for modern, high-volume communication channels. It prevents performance slowdowns in your main Salesforce environment. If you're a new customer, you are set up to use this system by default. You can also use Lightning web components to monitor service rep and customer messages in real time.

Your data from these channels is stored here:

- Salesforce Voice with Telephony Providers (formerly Service Cloud Voice)
- Enhanced Messaging: WhatsApp, Facebook Messenger, SMS, Apple Business Messaging, and LINE
- Enhanced Chat
- Enhanced Bots and Bring Your Own Bot (BYOB)
- Bring Your Own Channel (BYOC)
- Agentforce

In these channels, inbound and outbound messages are processed in one of two ways: a ConversationEntry record is created but the Message field is blank, or no ConversationEntry record is created at all.

To get a complete picture of conversations in these channels, you must use one of these methods:

- [Sync Your Conversation Data to Data 360](https://help.salesforce.com/s/articleView?id=service.sync_conversation_data_to_data_cloud.htm&type=5&language=en_US).
- [Access Conversation Data Using the Conversation Entries Connect REST API](https://help.salesforce.com/s/articleView?id=service.access_conv_data_using_conversation_entries.htm&type=5&language=en_US).
- [Download Conversation Data Using the Bulk Export Tool](https://help.salesforce.com/s/articleView?id=service.download_conversation_data_bulk_export_tool.htm&type=5&language=en_US).