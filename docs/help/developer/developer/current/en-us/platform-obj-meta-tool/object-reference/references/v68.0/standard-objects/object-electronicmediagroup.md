---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d596a623d4a1fa01909bd20436141599e00c176675e1cf32aaef032905d07696
title: ElectronicMediaGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-electronicmediagroup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-electronicmediagroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 443832adeb0b4fafef7d2ecec794437bcce1799c1c26b4c2ce86a3fccc5644a2
products:
  - Salesforce Platform
---
# ElectronicMediaGroup

Represents the type of media that you can associate with a product or category.

## Version

Introduced in API version 47.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- You must have the B2B Commerce license and a CMS workspace to access a web store.

## Fields

### Description

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** Description of the store.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Name of the media group.

### UsageType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Possible values are: Attachment Banner Listing Standard Tile
- **Possible values:**
  - **Attachment** — Attachment
  - **Banner** — Banner
  - **Listing** — Listing
  - **Standard** — Standard
  - **Tile** — Tile

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ElectronicMediaGroupHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

