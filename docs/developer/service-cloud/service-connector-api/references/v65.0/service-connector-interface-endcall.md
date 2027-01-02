---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87e94cbaa49dcc449f8204c5751f5e28fedc6f2b56825e94128672a3b31cc723
title: endCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-interface-endcall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-endcall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65823b16cb1812657d6b200e181fdb191eb1c5433fac94f6141c0672ab6c412e
products:
  - Service Cloud
---

# endCall

End a call.

## Signature

`endCall(call, agentStatus) → Promise.<HangupResult>`

**Returns:** [HangupResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-hangupresult.md) — Represents a result type for an ended call.

## Parameters

| Field       | Type      | Description                                                                                      |
| ----------- | --------- | ------------------------------------------------------------------------------------------------ |
| call        | PhoneCall | The call to be ended.                                                                            |
| agentStatus | string    | The rep status to set after ending the call. Valid values correspond to the `AGENT_STATUS` enum. |
