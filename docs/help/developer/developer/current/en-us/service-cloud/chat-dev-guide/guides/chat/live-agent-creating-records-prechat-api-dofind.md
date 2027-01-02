---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a9f9c32a9dc330401a30babca9064f9000ba48dd78283c37103502ba374ea32
title: findOrCreate.map.doFind
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-creating-records-prechat-api-dofind.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-prechat-api-dofind.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee7eacfb5a7c93ff5b29299062906b6d018405a22a4c9063152b751f28fb8444
products:
  - Service Cloud
---

# findOrCreate.map.doFind

Use the findOrCreate.map.doFind method to specify which fields to search against existing customer records when a customer completes a pre-chat form.

## Usage

Specifies which fields in your findOrCreate.map method to use to search for an existing record. You can search for one or more fields within records, but note that when multiple fields are specified, the logic relationship is AND. This means that all specified fields must match an existing record for it to be found.

When using custom fields, follow these guidelines:

-   Checkboxes have valid values `true` and `false` when trying to search or create related to custom fields.
-   Dates use the format YYYY-MM-DD.
-   Numbers in the Currency field don't have a currency sign.
-   Numbers in the Percentage field don't have a percentage sign.

Available in API versions 29.0 and later.

## Syntax

<code>&lt;input type= "hidden" name= "liveagent.prechat.findorcreate.map.doFind: <strong>String</strong> entityName" value= "<strong>String</strong> fieldName, <strong>Boolean</strong> find;" /&gt;</code>

## Parameters

|Name|Type|Description|Available Versions|
|----|----|-----------|------------------|
|`entityName`|String|The type of record to search for or create when an agent accepts a chat with a customer—for example, a contact record.|Available in API versions 29.0 and later.|
|`fieldName`|String|The name of the API field to search for in existing records.|Available in API versions 29.0 and later.|
|`find`|Boolean|Specifies whether to search for existing records that contain the field `fieldName` (`true`) or not (`false`).|Available in API versions 29.0 and later.|

You can specify only the fields for which `find` equals `true`. The method doesn't search for records containing fields for which `find` equals `false`.

