---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a9b2f2f7ded0f3a8d7192f42086e3b8dcd0b1c677e7389f737fc187ecd304c2
title: findOrCreate.displayToAgent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-creating-records-prechat-api-displaytoagent.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-prechat-api-displaytoagent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85fd83b682e8dd3306c5c0c1f844caa61470c95432d6f74f294ab30413950d66
products:
  - Service Cloud
---

# findOrCreate.displayToAgent

Use the `findOrCreate.displayToAgent` method to specify which pre-chat details will be displayed to agents for incoming chats in the widget and in the Details tab when they receive a chat request.

## Usage

Specifies which pre-chat details to display to an agent in the Details tab in Salesforce console when the agent receives a chat request. Typically, this method is only used to hide particular custom details from the agent but setting its value to `false`.

Available in API versions 29.0 and later.

## Syntax

<code>&lt;input type= "hidden" name= "liveagent.prechat.findorcreate.displayToAgent: <strong>String</strong> detailName" value= "<strong>Boolean</strong> display" /&gt;</code>

## Parameters

|Name|Type|Description|Available Versions|
|----|----|-----------|------------------|
|`detailName`|String|The name of the detail to display to an agent when they receive a chat request.|Available in API versions 29.0 and later.|
|`display`|Boolean|Specifies whether to display the custom detail to an agent in the chat notifications and Details tab (`true`) or not (`false`).|Available in API versions 29.0 and later.|

You only need to specify details for which `display` equals `false`. The method will not display details for which `display` equals `false`. If you don't specify the value of the `display` parameter, the default value is set to `true`.

