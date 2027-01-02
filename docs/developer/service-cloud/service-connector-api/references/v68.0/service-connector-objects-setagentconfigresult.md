---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 426b6fa09813125dcc79d6c3a00c66d58ec408593239b9cfeac8a2a729b6fad4
title: SetAgentConfigResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-objects-setagentconfigresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-setagentconfigresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f5c40cd625b340729104dc54e0f73a3242f95b5159b8365f61232bc8bf150b7
products:
  - Service Cloud
---

# SetAgentConfigResult

Represents the result for the setAgentConfig() function.

## Constructor

new AgentConfigResult(param)

## Functions Where Used

[setAgentConfig](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-setagentconfig.md)

## Parameters

| Field         | Type    | Description                               |
| ------------- | ------- | ----------------------------------------- |
| param         | object  | Parameter associated with the result.     |
| param.success | boolean | Indicates whether the function succeeded. |

## Example

```nolang
New AgentConfigResult({
success:true })

```
