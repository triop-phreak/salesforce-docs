---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eedb25de93b07125f3fe1a14be00d5d23d77a8da04f9b1d6322f3cdb7a0d4248
title: Access Conversations in AWS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/conv_transcript_access_conv_aws.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.conv_transcript_access_conv_aws.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d6cefaa48ff64825fce32875b8d822fddd27a291a9b53975b5947e2ee8983fd
description: To get a complete picture of conversation data from the Amazon Web Services Database (AWS), sync your conversation data to Data 360, use the Connect REST API, or download conversation data using the bulk export tool.
products:
  - Service Cloud
release: "264"
---
# Access Conversations in AWS

To get a complete picture of conversation data from the Amazon Web Services Database (AWS), sync your conversation data to Data 360, use the Connect REST API, or download conversation data using the bulk export tool.

You can use the specified methods to get a complete picture of conversation data for these channels.

- Salesforce Voice with Telephony Providers (formerly Service Cloud Voice)
- Enhanced Messaging: WhatsApp, Facebook Messenger, SMS, Apple Business Messaging, and LINE
- Enhanced Chat
- Enhanced Bots and Bring Your Own Bot (BYOB)
- Bring Your Own Channel (BYOC)

- **[Sync Conversation Data to Data 360](https://help.salesforce.com/s/articleView?id=service.sync_conversation_data_to_data_cloud.htm&release=264.0.0&type=5)**  
    Data 360 is a Salesforce platform that unifies customer data from all your different systems to create a single, comprehensive view of your customer. Syncing your conversation data here transforms your data into an analyzable asset.
- **[Get Conversation Data Using Connect REST API](https://help.salesforce.com/s/articleView?id=service.access_conv_data_using_conversation_entries.htm&release=264.0.0&type=5)**  
    This method is for programmatically fetching one specific transcript at a time and is primarily used by developers. You can use the Conversation Entries Connect REST API to access individual conversations and their associated conversation entries. It is ideal for building a custom component that displays a chat history on a case page or for showing a customer their past conversations in an external portal. It isn’t for bulk data extraction.
- **[Download Conversation Data Using Bulk Export Tool](https://help.salesforce.com/s/articleView?id=service.download_conversation_data_bulk_export_tool.htm&release=264.0.0&type=5)**  
    This is a utility designed for you to download a complete, historical archive of all your conversation data.