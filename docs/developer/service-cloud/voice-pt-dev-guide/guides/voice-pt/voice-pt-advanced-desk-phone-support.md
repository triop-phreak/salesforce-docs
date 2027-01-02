---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca28c7acae72dc0d16774c8ce2a6a6fccdb2b6d801fb0329f55be12b8a9172bb
title: Desk Phone Support
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-advanced-desk-phone-support.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-desk-phone-support.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f737e99af9e95c236dac5d8594428bc367e7e1f30d5083691837e7538458e12
products:
  - Service Cloud Voice
---



# Desk Phone Support

If the telephony provider supports desk phones, reps can make outbound calls or answer inbound calls from their desk phone. Reps can also decline calls and initiate transfers from their desk phone. By default, the softphone is enabled for all reps. To use a deskphone, reps can enable the deskphone from the Omni-Channel utility.

**important:** This guide is for telephony providers who are creating a solution that integrates Salesforce Voice with their telephony system. If that’s not you, see the [Salesforce Voice with Telephony Providers Implementation Guide](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_intro.htm) or [Salesforce Help](https://help.salesforce.com/articleView?id=service.voice_about.htm&type=5). To update your solution to include Messaging capabilities from Bring Your Own Channel for CCaaS along with Voice, see the [Bring Your Own Channel for CCaaS Developer Guide](https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/add-messaging-to-voice.html).


## Test Device Selection API

The Service Cloud Connector API `getAgentConfig()` and `setAgentConfig()` methods must be implemented in the vendor connector. The `getAgentConfig()` method is invoked when the rep clicks the Agent Settings icon. It returns an `AgentConfigResult` object. For example:

```javascript
new AgentConfigResult({
    phones: ["SOFT_PHONE", "DESK_PHONE"],
    selectedPhone: new Phone("DESK_PHONE", “5554443333”)
})
```

The `setAgentConfig()` method is implemented by the vendor and returns a [`SetAgentConfigResult`](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_connector_objects_setagentconfigresult.htm) object indicating whether the operation is successful. For example:

```nolang
new SetAgentConfigResult({ success: true })
```

## Publish an Event from a Desk Phone

When using the Omni-Channel softphone, call control events and errors get published automatically by Salesforce. Each promise can be resolved or rejected from the vendor’s Connector API Interface implementation. However, when using a desk phone, events and errors must be published from the vendor’s code using `publishEvent()` and `publishError()`.

For example, when clicking the mute button from a softphone, the `mute()` method is called on the vendor’s Connector API Interface implementation and a promise is sent back to Salesforce.

![Soft phone example](https://developer.salesforce.com/media/voice-pt-dev-guide/soft_phone_example.png)

When using a hard phone, explicitly call `publishEvent()` when the mute occurs.

![Hard phone example](https://developer.salesforce.com/media/voice-pt-dev-guide/hard_phone_example.png)

The `publishEvent()` method can be called from the Connector API Interface implementation with many potential event types. The `publishError()` method can be called for desk phone events for the same events. For example:

-   MUTE_TOGGLE — when the phone is muted or unmuted

-   HOLD_TOGGLE — when the phone is on hold or resumed

-   RECORDING_TOGGLE — when the recording is enabled or disabled

-   SWAP — when the hold state of two callers is switched

-   CONFERENCE — when two calls are being conferenced

-   ADD_PARTICIPANT — when adding a call participant


See the [reference documentation](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-base-publishevent.html) for all the possible event types.

## Accept or Decline a Call

If accepting or declining a call from a hard phone (desk phone), add the attribute `isSoftphoneCall: false` to `call.callInfo` when calling the `publishEvent()` method. This attribute prevents circular event loops where the desk phone and Salesforce repeatedly trigger each other's call events.

```javascript
publishEvent({ 
  eventType: Constants.VOICE_EVENT_TYPE.CALL_CONNECTED, 
  payload: new CallResult({ call }) // "call" contain the PhoneCall object
});
```

When initiating an outbound or transfer call from a desk phone, `isSoftphoneCall` must also be `false`.

## Disable Call Controls Dynamically

When publishing call events such as `CALL_STARTED` using `publishEvent()`, the connector can disable call controls if you prefer that reps not use the Omni-Channel softphone call controls at a desk phone. By default, all controls are enabled, but you can pass any of these values in the `callInfo` parameter (from the `PhoneCall` object) to disable call controls.

We recommend that you disable accept and decline softphone call controls if a desk phone is enabled, to avoid unintended issues.

```javascript
callInfo: {
  acceptEnabled: boolean,  // must be false for desk phone
  declineEnabled: boolean, // must be false for desk phone
  holdEnabled: boolean,
  muteEnabled: boolean,
  extensionEnabled: boolean,
  swapEnabled: boolean,
  conferenceEnabled: boolean,
  extensionEnabled: boolean,
  recordEnabled: boolean,
  addCallerEnabled: boolean
}
```

## Start an Outbound Call Programmatically

While in most cases, reps start outbound calls by click-to-dial on a contact or the Omni-Channel dial pad, there’s also a way to start a call programmatically using the Service Cloud Connector API. Specifically, use the `publishEvent()` method with the `CALL_STARTED` event type and a `CallResult` payload.

This code sample is adapted from the [Demo Connector](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-demo-connector.md) in GitHub ([byo-demo-connector](https://github.com/salesforce-misc/byo-demo-connector/blob/main/src/main/vendor-sdk.js#L361)).

```javascript
/**
 * Start a call
 * @param {Contact} contact
 * @param {Object} callInfo (callInfo.isSoftphoneCall is false if dialing from a desk phone)
 */
function dial(contact, callInfo) {
  const callAttributes = { participantType: Constants.PARTICIPANT_TYPE.INITIAL_CALLER };
  const call = new Call(Constants.CALL_TYPE.OUTBOUND, contact, callAttributes, new CallInfo(callInfo));
  if (!callInfo.isSoftphoneCall) {
    publishEvent({ eventType: Constants.VOICE_EVENT_TYPE.CALL_STARTED, payload: new CallResult({ call })});
  }
}

/**
 * Example usage
 */
dial(new Contact({ phoneNumber: "5554445555"}), {
  isSoftphoneCall: false,
  callStateTimestamp: new Date(),
  isOnHold: false,
  isMuted: false,
  isRecordingPaused: false,
  muteEnabled: true,
  swapEnabled: true,
  conferenceEnabled: true,
  extensionEnabled: true,
  holdEnabled: true,
  recordEnabled: true,
  addCallerEnabled: true
});
```

**See Also**  


-   [*Service Cloud Connector API Reference*](https://developer.salesforce.com/docs/service/service-connector-api/overview)

-   [*Service Cloud Connector API Reference*: Get Started with the Service Cloud Connector API](https://developer.salesforce.com/docs/service/service-connector-api/guide/service-connector-api-get-started.html)

-   [*Service Cloud Connector API Reference*: publishEvent](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-base-publishevent.html)
-   [*Service Cloud Connector API Reference*: GenericResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-genericresult.html)
-   [*Service Cloud Connector API Reference*: getAgentConfig](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-getagentconfig.html)
-   [*Service Cloud Connector API Reference*: setAgentConfig](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-setagentconfig.html)
-   [*Service Cloud Connector API Reference*: CallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-callresult.html)
-   [*Service Cloud Connector API Reference*: PhoneCall](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-phonecall.html)

