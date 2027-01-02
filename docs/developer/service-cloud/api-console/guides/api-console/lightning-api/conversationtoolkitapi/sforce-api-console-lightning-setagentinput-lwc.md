---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1cbad39dfbbf0a1977c39f793df9c828cdca96d9086ebdb0144e0f9607a3f77
title: setAgentInput() for LWC for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/conversationtoolkitapi/sforce-api-console-lightning-setagentinput-lwc.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-setagentinput-lwc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf21e526f2a64b3c546b6b0dcdd4b6962bae522d8dac66f5eeaf7def36062baf
products:
  - Service Cloud
---

# setAgentInput() for LWC for Lightning Experience

Sets the text in the agent's text box. This method works only in Lightning console apps.

## Arguments

|Name|Type|Description|
|----|----|-----------|
|`recordId`|String|The ID of the record for the Messaging session.|
|`message`|Object|The `message` object with the message to place in the agent's text box.|
|`setAtCursor`|Boolean|Optional. Indicates whether to insert the message at the current cursor location. If `false`, the message overwrites any existing text. Default value is `false`.|

## `message`

|Name|Type|Description|
|----|----|-----------|
|`text`|String|The message to the agent. For example: `{ text: "This is a sample message." }`|

## Response

Returns a Promise. Success resolves to `true`. The Promise is rejected if there's an error.

