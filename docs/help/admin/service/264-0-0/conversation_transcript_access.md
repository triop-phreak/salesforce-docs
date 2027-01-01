---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 670dffba32260d0e70a0a6b1455ceba17b2909bce8e431be7ec80296840da8ba
title: Store and Access Your Conversation Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/conversation_transcript_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.conversation_transcript_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4ce3cd700d4258c3c1a477a58133b0267a753b47135b171b1f0250ca78ee244
description: Find all the information you need on conversation data.
products:
  - Service Cloud
release: "264"
---
# Store and Access Your Conversation Data

Find all the information you need on conversation data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions for Voice</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions for Messaging</a>.</td></tr></tbody></table>

We help you pick the right tool for your requirements. For example, you might want to build a daily performance report, add a transcript to your app, save data to follow company rules, or analyze conversations for insights. The channels you use, such as Enhanced Chat or Email-to-Case, determine where we store your data.

Here, we explain our two storage systems, show which conversations go where, and compare the different tools you can use to get your data. We also explain how to download, delete, redact, report on, and work with conversation transcripts from messaging sessions and voice calls.

- **[Where Your Conversation Data Resides](https://help.salesforce.com/s/articleView?id=service.conv_transcript_where_conv_data_resides.htm&release=264.0.0&type=5)**  
    Your conversation data resides in Salesforce Core Storage or in Amazon Web Service Database (AWS), depending on the channels you're using.
- **[Access Conversations in AWS](https://help.salesforce.com/s/articleView?id=service.conv_transcript_access_conv_aws.htm&release=264.0.0&type=5)**  
    To get a complete picture of conversation data from the Amazon Web Services Database (AWS), sync your conversation data to Data 360, use the Connect REST API, or download conversation data using the bulk export tool.
- **[Analyze Conversation Transcript Data in Data 360](https://help.salesforce.com/s/articleView?id=service.conversation_transcript_analyze.htm&release=264.0.0&type=5)**  
    To review and analyze conversation data, use Data 360 to access transcripts from enhanced Messaging channels, voice calls, and Unified Messaging. Analyze transcripts with reports and dashboards in Data 360, zoom in to your data with Data Cloud API, and search for specific information by using Salesforce Object Query Language (SOQL) queries.
- **[Report on Conversation Events in Data 360](https://help.salesforce.com/s/articleView?id=service.conversation_report_events_data_360.htm&release=264.0.0&type=5)**  
    Build Salesforce reports and dashboards from your conversation data using Data 360.
- **[Export Conversation Transcripts](https://help.salesforce.com/s/articleView?id=service.Conversation_transcript_export_1.htm&release=264.0.0&type=5)**  
    Salesforce users can export conversation transcripts for Voice, Enhanced Chat, enhanced Facebook Messenger, and enhanced WhatsApp in any production org. Conversation export isn’t supported in sandboxes, and conversation transcripts don’t count towards your Salesforce org’s storage limits and usage calculations.
- **[Block Sensitive Data in Messaging Sessions and Voice Call Transcripts](https://help.salesforce.com/s/articleView?id=service.messaging_block_sensitive_data.htm&release=264.0.0&type=5)**  
    Create sensitive data rules to block specific patterns, such as credit card numbers or profanity, in Enhanced Messaging sessions, Enhanced Chat, Conversational Email, and voice call transcripts. Remove the text or replace it with your preferred characters. This method, also known as data masking, helps protect your customers’ data.

#### See Also

- [Trailhead: Service and Data 360: Quick Look](https://trailhead.salesforce.com/content/learn/modules/service-and-data-cloud-quick-look)
- [Connect REST API: Conversation Entries](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_conversation_entries.htm)
- [Connect REST API Limits](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_rate_limits.htm)
- [Report on Messaging Activity](https://help.salesforce.com/s/articleView?id=service.messaging_reporting.htm&type=5&language=en_US)