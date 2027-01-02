---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad08b67bbc14cb30fca2b15008d8456ccad5354d795e8c6445cab9117ca5fca3
title: DuplicateJobMatchingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-duplicatejobmatchingrule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-duplicatejobmatchingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88b0d2e2df68d05acd189076e93b781ffde3456bc420c4026de335af32daafc6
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

