---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d44551fe8baf9f6669c03347020858e407f65e23ac4c4f44161fa807d4a5982e
title: LeadStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-leadstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-leadstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1cb1bdcd3e3666b4c9f09590bb96276216a78abf8932946e69f69ebae851fb2
products:
  - Salesforce Platform
---
# LeadStatus

Represents the status of a Lead record, such as Open, Qualified, or Converted.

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

### IsConverted

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether this lead status value represents a converted lead (`true`) or not (`false`). Multiple lead status values can represent a converted lead.
- **Default value:** false

### IsDefault

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether this is the default lead status value (`true`) or not (`false`) in the picklist.
- **Default value:** false

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Label for this lead status value. This display value is the internal label that does not get translated.

### SortOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Number used to sort this value in the lead status picklist. These numbers are not guaranteed to be sequential, as some previous lead status values might have been deleted.

## Usage

This object represents a value in the lead status picklist (see [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.md)). The lead status picklist provides additional information about the status of a [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.md), such as whether a given status value represents a converted [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.md). Query this object to retrieve the set of values in the lead status picklist, and then use that information while processing [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.md) objects to determine more information about a given lead. For example, the application could test whether a given lead is converted based on its Status value and the value of the `IsConverted` property in the associated LeadStatus record.

