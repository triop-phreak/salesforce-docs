---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b4c4c39fe6d38fcfb4d48b2e3d5b864f02e6bb88f8d6551974185789622c8a9
title: Understand Rep Statuses
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-understand-agent-statuses.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-understand-agent-statuses.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a248bb6a40694217d919b4dfc6660763d66c821f13a4a350fca495f67f855601
products:
  - Service Cloud Voice
---

# Understand Rep Statuses

See how `setAgentStatus()` is called from the Salesforce core to the connector when a rep performs an action in the Salesforce phone control panel.

This table explains how rep statuses are represented in Omni-Channel and in the connector.

|Rep Action in Salesforce|Rep Status in Omni|SetAgentStatus sent to Connector|Connector Event/Callback|Rep Status in Vendor/Queue| |
|------------------------|------------------|--------------------------------|------------------------|--------------------------|--|
|Log in as offline|Offline|YES|SetAgentStatus|Offline/NotAvailableForRouting| |
|Log in as online|Online|YES|SetAgentStatus|Online/AvailableForRouting| |
|Make outbound call|Online|NO|dial()|NotAvailableForRouting| |
|During outbound call|Online|NO|CALL_CONNECTED|NotAvailableForRouting| |
|During After Conversation Work (ACW) after outbound call|Online|NO|HANG_UP/endCall()|NotAvailableForRouting| |
|Close Voice Call tab during ACW after outbound call|Online|YES|SetAgentStatus|AvailableForRouting| |
|Receive inbound call|Online|NO|CALL_STARTED|NotAvailableForRouting| |
|Accept inbound call|Online|NO|acceptCall()|NotAvailableForRouting| |
|Decline inbound call|Online|NO|declineCall()|AvailableForRouting| |
|During inbound call|Online|NO|CALL_CONNECTED|NotAvailableForRouting| |
|During ACW after inbound call|Online|NO|HANG_UP/endCall()|NotAvailableForRouting| |
|Close Voice Call tab during ACW after inbound call|Online|YES|SetAgentStatus|AvailableForRouting| |

**note:** The telephony system must be in an infinite wrap-up for all calls (including for [After Conversation Work](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-after-conversation-work.md)). This way, when a rep finishes a call, they aren’t added to the queue until they’re made available by logging in as online or by closing the Voice Call tab during an After Conversation Work period.

**See Also**  


-   [*Service Cloud Connector API Reference*: Get Started with the Service Cloud Connector API](https://developer.salesforce.com/docs/service/service-connector-api/guide/service-connector-api-get-started.html)

-   [*Service Cloud Connector API Reference*: setAgentStatus](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-setagentstatus.html)

