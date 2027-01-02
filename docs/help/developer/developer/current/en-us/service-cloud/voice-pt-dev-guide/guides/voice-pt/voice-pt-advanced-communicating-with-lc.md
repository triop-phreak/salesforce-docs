---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a74680aa842ff44219e8a618fe9cbc8c3c338fd0de2784e58876de300782783
title: Communicating with Lightning Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-advanced-communicating-with-lc.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-communicating-with-lc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d4392e4b1e14c919d099c1191dc624a302da574f9edd707da741c8807546d21
products:
  - Service Cloud Voice
---

# Communicating with Lightning Components

If you set up Salesforce Voice with Partner Telephony, enable communication between the Lightning components and your telephony system. You can do this by creating a Lightning Message Service (LMS) bridge and/or configuring the Salesforce Voice Toolkit APIs.

With the Lightning Message Service (LMS) bridge, you can:

- Send messages to the connector and receive messages from the connector at any time.
- Send custom messages between the telephony system and components on the page.

With the Salesforce Voice Toolkit API, you can:

- Receive telephony events, including start, end, and mute call events.
- Take advantage of a predefined set of Voice-related messages, such as CALL_STARTED, CALL_CONNECTED, and PAUSE_RECORDING.

We recommend using the LMS Bridge for communication between the Omni-Channel softphone and your components because it’s more secure and flexible. However, you can use the Salesforce Voice Toolkit API instead because of its simplicity.

- **[Use the Lightning Message Service Bridge](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-use-lightning-bridge.md)**


    Use the Lightning Message Service Bridge component to enable communication between the telephony system and other Lightning components.

- **[Use the Salesforce Voice Toolkit API](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-use-toolkit-api.md)**


    Configure the Salesforce Voice Toolkit APIs to listen to telephony events and perform telephony actions.
