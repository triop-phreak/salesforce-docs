---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac00d7bc65b41d3decf4e8bb243ea9b55e3425f2c29a3671bdbf2b55dccce287
title: DuplicateJobMatchingRuleDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-duplicatejobmatchingruledefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-duplicatejobmatchingruledefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e146775dc645cd4fadfa3cea6ebd6bb638a9eb13379f2482ee800a6c1faabef
products:
  - Salesforce Platform
---
# DuplicateJobMatchingRuleDefinition

Setup object specifying a MatchingRule to use with DuplicateJob instances that share a DuplicateJobDefinition.

This object is available in API versions 42.0 and later.

## Version

Introduced in API version 41.0.

## Supported Calls

`describeSObjects()`, `query()`, `search()`

## Special Access Rules
- As of Summer ’20 and later, only users with the View Setup and Configuration permission can access this object.

## Fields

### DuplicateJobDefinitionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of DuplicateJobDefinition (master) for this DuplicateJobMatchingRuleDefinition (detail).
- **Relationship name:** DuplicateJobDefinition
- **Relationship type:** masterdetail
- **Refers to:** [DuplicateJobDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-duplicatejobdefinition.html)

### MatchingRuleId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the MatchingRule to be used with this DuplicateJobMatchingRuleDefinition.
- **Relationship name:** MatchingRule
- **Relationship type:** relationship
- **Refers to:** [MatchingRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-matchingrule.html)

### ObjectMappingId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** ObjectMapping
- **Relationship type:** relationship
- **Refers to:** ObjectMapping

