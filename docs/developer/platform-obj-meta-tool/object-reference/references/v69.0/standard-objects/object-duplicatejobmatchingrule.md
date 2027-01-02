---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ffa49289d768369093c493739e876bd638684cfee91f8920eb800978ba9f4a2
title: DuplicateJobMatchingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-duplicatejobmatchingrule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-duplicatejobmatchingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34e9a93feeca075899215617a6f09428eb20982667d6029c1d07003b0837b55e
products:
  - Salesforce Platform
---

# DuplicateJobMatchingRule

Represents a MatchingRule to be used with a DuplicateJob sharing the corresponding DuplicateJobMatchingRuleDefinition.

This object is available in API versions 42.0 and later.

## Version

Introduced in API version 41.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- As of Summer ’20 and later, only users with the View Setup and Configuration permission can access this object.

## Fields

### DuplicateJobId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the corresponding DuplicateJob.
- **Relationship name:** DuplicateJob
- **Relationship type:** masterdetail
- **Refers to:** [DuplicateJob](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-duplicatejob.html)

### DuplicateJobMatchRuleDefId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the matching rule defined for the corresponding DuplicateJobMatchingRuleDefinition.
- **Relationship name:** DuplicateJobMatchRuleDef
- **Relationship type:** relationship
- **Refers to:** [DuplicateJobMatchingRuleDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-duplicatejobmatchingruledefinition.html)

### MatchingRuleBooleanFilter

- **Type:** textarea
- **Properties:** Filter, Sort
- **Description:** Boolean logic of the MatchingRule for this DuplicateJobMatchingRule.

### MatchingRuleDescription

- **Type:** textarea
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Description of the matching rule for this DuplicateJobMatchingRule.

### MatchingRuleName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The name of the matching rule defined for this particular DuplicateJob invocation.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Duplicate Job Matching Rule.

