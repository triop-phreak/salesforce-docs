---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9ab9c31b509da5658a1a3778d6b43edbc1487aada1245a7300c2eb385996420
title: findOrCreate.saveToTranscript
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-creating-records-api-savetotranscript.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-api-savetotranscript.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 235184a8e109914a6bb5abd3964a67aef732db010f382d6291feed6599fd9e89
products:
  - Service Cloud
---

# findOrCreate.saveToTranscript

Use the findOrCreate.saveToTranscript method to save the record you find or create to the chat transcript associated with the chat.

## Usage

Saves the record that you found or created using the findOrCreate and findOrCreate.map Deployment API methods to the chat transcript associated with the chat.

Available in API versions 29.0 and later.

## Syntax

`liveagent.findOrCreate(String EntityName).saveToTranscript(String TranscriptFieldName)`

## Parameters

|Name|Type|Description|Available Versions|
|----|----|-----------|------------------|
|`TranscriptFieldName`|String|The name of the field on the chat transcript record to which to save the ID of the record you found or created.|Available in API versions 29.0 and later.|

