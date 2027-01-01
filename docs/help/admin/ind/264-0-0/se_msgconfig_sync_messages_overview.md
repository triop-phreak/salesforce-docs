---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b0d65a36513376d999c569a8ff8d25a5139cb2b89f576938f5d4ee2b6d942ec
title: Sync Messages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_msgconfig_sync_messages_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_msgconfig_sync_messages_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e769fee33b04cc7be8362a23e9e3836507945ce71fbd211a786865d593aadc88
description: Configure sync messages shown on the sync progress page of the Consumer Goods Cloud offline mobile app.
products:
  - Consumer Goods
release: "264"
---
# Sync Messages

Configure sync messages shown on the sync progress page of the Consumer Goods Cloud offline mobile app.

During the initial sync, application start, and First Sync of the Day (FSOD), the Consumer Goods Cloud (CG Cloud) offline mobile app shows a sync progress page. To keep users engaged during the sync progress, configure sync messages in the sync progress page. You can also translate labels and feedback messages shown in CG Cloud offline mobile app in supported languages.

You can create sync messages in multiple ways. However, here’s the order that the CG Cloud mobile app uses to pick up and show sync messages.

- By default, the CG Cloud mobile application shows sync messages in English.
- Sync messages that are customized by using Visual Studio (VS) Code Based Modeler for Consumer Goods Cloud override the default ones.
- Sync messages that are customized by using the Sync Management app override the sync messages customized by using VS Code Based Modeler.

- **[Categories of Sync Messages](https://help.salesforce.com/s/articleView?id=ind.se_msgconfig_sync_messages_categories.htm&release=264.0.0&type=5)**  
    This table describes the categories of sync messages that CG Cloud supports.
- **[Create a Sync Message](https://help.salesforce.com/s/articleView?id=ind.se_msgconfig_create_sync_msg_config.htm&release=264.0.0&type=5)**  
    To keep users engaged during the sync progress, configure sync messages.