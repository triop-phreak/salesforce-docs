---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a577dfe75de5c152f0905cbd78a005f870450a584a63ab58fd9f5ad0a14c513
title: Transaction Management Fields on Order Item Relationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/standard-objects/quote-and-order-capture-fields-on-order-item-relationship.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/quote-and-order-capture-fields-on-order-item-relationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f835928975fd689d0795d7d1a5c4622d3ee3788381629e482e85102bd96ca41a
products:
  - Revenue Cloud
---

# Transaction Management Fields on Order Item Relationship

Standard and custom fields extend the standard Order Item Relationship object for use in Transaction Management. This object is available in API version 58.0 and later.

## Special Access Rules

To view these fields, you must have the Revenue Cloud Advanced license. See [Order Item Relationship](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitemrelationship.htm) for fields on the platform object.

## Fields

### ProductRelatedComponentId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** The ID of the product that is included in a product bundle, a set, or a product and an add-on.

This field is a relationship field.

**Relationship Name:** ProductRelatedComponent

**Relationship Type:** Lookup

**Refers To:** ProductRelatedComponent

