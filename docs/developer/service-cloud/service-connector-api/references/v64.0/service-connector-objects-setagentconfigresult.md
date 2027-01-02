---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6bf474bd32dc8f04e7626dc7bd8c380d396491f348f240a708fc6b6099f3de6d
title: SetAgentConfigResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-objects-setagentconfigresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-setagentconfigresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b611460de05836e0cd331790d00d3dde48ad5e56a591e8b9c985e72a0f34c930
products:
  - Service Cloud
---

# SetAgentConfigResult

Represents the result for the setAgentConfig() function.

## Constructor

new AgentConfigResult(param)

## Functions Where Used

[setAgentConfig](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-setagentconfig.md)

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
