---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6a566e82fd28e18d1739b36bd5a928bd05445f2db71fc6df32c6bab4b1a1204
title: Unified Routing for Desk Phone
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-unifiedrouting-deskphone.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-unifiedrouting-deskphone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0738c8b88ced4b3afbd65fccf173c05315d1e17ae04aa1ae7ce3c1140ee0102d
products:
  - Service Cloud Voice
---

# Unified Routing for Desk Phone

To route a voice call to a rep’s desk phone, configure unified routing for desk phone in a managed package.

The high-level unified routing for desk phone design flow is:

![Unified routing flow for deskphone](https://developer.salesforce.com/media/voice-pt-dev-guide/voice_unified_routing_deskphone.png)

-   Receive incoming call: A customer initiates a call, which the telephony provider server receives.
-   Create a voice call: The telephony provider server sends a request to create a voice call to the telephony server. The telephony server processes the request and returns a voice call ID.
-   Execute Omni-Channel flow: The telephony provider server executes the Omni-Channel flow by invoking the [Salesforce Telephony Service's Execute an Omni Flow API Call](https://developer.salesforce.com/docs/atlas.en-us.258.0.voice_developer_guide.meta/voice_developer_guide/voice_rest_omniflow_execute.htm). Salesforce Omni-Channel runs the flow and creates a Pending Service Routing (PSR) record to track the routing process.
-   Route call and notify rep: Salesforce pushes the work to a rep’s Omni-Channel console if the rep is in an available Presence Status and has capacity to receive a voice call. Simultaneously, the telephony connector listens for the `WORK_ASSIGNED` event.
-   Ring desk phone: When the `WORK_ASSIGNED` event is received, the telephony connector triggers the ring on the rep's desk phone.
-   Accept the call: When the rep accepts the call on the desk phone, the telephony connector publishes a `CALL_CONNECTED` event to Salesforce to synchronize the call state.
-   Missed or declined calls: If the rep misses or declines the call, or if the connection fails, the telephony provider server sends a hang up signal and triggers the `cancelAndReroute` API. Then, Salesforce cancels the rep's work and reroutes the call to the next available rep in the queue.
-   Drop the call: When the customer drops the call, the telephony provider server calls the [clearRouting](https://developer.salesforce.com/docs/atlas.en-us.258.0.voice_developer_guide.meta/voice_developer_guide/voice_rest_clear_routing.htm) API. Salesforce cancels the PendingServiceRouting (PSR) record and deletes the routing session.

**See Also**  


-   [Unified Routing](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_unified_routing.htm)

