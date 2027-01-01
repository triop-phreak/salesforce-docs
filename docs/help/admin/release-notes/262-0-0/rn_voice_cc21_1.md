---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fab844e7be67d8f78dfbccc90c5505f2ea274a92e94394cd6685e34b80c86321
title: Get the Latest Enhancements for Your Amazon Connect Contact Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_voice_cc21_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_voice_cc21_1.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0c3452fe34a40d00f5abccfabbacaf764eca94d79146c5eee8eb2daaa1a64e6
description: Update your contact center to version 21.1 for enhanced real-time transcription and streamlined voice routing. This version fixes AWS Transcribe transcript delivery during calls and enhances the invokeTelephonyIntegrationApi lambda function with an API endpoint for Dynamic Voice Routing in Agentforce Voice.
products:
  - Cross Cloud
release: "262"
---
# Get the Latest Enhancements for Your Amazon Connect Contact Center

Update your contact center to version 21.1 for enhanced real-time transcription and streamlined voice routing. This version fixes AWS Transcribe transcript delivery during calls and enhances the invokeTelephonyIntegrationApi lambda function with an API endpoint for Dynamic Voice Routing in Agentforce Voice.

**Where:** This change is available in Salesforce orgs with these [telephony models](https://help.salesforce.com/s/articleView?id=service.voice_telephony_models.htm&type=5&language=en_US).

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony from Amazon Connect

[View supported editions for Salesforce Voice.](https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&type=5&language=en_US)

**Why:** Contact center version 21.1 includes these key updates:

- Fixes real-time transcription with AWS Transcribe to ensure transcript messages deliver reliably during calls. This update resolves errors that previously prevented transcripts from appearing in real time.
- Enhanced the invokeTelephonyIntegrationApi lambda function with an API endpoint to support Dynamic Voice Routing for Agentforce Voice on Amazon Connect. With this change, you can call the reserveRoutableNumber Telephony Integration API directly from your Amazon Connect contact flows without manual integration steps. The API dynamically allocates a Direct Inward Dialing (DID) Public Switched Telephone Network (PSTN) number based on the provided country and caller number.
- Includes JWT authentication and AWS Secrets Manager integration to ensure phone numbers are allocated securely and consistently, even during high-demand periods.

#### See Also

- [_Salesforce Help_: Contact Center Version 21.X](https://help.salesforce.com/s/articleView?id=service.voice_cc21.htm&language=en_US)
- [_Salesforce Help_: Configure the Channel and Telephony Settings for SIP or Dynamic Routing](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_sip_channel_and_telephony_settings.htm&language=en_US)