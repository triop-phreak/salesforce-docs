---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0c3d175efc68609ae8853408846c0261e35688f7d535317c292fede360787f9
title: Chat Visitor Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/live_agent_visitor_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.live_agent_visitor_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec7af6af7ebed328b7d55ae4ebd86b7870c5df4d4fcd95441b21a9f5adb814c7
description: Every time an agent chats with a customer, Salesforce automatically creates a visitor record that identifies the customer’s computer.
products:
  - Service Cloud
release: "264"
---
# Chat Visitor Records

Every time an agent chats with a customer, Salesforce automatically creates a visitor record that identifies the customer’s computer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important

Legacy Chat will be retired on February 14, 2026. To avoid service interruptions to your end users, switch to enhanced Chat (formerly Messaging for In-App and Web). Enhanced Chat offers many of the legacy Chat [features that you love](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&language=en_US) plus asynchronous conversations that can be picked back up at any time. Learn about migrating in [Help](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&type=5&language=en_US) and [Trailhead](https://trailhead.salesforce.com/content/learn/modules/migrating-from-legacy-chat-to-enhanced-chat).

Each new visitor is associated with a session key, which Salesforce creates automatically. A session key is a unique ID that is stored in the visitor record and on the visitor's PC as a cookie. If a customer participates in multiple chats, Salesforce uses the session key to link the customer to their visitor record, associating that record to all related chat transcripts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note If you have the correct permissions, you can create, view, edit, or delete visitor records, just like other record types in Salesforce. However, visitor records are meant to provide a paper trail that associates your customers with their chat transcripts, so we don't recommend tampering with these records in most cases.