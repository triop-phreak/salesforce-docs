---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49d6d7f080ef09e986257e49eb546678c12c8e5c8ee1461749129c8941596a68
title: CaseSolution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-casesolution.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-casesolution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1301ed0939400fe060e4e7ff7b39b9c3afa3587ba2ab1f49a1bbe24ab14e7e12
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

