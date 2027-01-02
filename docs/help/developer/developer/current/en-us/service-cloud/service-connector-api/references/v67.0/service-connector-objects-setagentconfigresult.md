---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 919aeab02e0b7745c4544a1342920205790dbd599ee2b09f9e5d47b2e104ddfc
title: SetAgentConfigResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-objects-setagentconfigresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-setagentconfigresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f8c94b6a4136a428bce351737c02adb6bd6dee32b34faf87193142f43d53f3e
products:
  - Service Cloud
---

# SetAgentConfigResult

Represents the result for the setAgentConfig() function.

## Constructor

new AgentConfigResult(param)

## Functions Where Used

[setAgentConfig](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-setagentconfig.md)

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
