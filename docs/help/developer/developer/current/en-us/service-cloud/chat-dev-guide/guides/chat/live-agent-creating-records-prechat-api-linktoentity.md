---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a59401774e32d42515f18ee5e2bc58e0a685047f24c8eb313f2f3cfa73aa88e7
title: findOrCreate.linkToEntity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-creating-records-prechat-api-linktoentity.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-prechat-api-linktoentity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6fb9353efea2e4f8ff420fcdbd08ed342aa553fde372442ea63ba2cd0012d2c6
products:
  - Service Cloud
---

# findOrCreate.linkToEntity

Use the findOrCreate.linkToEntity method to link the record you found or created to another record type.

## Usage

Links the record you’ve found or created using the [findOrCreate.map.doFind](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-prechat-api-dofind.md) and [findOrCreate.map.doCreate](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-prechat-api-docreate.md) methods to another record of a different record type that you created using a separate findOrCreate.map API call. For example, you can link a case record you found within your organization to a contact record you create.

The findOrCreate.linkToEntity method links the found or created record to one record. If you try to link a found or created record to multiple records, the found or created record is linked only to the first record.

The findOrCreate.linkToEntity method can’t be used to populate fields on records that you create by using the [findOrCreate](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-api-findorcreate.md) API call. Instead, use the [findOrCreate.map method](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-prechat-api-map.md#findorcreatemap) to update field values on records.

**note:** You can only link records if the parent record is created with a findOrCreate API call. You can’t link a child record to a record you found using the findOrCreate.linkToEntity method.

Available in API versions 29.0 and later.

## Syntax

<code>&lt;input type= "hidden" name= "liveagent.prechat.findorcreate.linkToEntity: <strong>String</strong> entityName" value= "<strong>String</strong> parentEntityName, <strong>String</strong> fieldName" /&gt;</code>

## Parameters

|Name|Type|Description|Available Versions|
|----|----|-----------|------------------|
|`entityName`|String|The type of record which is linked to the parent record you found or created.|Available in API versions 29.0 and later.|
|`parentEntityName`|String|The type of parent record to link to the child record you found or created.|Available in API versions 29.0 and later.|
|`fieldName`|String|The name of the field in the record `parentEntityName` where the ID of the child record you found or created is saved.|Available in API versions 29.0 and later.|

