---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 691a3e9d30e72dd76e79ae0155dff56bacab6be2ff0ff710e4d819c92f986666
title: findOrCreate.showOnCreate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-creating-records-prechat-api-showoncreate.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-prechat-api-showoncreate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d4a515bcd0b9d8d2b02364fd1ed8c71eef0e8614136256ee9a481bb152a7f38
products:
  - Service Cloud
---

# findOrCreate.showOnCreate

Use the `findOrCreate.showOnCreate` method to find or create a record and automatically open it in a subtab in the Salesforce console.

## Usage

Opens the record you created using the `findOrCreate.map.doCreate` and `findOrCreate.map.doFind` Pre-Chat API methods automatically in a subtab in the to the Salesforce console.

Available in API versions 29.0 and later.

## Syntax

<code>&lt;input type= "hidden" name= "liveagent.prechat.findorcreate.showOnCreate: <strong>String</strong> entityName" value= "<strong>Boolean</strong> show" /&gt;</code>

## Parameters

|Name|Type|Description|Available Versions|
|----|----|-----------|------------------|
|`entityName`|String|The type of record to search for or create when an agent accepts a chat with a customer—for example, a contact record.|Available in API versions 29.0 and later.|
|`show`|Boolean|Specifies whether to display the record you created in a subtab in the Salesforce console (`true`) or not (`false`).|Available in API versions 29.0 and later.|

