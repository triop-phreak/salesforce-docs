---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 565fb0c51e9005b528f8d455776e1305855499950396441dcb9bc1978fcbf960
title: endCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-interface-endcall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-endcall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a73f694fd4066ae189f36088294d54303253b7bac9cd83aed2ff698627f9e38
products:
  - Service Cloud
---

# endCall

End a call.

## Signature

`endCall(call, agentStatus) → Promise.<HangupResult>`

**Returns:** [HangupResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-hangupresult.md) — Represents a result type for an ended call.

## Parameters

| Field       | Type      | Description                                                                                      |
| ----------- | --------- | ------------------------------------------------------------------------------------------------ |
| call        | PhoneCall | The call to be ended.                                                                            |
| agentStatus | string    | The rep status to set after ending the call. Valid values correspond to the `AGENT_STATUS` enum. |
