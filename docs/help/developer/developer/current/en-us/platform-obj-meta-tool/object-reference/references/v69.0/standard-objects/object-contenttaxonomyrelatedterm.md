---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4afadc0b8c157632058076f97541ec3824a72ef42a71cdd86ef4e80d29351e6c
title: ContentTaxonomyRelatedTerm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contenttaxonomyrelatedterm.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contenttaxonomyrelatedterm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1186a10ac898ecb23226f52954f0ffd700104bee4808f7160434b3cf84ae889
products:
  - Salesforce Platform
---

# ContentTaxonomyRelatedTerm

Represents the relationship between a term and the content taxonomy to which the term belongs.

## Version

Introduced in API version 63.0.

## Supported Calls

`create()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`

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
- **Description:** The ID of the term that belongs to the content taxonomy.

This field is a relationship field.
- **Relationship name:** ContentTaxonomyTerm
- **Relationship type:** relationship
- **Refers to:** [ContentTaxonomyTerm](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contenttaxonomyterm.html)

## Usage

To include a term in a taxonomy, you must use this object in addition to the ContentTaxonomyTerm and ContentTaxonomy objects.

