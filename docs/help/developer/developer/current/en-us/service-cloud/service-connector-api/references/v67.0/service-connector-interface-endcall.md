---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7debe594bb90f8c6fc2ad10e29cba031ea996117e06a1eb68fd887d99ef85b5f
title: endCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-interface-endcall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-endcall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79381d5a8518769eb2318034d6ebe69b03c324ac1391ae809cc47277ab734617
products:
  - Service Cloud
---

# endCall

End a call.

## Signature

`endCall(call, agentStatus) → Promise.<HangupResult>`

**Returns:** [HangupResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-hangupresult.md) — Represents a result type for an ended call.

## Parameters

| Field       | Type      | Description                                                                                      |
| ----------- | --------- | ------------------------------------------------------------------------------------------------ |
| call        | PhoneCall | The call to be ended.                                                                            |
| agentStatus | string    | The rep status to set after ending the call. Valid values correspond to the `AGENT_STATUS` enum. |
