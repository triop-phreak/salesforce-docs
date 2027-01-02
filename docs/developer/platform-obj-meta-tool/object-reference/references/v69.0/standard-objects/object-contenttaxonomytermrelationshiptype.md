---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ad29e240ff67215b25c81fa6b0786955334302b312eeef529f09bf796b98cbe
title: ContentTaxonomyTermRelationshipType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contenttaxonomytermrelationshiptype.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contenttaxonomytermrelationshiptype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 016b5ba4bffe3d30bc39366771106cabf59ce8ac826bb3c488d266bf36748a06
products:
  - Salesforce Platform
---

# ContentTaxonomyTermRelationshipType

Represents the type of relationship between two terms in a content taxonomy.

## Version

Introduced in API version 63.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- To view this object, users need the permission View Content Taxonomy enabled.

## Fields

### ContentTaxonomyTrmRelaCatg

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Category of the relationship type.
- **Possible values:**
  - **HasBroader** — HasBroader

### Description

- **Type:** textarea
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Description of the relationship type.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Name of the relationship type.

## Usage

ContentTaxonomyRelationshipType can’t be created, updated, or deleted. In API version 63.0, the default category for the relationship type is HasBroader.

