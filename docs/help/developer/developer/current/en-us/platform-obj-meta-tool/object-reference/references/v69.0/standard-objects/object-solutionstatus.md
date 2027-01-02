---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cce52cd492a313bf7f8df89c7172877a86e3f8fe45236194302d764c3893153a
title: SolutionStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-solutionstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-solutionstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9a630b34eb3775d324bda546395af56402a2b825a695d787c9bb22f459fb5d9
products:
  - Salesforce Platform
---
# SolutionStatus

Represents the status of a Solution, such as Draft, Reviewed, and so on.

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

### IsDefault

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether this is the default solution status value (`true`) or not (`false`) in the picklist. Only one value can be the default value.
- **Default value:** false

### IsReviewed

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether this solution status value represents a reviewed Solution (`true`) or not (`false`). Multiple solution status values can represent a reviewed Solution.
- **Default value:** false

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Label for this solution status value. This display value is the internal label that does not get translated.

### SortOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Number used to sort this value in the solution status picklist. These numbers are not guaranteed to be sequential, as some previous solution status values might have been deleted.

## Usage

This object represents a value in the solution status picklist. The solution status picklist provides additional information about the status of a Solution, such as whether a given status value represents a reviewed or unreviewed solution. Your client application can query this object to retrieve the set of values in the solution status picklist, and then use that information while processing Solution objects to determine more information about a given solution. For example, the application could test whether a given case has been reviewed or not based on its `Status` value and the value of the `IsReviewed` property in the associated SolutionStatus record.

