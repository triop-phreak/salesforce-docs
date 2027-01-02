---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f6cd86e32b8eabf300ea9e0c82b1e530b87a1931e1b00eb55679a8b5bfc794d
title: SetAgentConfigResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-setagentconfigresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-setagentconfigresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a58a61024a3f0aa50862041613e4b5b4d55ee10986b4c362a9d87967d919cafb
products:
  - Service Cloud
---

# SetAgentConfigResult

Represents the result for the setAgentConfig() function.

## Constructor

new AgentConfigResult(param)

## Functions Where Used

[setAgentConfig](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-setagentconfig.md)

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
