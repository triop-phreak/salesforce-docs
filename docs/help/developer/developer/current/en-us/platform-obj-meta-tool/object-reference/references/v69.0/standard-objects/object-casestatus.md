---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61f06178093a4a0b4a05b843d70464540046311973ddbd129cd0c4978d99a42c
title: CaseStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-casestatus.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-casestatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10e3dccbcea917422780c0cc7b5844db95a100c0b2dae634c10a646e04748255
products:
  - Salesforce Platform
---

# CaseStatus

Represents the status of a Case, such as New, On Hold, or In Process.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. Because changing terms in our code can break current implementations, we maintained this object’s name.

## Version

Introduced in API version 3.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### ApiName

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Introduced:** API version 36.0
- **Description:** Uniquely identifies a picklist value so it can be retrieved without using an id or primary label.

### IsClosed

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether this case status value represents a closed Case (`true`) or not (`false`). Multiple case status values can represent a closed Case.
- **Default value:** false

### IsDefault

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether this is the default case status value (`true`) or not (`false`) in the picklist.
- **Default value:** false

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Label for this case status value. This display value is the internal label that does not get translated.

### SortOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Number used to sort this value in the case status picklist. These numbers are not guaranteed to be sequential, as some previous case status values might have been deleted.

## Usage

This object represents a value in the case status picklist. The case status picklist provides additional information about the status of a Case, such as whether a given `Status` value represents an open or closed case. Query the CaseStatus object to retrieve the set of values in the case status picklist, and then use that information while processing Case records to determine more information about a given case. For example, the application could test whether a given case is open or closed based on its `Status` value and the value of the `IsClosed` property in the associated CaseStatus object.

