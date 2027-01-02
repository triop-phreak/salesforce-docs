---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2037b7c6ff5005979b87cb1678759dcf0255f21aba053e0bf5e012a8bf27584b
title: findOrCreate.map.doCreate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-creating-records-prechat-api-docreate.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-prechat-api-docreate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de1daf13c4dfa227ee19d8ec05d41eaedb48658495b52ebff2ccfc9b16d73412
products:
  - Service Cloud
---

# findOrCreate.map.doCreate

Use the findOrCreate.map.doCreate method to specify which fields in findOrCreate.map method to use to create a new record if an existing record isn’t found.

## Usage

Specifies which fields in your findOrCreate.map method to use to create a new record if an existing record isn’t found. You can specify one or more fields for creating new records.

Available in API versions 29.0 and later.

## Syntax

<code>&lt;input type= "hidden" name= "liveagent.prechat.findorcreate.map.doCreate: <strong>String</strong> entityName" value= "<strong>String</strong> fieldName, <strong>Boolean</strong> create;" /&gt;</code>

## Parameters

|Name|Type|Description|Available Versions|
|----|----|-----------|------------------|
|`entityName`|String|The type of record to create when an agent accepts a chat with a customer and an existing record isn’t found—for example, a contact record.|Available in API versions 29.0 and later.|
|`fieldName`|String|The API name of the field to include in new records.<br/>The findOrCreate method begins the API call that finds existing records or create new records when an agent begins a chat with a customer. You must use this method before calling any of the other findOrCreate sub-methods for finding or creating records with the Deployment API.|Available in API versions 29.0 and later.|
|`create`|Boolean|Specifies whether to create a new record that contains the field `fieldName` (`true`) or not (`false`).<br/>You only need to specify fields for which `create` equals `true`. The method will not create records containing fields for which `create` equals `false`.|Available in API versions 29.0 and later.|

