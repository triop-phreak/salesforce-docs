---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df1e74f29d5c4cf2ef717a975077ef0775630f00b0069a457336d944455fedcd
title: findOrCreate.saveToTranscript
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-creating-records-prechat-api-savetotranscript.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-prechat-api-savetotranscript.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a3613e92f67fda641368f8b0005cdf36a1597f87414f2a43730fac7a468bf13
products:
  - Service Cloud
---

# findOrCreate.saveToTranscript

Use the findOrCreate.saveToTranscript method to find or create a record and save it to the chat transcript associated with the chat.

## Usage

Saves the record that you found or created using the [findOrCreate.map.doCreate](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-prechat-api-docreate.md) or [findOrCreate.map.doFind](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-prechat-api-dofind.md) Pre-Chat API methods to the chat transcript associated with the chat when the chat ends.

Available in API versions 29.0 and later.

## Syntax

<code>&lt;input type="hidden" name= "liveagent.prechat.findorcreate.saveToTranscript: <strong>String</strong> entityName" value= "<strong>String</strong> transcriptFieldName" /&gt;</code>

## Parameters

|Name|Type|Description|Available Versions|
|----|----|-----------|------------------|
|`entityName`|String|The type of record to search for or create when an agent accepts a chat with a customer—for example, a contact record.|Available in API versions 29.0 and later.|
|`transcriptFieldName`|String|The API name of the field on the chat transcript record to which to save the ID of the record you found or created.|Available in API versions 29.0 and later.|

