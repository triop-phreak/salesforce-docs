---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a69f30916d467c26d7db34626122ba9122195daa3428aee751f0ba02772889d
title: AITrustAttrSetup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-aitrustattrsetup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aitrustattrsetup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 027e6a31ee6d790e2d76d105f78407dc7deaa9f6056f124007fcd0e6b92a79a3
products:
  - Salesforce Platform
---
# AITrustAttrSetup

Centralized configuration of sensitive data types within AI applications. Admins can use this object to fine tune the detection and masking of sensitive information.

## Version

Introduced in API version 60.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AttributeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** This field is a reference to a specific trust attribute. Trust attributes are the various types of personally identifiable information that the system detects and masks.
- **Relationship name:** Attribute
- **Relationship type:** masterdetail
- **Refers to:** [AITrustAttribute](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aitrustattribute.html)

### IsEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Specifies whether an attribute is enabled (`true`) or not (`false`).

### Scope

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The scope of the setting

### SourceObject

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The object, referenced by `DeveloperName`, that this setting belongs to. The `Scope` field defines the type of object.

### TrustAttribute

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** A reference to the specific trust attribute. Trust attributes are the various types of personally identifiable information that the system detects and masks.

