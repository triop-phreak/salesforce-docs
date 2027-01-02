---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96c152725c0039762b2efaaf83e74823f8f66da390b51cdb7de28c1111b14c81
title: AgentConfigResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-objects-agentconfigresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-agentconfigresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d5073c2777a69416590709156b0e17156834477adeb9f17fbea66561d966863
products:
  - Service Cloud
---

# AgentConfigResult

Represents the result when getting rep phone configuration information.

## Constructor

`new AgentConfigResult(param)`

## Functions Where Used

- [`getAgentConfig()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-getagentconfig.md)

## Objects Referenced

- [`Phone`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-phone.md)

## Parameters

| Field               | Type           | Description                                                                            |
| ------------------- | -------------- | -------------------------------------------------------------------------------------- |
| param               | object         | The agent (rep) config result.                                                         |
| param.phones        | Array.<string> | Optional. Supported phone types. Phone type value can be "SOFT_PHONE" or "DESK_PHONE". |
| param.selectedPhone | Phone          | Selected phone object, which includes the type and number.                             |

## Example

```javascript
new AgentConfigResult({
    phones: ["SOFT_PHONE", "DESK_PHONE"],
    selectedPhone: new Phone("DESK_PHONE", “5554443333”)
})
```
