---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d2638bc6d622815391abb81e2331f672583b8ac0aa155ceee41cb95f8e482b5
title: Using the Telephony Integration API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-rest-overview.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 522b9a17e04ac0db10d5c4ba5d27b05a8a785eb0a87fc7c3b73b2068c81e3c65
products:
  - Service Cloud Voice
---

# Using the Telephony Integration API

The Telephony Integration API allows you to programmatically manage a voice call. The provided Amazon Connect Lambda functions automatically use these endpoints to perform telephony functions, but you can also use these APIs separate from the provided Lambda functions.

-   **[Telephony Integration REST API Authorization](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-authorization.md)**  


    The Telephony Integration REST API requires JWT authorization. Usually, the provisioning process already sets up this authorization for you. This content simply provides instructions in case you must manually set up this authorization.

-   **[Telephony Integration REST API Authorization for Agentforce Voice](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-authorization-afv.md)**  


    Partners integrating with Agentforce Voice over SIP or Dynamic Routing authorize Telephony Integration REST API requests with a partner-signed JSON Web Token (JWT).

-   **[Create a Voice Call Record](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-voicecalls-create.md)**  


    Creates a voice call (`VoiceCall`) record containing the participants (that is, the caller and recipient) in the call.

-   **[Update a Voice Call Record](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-voicecalls-update.md)**  


    Updates a voice call (`VoiceCall`) record.

-   **[Create a Transcript](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-voicecalls-transcript.md)**  


    Creates a transcribed version of a voice call in real time.

-   **[Create Transcripts in Bulk](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-voicecalls-transcript-bulk.md)**  


    Creates transcripts in bulk across multiple voice calls in real time. These voice calls can include inbound calls, transfer calls, outbound calls, callback calls, and consult calls.

-   **[Execute an Omni-Channel Flow](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-omniflow-execute.md)**  


    Executes the Omni-Channel flow to route voice calls. It passes the call ID (Salesforce VoiceCallId or telephony vendor ContactId) as parameters to the flow and returns the rep or queue routing instructions to the contact flow. By default, Salesforce Voice uses the Omni-Channel flow (or fallback queue) specified for the phone channel that matches the dialed number. If the dialed number doesn’t match an existing phone channel, you can optionally set a new dialed number, Omni-Channel flow, and fallback queue as input parameters to this API call.

-   **[Route a Voice Call](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-route-call.md)**  


    Routes a voice call to a rep, agent, queue, or flow if Omni-Channel Unified Routing is enabled.

-   **[Request a Callback](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-callback.md)**  


    Creates a callback request for a voice call if Omni-Channel Unified Routing is enabled.

-   **[Send a Real-Time Conversation Event](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-voicecalls-realtime-conversation.md)**  


    Send real-time conversation events generated from intelligence sources to the rep console.

-   **[Store a Post-Call Conversation Event](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-post-call-conversation-event.md)**  


    Store post-call conversation events generated from intelligence sources, such as Amazon Connect Contact Lens, into the conversation data store. Users can also specify the target objects (for example, VoiceCall, ConversationEntry) related to the specific event.

-   **[Reroute a Voice Call](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-reroute-call.md)**  


    Reroutes a voice call through Omni-Channel if Unified Routing with Omni-Channel is enabled.

-   **[Reserve a Routable Number](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-reserve-routable-number.md)**  


    Reserves a routable phone number for dynamic PSTN call forwarding to Agentforce Voice.

-   **[Create Voice Call Context](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-create-voice-call-context.md)**  


    Allocates a server-minted contextID handle for a voice call transfer to Agentforce Voice.

-   **[Clear Routing](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-clear-routing.md)**  


    Deletes the PendingServiceRouting (PSR) record for a voice call. This API doesn’t need to be called for most scenarios; the PSR record is automatically deleted when the call is no longer being routed. However, there are some scenarios, like for missed or abandoned calls when using partner telephony systems (excluding Amazon Connect), where you must explicitly call this API to clear the PSR record.

-   **[Telephony Integration REST API Sample Code](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-example.md)**  


    The following JavaScript code sample performs the authorization process and then invokes the Voice API.


