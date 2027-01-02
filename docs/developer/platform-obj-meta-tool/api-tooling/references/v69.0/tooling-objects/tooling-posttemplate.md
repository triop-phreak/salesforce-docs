---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a72c9987d5346766da7b8eb3857882744d9db5efc629843471192dfefb8cb9b0
title: PostTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-posttemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-posttemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b20c62afb055dfacac81df05be77dd1b9287aaa6dd1c782ceeee9c2dac24768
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

