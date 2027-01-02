---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0219a89cf71b16a15365c01b98b90cef82de0a78c5966bb3184ba87fdccef735
title: CaseSolution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-casesolution.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-casesolution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2e23669ff3a8556efaad84f034746e9c8d0eb61322b9a8eb96d0ed41bf3d629
products:
  - Salesforce Platform
---
# CaseSolution

Represents the association between a Case and a Solution.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### CaseId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the Case associated with the Solution.

This is a relationship field.
- **Relationship name:** Case
- **Relationship type:** relationship
- **Refers to:** [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html)

### SolutionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the Solution associated with the case.

This is a relationship field.
- **Relationship name:** Solution
- **Relationship type:** relationship
- **Refers to:** [Solution](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-solution.html)

## Usage

You can't update this object via the API. If you attempt to create a record that matches an existing record, the request simply returns the existing record.

