---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ccd7b42ea6ec204f04b2d8f421a42f8c97648c6a5b33ce6d18572402e1f8e2c
title: PicklistValueInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-picklistvalueinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-picklistvalueinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eaa83a82ce583aed3af171cea551ec2c0cbb57bc70e020c77d242f2a90019890
products:
  - Salesforce Platform
---
# PicklistValueInfo

Represents the active picklist values for a given picklist field.

## Version

Introduced in API version 34.0.

## Supported Calls

`describeSObjects()`, `query()`

## Fields

### DurableId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier for the field.

### EntityParticleId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Represents the picklist field to which this value is related.

### IsActive

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the picklist value is active or not.

### IsDefaultValue

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether this value is the default for the picklist field. Only one value can be the default value.

### Label

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The label for the picklist value.

### ValidFor

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A set of bits where each bit indicates a controlling value for which this picklist value is valid.

### Value

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The API name of the picklist value.

