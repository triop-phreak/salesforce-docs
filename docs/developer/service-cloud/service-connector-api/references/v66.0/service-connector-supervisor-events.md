---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bae798a48b594afcde368a8029d47bffd4b75f5b8195c9c98da812e2b9403d26
title: Supervisor Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-supervisor-events.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-supervisor-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2be0ac61d998c833ea54f1ba347869ba1d03fbbcae18d4964bfc027e4ca7b3ba
products:
  - Service Cloud
---

# Supervisor Events

These events can be used by a softphone (sent from the base connector automatically) or by using the publishEvent API (when on a desk phone). These events can only be sent if the rep has the capability `isSupervisor`. They’re used by Salesforce to update the Supervisor Call Monitor UI.

For information about publishing events, see [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-base-publishevent.md).

- VOICE_EVENT_TYPE.CALL_BARGED_IN— This event notifies the rep that a supervisor has barged in. The payload is [SupervisedCallInfo](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-supervisor-objects-supervisedcallinfo.md). This event can only be sent if rep has the [`hasSupervisorListenIn` capability](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-capabilitiesresult.md).
- VOICE_EVENT_TYPE.HOLD_TOGGLE—Can be used during Supervisor Barge In.
- VOICE_EVENT_TYPE.MUTE_TOGGLE—Can be used during Supervisor Barge In.
- VOICE_EVENT_TYPE.RECORDING_TOGGLE—Can be used during Supervisor Barge In.
- VOICE_EVENT_TYPE.SUPERVISOR_BARGED_IN— The supervisor has barged in. This event can be called by a hardphone when a supervisor has barged in successfully. To use it, the vendor needs to perform the barge in and then publish this event when the barge in is successful. This event can only be sent if rep has the [`hasSupervisorListenIn` capability](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-capabilitiesresult.md).
- VOICE_EVENT_TYPE.SUPERVISOR_CALL_CONNECTED — The call has connected. This event is sent automatically on a softphone. It must be sent from a desk phone to connect the call.
- VOICE_EVENT_TYPE.SUPERVISOR_CALL_STARTED — The call has started. This event is sent automatically by the base connector for desk phones.
- VOICE_EVENT_TYPE.SUPERVISOR_HANGUP — The supervisor has disconnected.

**See Also**

- [_Service Cloud Voice for Partner Telephony Developer Guide:_ Supervisor Listen In or Barge In with Service Cloud Voice for Partner Telephony](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_advanced_supervisor_listen_in.htm)
- [publishEvent](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-base-publishevent.md)
