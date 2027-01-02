---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48eef46d9945ee722661ab218bf738a2a12357d29ff8ba28262d0e918456dc27
title: ContentTaxonomy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-contenttaxonomy.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contenttaxonomy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a9801b644c87aa3fa52d280d977921f2443094eb8332fcb1d64dc5ecb83899b
products:
  - Salesforce Platform
---
# ContentTaxonomy

Represents a content taxonomy, which is used to classify and organize Salesforce CMS content. To create a hierarchy of terms in a content taxonomy, use this object in addition to the ContentTaxonomyTerm, ContentTaxonomyRelatedTerm, and ContentTaxonomyTermRelatedTerm objects.

## Version

Introduced in API version 63.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- To view this object, users need the permission View Content Taxonomy enabled. To edit this object, users need View Content Taxonomy and Manage Content Taxonomy enabled.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Description of the content taxonomy. This description appears in the API and in the Content Taxonomy tab in the Digital Experiences App. The maximum length is 255 characters.

### Language

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The combined language and locale ISO code.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the content taxonomy.

