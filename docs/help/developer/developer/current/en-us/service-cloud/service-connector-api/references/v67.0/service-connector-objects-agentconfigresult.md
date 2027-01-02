---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c4a923b7b86abd5f7ee261bc7ed4740c58f6d2f0c1827c7204353b36574ef80
title: AgentConfigResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-objects-agentconfigresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-agentconfigresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52591e1c44338afbdd9f90468ebf14c6a2a570497ce18c3a191cb1a97c7fc0dd
products:
  - Service Cloud
---

# AgentConfigResult

Represents the result when getting rep phone configuration information.

## Constructor

`new AgentConfigResult(param)`

## Functions Where Used

- [`getAgentConfig()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-getagentconfig.md)

## Objects Referenced

- [`Phone`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-phone.md)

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
