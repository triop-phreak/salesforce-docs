---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbeece2a3eb337e805fd56830b38571dd47bcafc2179825dba66666c07484c7d
title: findOrCreate.map
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-creating-records-api-map.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-api-map.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e489bdff5189f44afd6f44131de6a549ae436919b101acf87ad95dfd40558295
products:
  - Service Cloud
---

# findOrCreate.map

Use the `findOrCreate.map` method to search for or create records that contain specific customer details.

## Usage

Searches for or creates records that contain customer data specified by the `addCustomDetail` Deployment API method. This method maps the value of the custom details to the fields on the specified record in the Salesforce console.

You can call the `findOrCreate.map` method as many times as necessary to find the appropriate records. Call the method once for every field and its corresponding custom detail value you want to search for.

Implement the `findOrCreate.map` call in an agent session and not a bot session. If `findOrCreate.map` matches multiple records, the agent can choose which record to attach but the bot doesn't have a way of doing that.

Available in API versions 29.0 and later.

## Syntax

<code>liveagent.findOrCreate(<strong>Object</strong> EntityName).map(<strong>String</strong> FieldName, <strong>String</strong> DetailName, <strong>Boolean</strong> doFind, <strong>Boolean</strong> isExactMatch, <strong>Boolean</strong> doCreate)</code>

## Parameters

|Name|Type|Description|Available Versions|
|----|----|-----------|------------------|
|`FieldName`|String|The API name of the field in the record `EntityName`to which to map the corresponding custom detail `DetailName`.|Available in API versions 29.0 and later.|
|`DetailName`|String|The value of the custom detail to map to the corresponding field `FieldName`.|Available in API versions 29.0 and later.|
|`doFind`|Boolean|Specifies whether to search for a record that contains the custom detail `DetailName` in the field `FieldName` (`true`) or not (`false`).|Available in API versions 29.0 and later.|
|`isExactMatch`|Boolean|Specifies whether to search for a record that contains the exact value of the custom detail `DetailName` you specified in the field `FieldName` (`true`) or not (`false`).|Available in API versions 29.0 and later.|
|`doCreate`|Boolean|Specifies whether to create a new record with the custom detail `DetailName` in the field `FieldName` if one isn’t found (`true`) or not (`false`).|Available in API versions 29.0 and later.|

