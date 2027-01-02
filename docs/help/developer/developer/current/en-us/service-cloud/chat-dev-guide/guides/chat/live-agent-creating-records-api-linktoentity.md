---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61e902bb9411afec13d616b1979a0735de014f767c7b39b49ef4d38d89647c09
title: findOrCreate.linkToEntity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-creating-records-api-linktoentity.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-api-linktoentity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b43245f66381bac91ba00b6bd7748f19c9032e83f754b6590e83806c0794181b
products:
  - Service Cloud
---

# findOrCreate.linkToEntity

Use the findOrCreate.linkToEntity method to link the record you found or created to another record type.

## Usage

Links the record that you found or created using the [findOrCreate](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-api-findorcreate.md) and [findOrCreate.map](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-api-map.md) Deployment API methods to another record of a different record type that you created using a separate [findOrCreate](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-api-findorcreate.md) API call. For example, you can link a case record you found within your organization to a contact record you create.

**note:** You can only link records if the parent record is created with a findOrCreate API call. You can’t link a child record to a record you found using the [findOrCreate.linkToEntity](#) method.

Available in API versions 29.0 and later.

## Syntax

<code>liveagent.findOrCreate(<strong>String</strong> EntityName).linkToEntity(<strong>String</strong> EntityName, <strong>String</strong> FieldName)</code>

## Parameters

|Name|Type|Description|Available Versions|
|----|----|-----------|------------------|
|`EntityName`|String|The type of record to which to link the child record you found or created.|Available in API versions 29.0 and later.|
|`FieldName`|String|The name of the API field in the record `EntityName` to which to save the ID of the child record you found or created.|Available in API versions 29.0 and later.|

