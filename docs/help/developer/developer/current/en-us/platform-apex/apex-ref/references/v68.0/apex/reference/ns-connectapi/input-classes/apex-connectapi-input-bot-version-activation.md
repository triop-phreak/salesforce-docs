---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3f7804365517dbca822f9bec31c57fa7bc21adbac4e070a617e7fb01ab1fe1f
title: ConnectApi.BotVersionActivationInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-bot-version-activation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-bot-version-activation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83047c1e34debc14c36b52085a3e50e8413a14ce3ed1a5f5355e10f5186af264
products:
  - Salesforce Platform
---

# ConnectApi.BotVersionActivationInput

Activation status of the bot version.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`status`|[`ConnectApi.​BotVersion​ActivationStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapibotversionactivationstatus)|Activation status of the bot version. Values are:<ul><li>`Active`</li><li>`Inactive`</li></ul>Activation status must be specified in the _status_ or _postBody_ parameter.|Optional|50.0|

