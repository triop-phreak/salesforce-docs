---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b03e0f32bf7fc7d184d725e2e8287bcede852580ff7904cba5b28edafd22fb7b
title: PostTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-posttemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-posttemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02997f3de4d0b3650380de8d6f938786b94edddc0151dd8d6c6875612a490b85
products:
  - Salesforce Platform
---
# PostTemplate

Represents an approval post template for Approvals in Chatter.

## Version

Introduced in API version 35.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`, `retrieve()`, `search()`

## Supported REST API Methods

`GET`, `HEAD`, `Query`

## Fields

### Description

- **Type:** string
- **Required:** No
- **Properties:** Filter, Nillable, Sort
- **Description:** A description of the feed post template, limited to 255 characters.

### EntityDefinitionId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The durable ID for the object defined in the `EntityDefinition` field.

### Name

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The template name.

