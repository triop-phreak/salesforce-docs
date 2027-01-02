---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c25d0944a054a0f210f50b8d54e739a6efa4f88594838ffcec08b9710e92234
title: ApexCodeCoverageAggregate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-apexcodecoverageaggregate.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexcodecoverageaggregate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2275d083ec6abd18cd450bebff1b7c61ed5cc7ba1c8801dae40dec10cd2bb5c9
products:
  - Salesforce Platform
---
# ApexCodeCoverageAggregate

Represents aggregate code coverage test results for an Apex class or trigger.

## Version

Introduced in API version 29.0.

## Supported SOAP API Calls

`delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `Query`

## Special Access Rules
- In API version 49.0 and later, users must have the View Setup and Configuration permission to access this object.

## Fields

### ApexClassOrTriggerId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Sort, Update
- **Relationship name:** ApexClassOrTrigger
- **Relationship type:** polymorphic
- **Refers to:** [ApexClass](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexclass.html), [ApexTrigger](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apextrigger.html)

### Coverage

- **Type:** complexvalue
- **Required:** No
- **Properties:** Nillable
- **Description:** Two lists of integers. The first is the covered lines, and the second is the list of uncovered lines. If a line is missing from both lists, the line isn’t executable and doesn’t require coverage.

Coverage includes the following fields:

- `coveredLines`
- `namespace`
- `uncoveredLines`

### CoverageLastModifiedDate

- **Type:** datetime
- **Required:** No
- **Properties:** Filter, Nillable, Sort, Update

### NumLinesCovered

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The number of covered lines.

### NumLinesUncovered

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The number of uncovered lines.

## Usage

To query for aggregate code coverage, specify an Apex test class. The returned JSON or XML object will contain two lists of integers: one for covered and one for uncovered lines. For examples, see [ApexCodeCoverage](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexcodecoverage.md).

