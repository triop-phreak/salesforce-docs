---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d5f7592b53ab78acb88f0f6b022578faaeea1c8b244b43407b112b76245845a
title: endCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-interface-endcall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-endcall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b26a781519a039cb6e47496186f8a5d7fdb8f639a1fa5ac6aacb8f8762fbf46f
products:
  - Service Cloud
---

# endCall

End a call.

## Signature

`endCall(call, agentStatus) → Promise.<HangupResult>`

**Returns:** [HangupResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-hangupresult.md) — Represents a result type for an ended call.

## Parameters

| Field       | Type      | Description                                                                                      |
| ----------- | --------- | ------------------------------------------------------------------------------------------------ |
| call        | PhoneCall | The call to be ended.                                                                            |
| agentStatus | string    | The rep status to set after ending the call. Valid values correspond to the `AGENT_STATUS` enum. |
