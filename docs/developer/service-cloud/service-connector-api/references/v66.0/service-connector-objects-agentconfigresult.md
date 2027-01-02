---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df04d626c60c6f688306d5b5b723ce5696e3847b27e01247b7a9fba376fe7b17
title: AgentConfigResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-agentconfigresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-agentconfigresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9996aa2fea220be4ba641ef0d45ddd52d9ff89480f908d6fc1d36ac41d6285bd
products:
  - Service Cloud
---

# AgentConfigResult

Represents the result when getting rep phone configuration information.

## Constructor

`new AgentConfigResult(param)`

## Functions Where Used

- [`getAgentConfig()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-getagentconfig.md)

## Objects Referenced

- [`Phone`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-phone.md)

## Parameters

| Field               | Type                                        | Description                                                                            |
| ------------------- | ------------------------------------------- | -------------------------------------------------------------------------------------- |
| param               | object                                      | The agent (rep) config result.                                                         |
| param.phones        | Array&lt;string&gt;                         | Optional. Supported phone types. Phone type value can be "SOFT_PHONE" or "DESK_PHONE". |
| param.selectedPhone | [Phone](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-phone.md) | Selected phone object, which includes the type and number.                             |

## Example

```javascript
new AgentConfigResult({
    phones: ["SOFT_PHONE", "DESK_PHONE"],
    selectedPhone: new Phone("DESK_PHONE", “5554443333”)
})
```
