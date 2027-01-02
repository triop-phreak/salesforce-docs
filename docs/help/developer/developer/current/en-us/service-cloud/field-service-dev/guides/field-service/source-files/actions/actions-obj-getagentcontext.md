---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e85672be97742fa6a6cc575b7b3f4a3f47f246004b8259c89858c1f1e22087c
title: Get Agent Context
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/actions/actions-obj-getagentcontext.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/actions-obj-getagentcontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 676a4973e00d0409e62e99a0ac667a9cf2ec2f0a12a40c7384935952cb690ffb
products:
  - Field Service
---

# Get Agent Context

Retrieves the content of the agent context.

This action is available in API version 67.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/getAgentContext`

Where `XX.X` is the latest API version.

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`contextDescription`|string|Optional. A description of the agent context.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`agentContextApex`|string|Specifies the agent context as an Apex object. This output is an Apex output type that contains nested arrays in JSON format.|

## Example

Sample request body:

```nolang
{
  "inputs" : [{
    "contextDescription" : "Sample agent context description."
  }]
}
```

Sample response body:

```nolang
{
  "actionName" : "getAgentContext",
  "errors" : null,
  "isSuccess" : true,
  "outputValues" : {
    "agentContextApex" : {
      "contextDescription" : "Sample agent context description.",
      "contextId" : "0XxRZ0000008iPeYAI",
      "content" : "Sample agent context content."
    }
  }
}
```

