---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a65a4fbf6a0100be16f9ed2899205445ffe8b5516ddef2b04d7f2280deaa31f
title: Capture Client and Network Metadata in Messaging Sessions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_messaging_enhanced_chat_capture_client_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_enhanced_chat_capture_client_metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce5ed447ccadde703a4838aaf365779f2a9a296b7e97a30de19bf78aef7145bc
description: Capture an end-user’s IP address, browser, platform, and language details from your website or app directly to Salesforce in a messaging session without requiring custom setup.
products:
  - Cross Cloud
release: "264"
---
# Capture Client and Network Metadata in Messaging Sessions

Capture an end-user’s IP address, browser, platform, and language details from your website or app directly to Salesforce in a messaging session without requiring custom setup.

**Where:** This change applies to enhanced messaging channels and Messaging for In-App and Web. View required editions.

**Why:** Now, you can enable Salesforce to automatically capture this metadata without building a custom solution. Captured metadata will be saved in the MessagingSessionClient object. You can use it in reports, flows, Apex and Lightning components.

**How:** From Messaging Settings, edit your messaging channel. Enable Capture end-user data and save your changes. Then, in the Embedded Service Deployment Settings, click Publish to apply your changes. After you enable the setting, data is captured for verified and unverified messaging sessions across Web, Mobile, and Custom Deployment types.