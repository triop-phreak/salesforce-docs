---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21e20cf20965a483644e738d428e0c3abea2d3ee44c3e1e502b6085bc2726ea4
title: OutgoingEmailRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-outgoingemailrelation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-outgoingemailrelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa795161c5334894e699ff26d67c346092c7d71837485935e73451ed2d253d85
products:
  - Salesforce Platform
---
# OutgoingEmailRelation

For internal use only.

## Version

Introduced in API version 39.0.

## Supported Calls

`create()`, `describeSObjects()`

## Fields

### ExternalId

- **Type:** id
- **Properties:** Create, Filter, Group, Nillable, Sort

### OutgoingEmailId

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort

### RelationAddress

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort

### RelationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Relationship name:** Relation
- **Relationship type:** polymorphic
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

