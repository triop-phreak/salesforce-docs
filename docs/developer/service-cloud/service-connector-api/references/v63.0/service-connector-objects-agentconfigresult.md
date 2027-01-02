---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f720f6ab6a3e9ada77c497b86d25972f27617d27b359417086f0886ed4dd1955
title: AgentConfigResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-objects-agentconfigresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-agentconfigresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f037bdc5a770a1b87aba6f2adbf2d2b912e914aed044d4dde84b329f9ab5b544
products:
  - Service Cloud
---

# AgentConfigResult

Represents the result when getting agent phone configuration information.

## Constructor

`new AgentConfigResult(param)`

## Functions Where Used

- [`getAgentConfig()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-getagentconfig.md)

## Objects Referenced

- [`Phone`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-phone.md)

## Parameters

| Field               | Type                | Description                                                                            |
| ------------------- | ------------------- | -------------------------------------------------------------------------------------- |
| param               | object              | The agent config result.                                                               |
| param.phones        | Array&lt;string&gt; | Optional. Supported phone types. Phone type value can be "SOFT_PHONE" or "DESK_PHONE". |
| param.selectedPhone | Phone               | Selected phone object, which includes the type and number.                             |

## Example

```javascript
new AgentConfigResult({
    phones: ["SOFT_PHONE", "DESK_PHONE"],
    selectedPhone: new Phone("DESK_PHONE", “5554443333”)
})
```
