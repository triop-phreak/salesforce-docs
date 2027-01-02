---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 729b71790f2e8cb85cf0dfb599a3d7cf35774de9de42677c6300109e02fe7248
title: SalesPlanNodeType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-salesplannodetype.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesplannodetype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb38e35e573bf94f51fbf40904b05bba9c3e1ab4f2cd6e657e82621f304a9423
products:
  - Salesforce Platform
---
# SalesPlanNodeType

Represents a node type definition within a sales plan, including its category, subtype, default target, quota-bearing status, and whether child nodes are permitted, used to structure the hierarchy and configuration of a sales planning model.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available when at least one of these requirements is met:

- Sales Planning must be enabled for the org.
- Sales Planning: Pilot access must be enabled for the org.

## Fields

### AdditionalConfiguration

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Stores additional configuration data for the node type, allowing further customization beyond the standard fields.

### Category

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Required. Categorizes the sales plan node type to group or classify it within the plan structure.

### DefaultTarget

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Default numeric target value assigned to nodes of this type when no explicit target is specified.

### Description

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Text description that explains the purpose or characteristics of the sales plan node type.

### DoesAllowChildren

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Required. Indicates whether nodes of this type can have child nodes nested beneath them in the sales plan hierarchy.
- **Default value:** false

### IsQuotaBearing

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Required. Indicates whether nodes of this type contribute to quota calculations within the sales plan.
- **Default value:** true

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. The name of the Sales Plan Node Type.

### SalesPlanId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the SalesPlan record to which this node type belongs. This is a relationship field.
- **Relationship name:** SalesPlan
- **Relationship type:** masterdetail
- **Refers to:** [SalesPlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesplan.html)

### SubType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Further classifies the sales plan node type within its category, providing a more granular classification of the node's role or behavior.

