---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f1770d3f48b61d04944bb93e8399262c8faa989a7769788f7c891fb65a03714
title: setAgentInput() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/conversationtoolkitapi/sforce-api-console-lightning-setagentinput.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-setagentinput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 415c38d29a4ce0b0b401af8caa820ada46ead694bda480000eaa1aed1cc6e393
products:
  - Service Cloud
---

# setAgentInput() for Lightning Experience

Sets the text in the agent's text box while showing typing indicators. This method works only in Lightning console apps.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`argumentObj`|Object|An object containing all the arguments to be passed into this method.|

## `argumentObj`

|Name|Type|Description|
|----|----|-----------|
|`recordId`|String|The ID of the work associated with the current chat.|
|`message`|Object|The message to place in the agent’s text box. The message should be an object with a string property for the text value. For example: `{ text: "This is a sample message." }`|
|`setAtCursor`|Boolean|Indicates whether to insert the message at the current cursor location. If `false`, the message overwrites any existing text. Default value is `false`.|

## Response

Returns a Promise. Success resolves to true. The Promise is rejected if there's an error.

