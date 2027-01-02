---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8586afeb79111d64af69c8b2fd6635a858def02315638e549eef36567606b505
title: Trigger Process Rules
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-process-rules-post.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-process-rules-post.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1420b4e22cce07a958c4fbc5f9d9a9177a17a765a4145ebffdcce85ff1bcf64
products:
  - Salesforce Platform
---

# Trigger Process Rules

Triggers all active workflow rules. All rules associated with the specified ID are evaluated, regardless of the evaluation criteria. All IDs must be for records on the same object. This resource is available in REST API version 30.0 and later.

## Syntax

**URI:** `/services/data/vXX.X/process/rules/`

**Formats:** JSON, XML

**HTTP methods:** POST

**Authentication:** `Authorization: Bearer token`

**Request parameters:** None required

**Request body**

The request body contains an array of context IDs:

|Name|Type|Description|
|----|----|-----------|
|`contextIds`|ID[]|An array of IDs of the items that are being acted upon.|

## Example

See [Trigger Process Rules](https://developer.salesforce.com/docs/platform/api-rest/do-me/dome-process-rules-trigger.md).

