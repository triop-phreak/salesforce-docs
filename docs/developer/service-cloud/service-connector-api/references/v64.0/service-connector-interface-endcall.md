---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5418d1b3f9b505d46a2972b3aef0f86589a091964596261ba4048e708e213d57
title: endCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-interface-endcall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-endcall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 692dcc722bff2384f3e0574b5db90b6ba228488a89fc34f409d03f72a52f67ff
products:
  - Service Cloud
---

# endCall

End a call.

## Signature

`endCall(call, agentStatus) → Promise.<HangupResult>`

**Returns:** [HangupResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-hangupresult.md) — Represents a result type for an ended call.

## Parameters

| Field       | Type      | Description                                                                                      |
| ----------- | --------- | ------------------------------------------------------------------------------------------------ |
| call        | PhoneCall | The call to be ended.                                                                            |
| agentStatus | string    | The rep status to set after ending the call. Valid values correspond to the `AGENT_STATUS` enum. |
