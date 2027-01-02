---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1876772db800ef68401d5ab788c14156a7e6f1a805ec4db5f1da47456cbab97
title: findOrCreate.map.isExactMatch
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-creating-records-prechat-api-isexactmatch.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-prechat-api-isexactmatch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87c88f746c14ec0c9495428441a36cb3542af20da6c839266b144156444d054e
products:
  - Service Cloud
---

# findOrCreate.map.isExactMatch

Use the findOrCreate.map.isExactMatch method to specify whether a field value must exactly match the field value in an existing record when you conduct a search with the findOrCreate.map method.

## Usage

Specifies which fields in your findOrCreate.map method require an exact field value match when you search for existing records. You can specify this for one or more fields within records.

Available in API versions 29.0 and later.

## Syntax

<code>&lt;input type= "hidden" name= "liveagent.prechat.findorcreate.map.isExactMatch: <strong>String</strong> entityName" value= "<strong>String</strong> fieldName, <strong>Boolean</strong> exactMatch;" /&gt;</code>

## Parameters

|Name|Type|Description|Available Versions|
|----|----|-----------|------------------|
|`entityName`|String|The type of record to search for or create when an agent accepts a chat with a customer—for example, a contact record.|Available in API versions 29.0 and later.|
|`fieldName`|String|The API name of the field to search for in existing records.|Available in API versions 29.0 and later.|
|`find`|Boolean|Specifies whether to search for existing records that contain an exact match to the field `fieldName` (`true`) or not (`false`).|Available in API versions 29.0 and later.|

To find the API name of a field for a standard object, see our API documentation. For non-standard objects, look at the field detail for the object under **Setup**.

You only need to specify fields for which `exactMatch` equals `true`. The method will not search for records containing fields for which `exactMatch` equals `false`.

