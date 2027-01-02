---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c9bfd9181998f5fab2746d96e4167cd40f66917bfdea70de9834498cd4eab4d
title: AgentConfigResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-agentconfigresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-agentconfigresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cec00b693ba582fc2f25601dc7d911caf0afed872b52582a0bf2de310309b7e5
products:
  - Service Cloud
---

# AgentConfigResult

Represents the result when getting rep phone configuration information.

## Constructor

`new AgentConfigResult(param)`

## Functions Where Used

- [`getAgentConfig()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-getagentconfig.md)

## Objects Referenced

- [`Phone`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-phone.md)

## Parameters

| Field               | Type                | Description                                                                            |
| ------------------- | ------------------- | -------------------------------------------------------------------------------------- |
| param               | object              | The agent (rep) config result.                                                         |
| param.phones        | Array&lt;string&gt; | Optional. Supported phone types. Phone type value can be "SOFT_PHONE" or "DESK_PHONE". |
| param.selectedPhone | Phone               | Selected phone object, which includes the type and number.                             |

## Example

```javascript
new AgentConfigResult({
    phones: ["SOFT_PHONE", "DESK_PHONE"],
    selectedPhone: new Phone("DESK_PHONE", “5554443333”)
})
```
