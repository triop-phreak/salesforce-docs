---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c553d0814bdb7eb93b114d3e907b5882e32087f32f3e824e8acb3154a391b54f
title: Enable Headset Support
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-enable-headset.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-enable-headset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3ce5cb8a0e18e8eddef4b31ea3aadbf9d0f9a08c2d1138f6b4a3ebf8d3ec0be
products:
  - Service Cloud Voice
---

# Enable Headset Support

Enable headset support so that reps can control call actions such as accept, mute, unmute, and decline calls from their headsets.

This feature applies to the following telephony model:

- Salesforce Voice with Partner Telephony

Perform the following steps using the Connector API to enable headset support.

- When implementing [getVoiceCapabilities()](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-getvoicecapabilities.html), set the value of isHidSupported in [VoiceCapabilitiesResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-voicecapabilitiesresult.html) to true. When the rep selects the headset, the headset information is sent using the SET_AGENT_CONFIG event.
- Add handlers to listen to the events from the headset, adding parsers for each type of HID device to determine the event type as accept, mute, unmute, or decline.
- Each headset model has a specific signal for each of the actions. Configure the Connector API interface to explicitly publish each headset call event and error using the publishEvent() and publishError() APIs, respectively. For example, when muting the headset, call the mute() method on the Connector API Interface implementation and send a promise back to Salesforce.

See a sample implementation of the headset capabilities in the demo connector. The demo connector code available in [Github](https://github.com/salesforce-misc/byo-demo-connector/tree/main/src/hid) is not generic which means a headset parser is required for each headset. For example, the [Github](https://github.com/salesforce-misc/byo-demo-connector/tree/main/src/hid) sample supports only certain models such as:

- Plantronics Blackwire 5220 Series - accept/decline/mute/unmute call actions supported
- Jabra Evolve Link Ms - accept/decline call actions supported

**See Also**

- [publishEvent](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-base-publishevent.html)
