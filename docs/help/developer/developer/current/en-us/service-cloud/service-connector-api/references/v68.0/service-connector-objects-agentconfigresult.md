---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2314a31dd8bfacac729f4a5d82cfa45b4f34f3d029ea0e87832b9cae28e01638
title: AgentConfigResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-objects-agentconfigresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-agentconfigresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06cd812d042c5b24aba558364633913d161df9b7164dc3d926bd5a0be3cff695
products:
  - Service Cloud
---

# AgentConfigResult

Represents the result when getting rep phone configuration information.

## Constructor

`new AgentConfigResult(param)`

## Functions Where Used

- [`getAgentConfig()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-getagentconfig.md)

## Objects Referenced

- [`Phone`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-phone.md)

## Parameters

| Field               | Type   | Description                                                                            |
| ------------------- | ------ | -------------------------------------------------------------------------------------- |
| param               | object | The agent (rep) config result.                                                         |
| param.phones        | Array  | Optional. Supported phone types. Phone type value can be "SOFT_PHONE" or "DESK_PHONE". |
| param.selectedPhone | Phone  | Selected phone object, which includes the type and number.                             |

## Example

```javascript
new AgentConfigResult({
    phones: ["SOFT_PHONE", "DESK_PHONE"],
    selectedPhone: new Phone("DESK_PHONE", “5554443333”)
})
```
