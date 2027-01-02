---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 861fda0911720d83fe8ebcfe918eaca02bf8626293237e66604f4a1289e8d53b
title: ContentTaxonomyTermRelatedTerm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-contenttaxonomytermrelatedterm.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contenttaxonomytermrelatedterm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c935df9414ae79a8a09c3c1109354445ac46e53790b12dd3c5d3b9187e1d9ef6
products:
  - Salesforce Platform
---
# ContentTaxonomyTermRelatedTerm

Represents the relationship between two terms in a content taxonomy.

## Version

Introduced in API version 63.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`

## Special Access Rules
- To view this object, users need the permission View Content Taxonomy enabled. To edit this object, users need View Content Taxonomy and Manage Content Taxonomy enabled.

## Fields

### ContentTaxonomyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the content taxonomy to which the term belongs.

This field is a relationship field.
- **Relationship name:** ContentTaxonomy
- **Relationship type:** relationship
- **Refers to:** [ContentTaxonomy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contenttaxonomy.html)

### ContentTaxonomyTermId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the primary term that has a relationship with another term.

This field is a relationship field.
- **Relationship name:** ContentTaxonomyTerm
- **Relationship type:** relationship
- **Refers to:** [ContentTaxonomyTerm](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contenttaxonomyterm.html)

### ContentTaxonomyTrmRelaTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the type of relationship between the two taxonomy terms.

This field is a relationship field.
- **Relationship name:** ContentTaxonomyTrmRelaType
- **Relationship type:** relationship
- **Refers to:** [ContentTaxonomyTermRelationshipType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contenttaxonomytermrelationshiptype.html)

### RelatedContentTaxonomyTermId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the term that is related to the primary term.

This field is a relationship field.
- **Relationship name:** RelatedContentTaxonomyTerm
- **Relationship type:** relationship
- **Refers to:** [ContentTaxonomyTerm](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contenttaxonomyterm.html)

## Usage

To relate a term to another term in a content taxonomy, use this object in addition to the ContentTaxonomyTerm object. This object can’t be updated. You can only create and delete it.

