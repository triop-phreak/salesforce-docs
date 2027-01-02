---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f48d576867833fab994bdd4db4512b6eab896e18aad5650b8d9686f73d2e7ca
title: ExtlRecShrPcklstOptn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-extlrecshrpcklstoptn.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extlrecshrpcklstoptn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7aa91c07b5269fe230cc6d62d9f01f32ebb9c80cb62da0036d090f3e5b37e69c
products:
  - Salesforce Platform
---
# ExtlRecShrPcklstOptn

Represents a picklist option of an external record share picklist field shared between a partner and vendor for Partner Connect.

## Version

Introduced in API version 61.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To see this object, enable Partner Connect or Partner Connect for Vendors. See [Set Up Partner Connect as a Partner](https://help.salesforce.com/s/articleView?id=slack.prm_pc_setup_partner_parent.htm&type=5) and [Set Up Partner Connect as a Vendor](https://help.salesforce.com/s/articleView?id=slack.prm_pc_setup_vendor_parent.htm&type=5) in Salesforce Help.

## Fields

### ExtlRecShrFieldId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the associated external record share field of type picklist.

This field is a relationship field.
- **Relationship name:** ExtlRecShrField
- **Relationship type:** relationship
- **Refers to:** [ExtlRecShrField](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extlrecshrfield.html)

### IsDefaultOption

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether this picklist option is set as the default option (`true`) or not (`false`).

The default value is `false`.
- **Default value:** false

### SharedOptionLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Label of the picklist option.

### SharedOptionValue

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Value of the picklist option.

