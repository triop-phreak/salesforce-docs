---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92a4fdadcfc8c12ecec8a596c6efb71f1bf5a7e99dd7fd32caba53d3c7532314
title: ServicePresenceStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-servicepresencestatus.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-servicepresencestatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76bacd8915ba628d640ba726ab2537ab7b1fa91ad1c1782e654de6b5ad5356a2
products:
  - Salesforce Platform
---

# ServicePresenceStatus

Represents a presence status that can be assigned to a service channel.

## Version

Introduced in API version 54.0.

## Supported SOAP API Calls

`create()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Special Access Rules
- Available only if Omni-Channel is enabled in your org.

## Fields

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique name of the object in the API.

### Language

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The language of the presence status.

### MasterLabel

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The label of the presence status.

