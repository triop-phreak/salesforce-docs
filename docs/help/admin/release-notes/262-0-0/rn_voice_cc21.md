---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02c962aa5a20868bbaa7f93f0f068bceef27f51b72dd6774eec953f95799f7ac
title: Get the Latest Enhancements for Your Amazon Connect Contact Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_voice_cc21.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_voice_cc21.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2998d2aeaf89541888ce688d1112e5656f178ccfdd224aebe6833f997b0af3f2
description: Update your contact center to version 21 to unlock the latest Voice features. This version introduces robust retry logic to handle rate limiting seamlessly, advanced controls for scheduled callbacks, and dynamic security token generation for Session Initiation Protocol (SIP) transfers. To test the updates before they go live in production, deploy them to your sandbox first.
products:
  - Cross Cloud
release: "262"
---
# Get the Latest Enhancements for Your Amazon Connect Contact Center

Update your contact center to version 21 to unlock the latest Voice features. This version introduces robust retry logic to handle rate limiting seamlessly, advanced controls for scheduled callbacks, and dynamic security token generation for Session Initiation Protocol (SIP) transfers. To test the updates before they go live in production, deploy them to your sandbox first.

**Where:** This change is available in Salesforce orgs with these [telephony models](https://help.salesforce.com/s/articleView?id=service.voice_telephony_models.htm&type=5&language=en_US).

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony from Amazon Connect

[View supported editions for Salesforce Voice.](https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&type=5&language=en_US)

**Why:** Contact center version 21 includes several key capabilities:

- Introduces retry logic with exponential backoff for the Contact Lens processor, KVS Transcriber, and post-call analysis to reliably handle rate-limiting responses from the Conversation Service.
- Updates the Callback Telephony API to support a scheduled routing date and time parameter, enabling better control over callback execution flows. See [Using the Telephony Integration API](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_overview.htm), and [Request a Callback](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_callback.htm).
- Includes logic to ensure call recordings are only uploaded when there’s an actual rep interaction, preventing IVR-only recordings from incorrectly appearing on voice call records.
- Provides lambda enhancement to dynamically generate and pass JWT tokens into the User-to-User Information (UUI) section during SIP transfers.
- Enables Transit Gateway and pipe creation operations for Salesforce Voice with Amazon Connect setups through updated Service Control Policies (SCPs).
- Resolves a timing conflict during CloudFormation bucket configuration to prevent stack creation failures in Salesforce Voice with Partner Telephony from Amazon Connect setups.
- Introduces a contact ID ownership check in voicemail audio processing to prevent data corruption and ensure complete recordings under high-load conditions.
- Addresses multiple security vulnerabilities and upgrades infrastructure dependencies to ensure compliance.
- Introduces a new Lambda function to retrieve recording URLs from cache or entity for Voicemail Drop and Voicemail Greeting features.

#### See Also

- [_Salesforce Help_: Contact Center Version 21.X](https://help.salesforce.com/s/articleView?id=service.voice_cc21.htm&language=en_US)
- [_Salesforce Help_: Use Voicemail Drop for Outbound Calls](https://help.salesforce.com/s/articleView?id=service.voice_voicemail_drop.htm&language=en_US)
- [_Salesforce Help_: Salesforce Help: Record Personalized Voicemail Greetings for Inbound Calls](https://help.salesforce.com/s/articleView?id=service.voice_personal_grtng.htm&language=en_US)