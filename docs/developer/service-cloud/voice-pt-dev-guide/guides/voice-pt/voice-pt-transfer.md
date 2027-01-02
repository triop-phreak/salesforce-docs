---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2864ecf67eadac958c5d6a51b936f2e8175d0ff29a80981e618e99adbd90f97f
title: Transfer Calls
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-transfer.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-transfer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e7a6d47e09f4292d07a443b1986344769195a48728c68ebc5435ed9090845a0
products:
  - Service Cloud Voice
---



# Transfer Calls

This section provides guidelines related to transferring calls.

**important:** This guide is for telephony providers who are creating a solution that integrates Salesforce Voice with their telephony system. If that’s not you, see the [Salesforce Voice with Telephony Providers Implementation Guide](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_intro.htm) or [Salesforce Help](https://help.salesforce.com/articleView?id=service.voice_about.htm&type=5). To update your solution to include Messaging capabilities from Bring Your Own Channel for CCaaS along with Voice, see the [Bring Your Own Channel for CCaaS Developer Guide](https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/add-messaging-to-voice.html).

- **[Configure Estimated Wait Times for Queues](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-estimated-wait-times.md)**


    Reps can see estimated wait times for a given queue or skill before transferring a call.

- **[Agent Availability](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-agent-availability.md)**


    Salesforce Voice with Partner Telephony supports showing agent availability in the Omni-Channel transfer UI.

- **[Customize the Destination List for Call Transfers in Omni-Channel](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-omni-customize-transfer-destination.md)**


    Customize the list of transfer destinations to only show the destination types that apply when transferring calls for Omni-Channel.

- **[Enable Voice Call Transfers Using Omni-Channel Flows and Partner Telephony](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-omni-enable-voice-call-transfers.md)**


    Configure this feature to enable voice call transfers via Salesforce Omni-Channel flows.

- **[Transfer Calls to a Queue](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-transfer-queue.md)**


    Transfer a call to a Salesforce queue so that a supervisor can see the transferred call waiting in the queue.

- **[Perform a Blind Transfer](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-blind-transfer.md)**


    With the blind transfer feature, vendors can use the addParticipant Connector API method to hang up and transfer a call rather than add a caller to an existing conversation.

- **[Use Click-to-Dial for Transfers](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-click-to-dial-transfer.md)**


    Enable click-to-dial for phone numbers so that a rep can call or transfer to that number.

- **[Phone Contact Search](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-phone-contact-search.md)**


    When a rep adds a participant to a call, Salesforce provides a UI to search for transfer destinations.

**See Also**

- [Call Scenario Diagrams](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-call-scenario-diagrams.md)
