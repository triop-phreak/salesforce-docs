---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a3542a44e02822dda1017e96c713d3c0087d229d650e9bb289a4713ae69b98b
title: Queued Callbacks
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-advanced-queued-callbacks.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-queued-callbacks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 759aa447c831b9485638ea64971b1024169ce14966d1a20eed6198a1d94cb70a
products:
  - Service Cloud Voice
---

# Queued Callbacks

When a customer makes an inbound call, the telephony system first creates a voice call and then routes the call to the available rep. If no rep is available and the customer requests a callback, publish a QUEUED_CALLBACK_STARTED event.

Call the Service Cloud Connector API `publishEvent()` method with a Call payload having `callType` of `callback` and an original inbound call ID as `initialCallId` to link it with the new callback voice call.

The `initialCallId` field in the `callInfo` object is the core linking mechanism. Including the original inbound call's ID as `initialCallId` creates the relationship between the callback (VC2) and the original call (VC1) in Salesforce.

On the QUEUED_CALLBACK_STARTED event, a new conversation and Voice Call record are created and the AgentWork is created.

```javascript
// Create phone call object
const call = new PhoneCall({ 
            callId: vendorCallKey,
            phoneNumber : '{CallBack number}',
            callInfo : { initialCallId: previousVendorCallKey},
            callType: Constants.CALL_TYPE.CALLBACK.toLowerCase()/*'callback'*/,
            contact: new Contact({ phoneNumber }),
            callAttributes: { participantType: Constants.PARTICIPANT_TYPE.INITIAL_CALLER } });

// Publish the event
publishEvent({ eventType: Constants.VOICE_EVENT_TYPE.QUEUED_CALL_STARTED, payload: new CallResult({ call })});
```

**note:** initialCallId is not a mandatory field. If you do not have a initial inbound call before a callback request, you can skip it.

For example, suppose that a customer makes an inbound call and the connecter creates a VoiceCall VC1. If no reps are available, the IVR asks the customer if they want a callback. If a customer asks for a callback, then the telephony system can queue a callback after an initial delay (in which the callback is initiated as soon as a rep is available) or a callback is scheduled for a customer on a particular date.

A callback can also be requested from a particular rep. The telephony system creates a new voice call VC2 and the connector sends a QUEUED_CALL_STARTED event as per rep availability and routing rules along with callback phone number and VC1 as the `initialCallId`. The callBack is displayed in Omni-Channel as shown in the following screenshot. When a rep accepts the call, an outbound call is triggered to the given phone number and the `previousCall` field on the VC2 becomes VC1 and next call on VC1 becomes VC2 in the Voice Call details.

Here are some scenarios where a callback request is accepted but fails to connect with the customer.

![Accepted callback request fails to connect with customer.](https://developer.salesforce.com/media/voice-pt-dev-guide/voice_pt_failed_callback_request.png)

Callback acceptance and outbound call dialing:

![Callback and outbound call dialing in Omni-Channel](https://developer.salesforce.com/media/voice-pt-dev-guide/voice_pt_callback_accept_outbound_call_dialing.png)

If a rep declines the call or the call times out, the telephony system can try to connect to another available rep with the same VC2.

**See Also**  


-   [*Service Cloud Connector API Reference*](https://developer.salesforce.com/docs/service/service-connector-api/overview)

-   [*Service Cloud Connector API Reference*: publishEvent](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-base-publishevent.html)
-   [*Service Cloud Connector API Reference*: CallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-callresult.html)
-   [*Service Cloud Connector API Reference*: PhoneCall](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-phonecall.html)
-   [Let Reps Control the Callback Experience](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-click-to-dial-callbacks.md)

