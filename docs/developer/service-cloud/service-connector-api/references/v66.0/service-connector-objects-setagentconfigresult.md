---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0000254bfa486600b9a5339aeebd96f6f13ff45ee1d8bb8e34ef0fe7127797e7
title: SetAgentConfigResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-setagentconfigresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-setagentconfigresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2b4e6ede6416d5eb7d5f9fe36b95859b8c63d9f130db89a45b2d1541975c440
products:
  - Service Cloud
---

# SetAgentConfigResult

Represents the result for the setAgentConfig() function.

## Constructor

new AgentConfigResult(param)

## Functions Where Used

[setAgentConfig](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-setagentconfig.md)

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
