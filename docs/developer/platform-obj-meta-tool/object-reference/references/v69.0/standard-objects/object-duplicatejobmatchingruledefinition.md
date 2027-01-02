---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69fb7e5a3241b26b993112b73a2c1c7352bdbda0809ea3c23df2d920cbe32d54
title: DuplicateJobMatchingRuleDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-duplicatejobmatchingruledefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-duplicatejobmatchingruledefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf20491ef2152ed8161cecca5e80eb822d82e8cd913fdbfb169385b004f566b7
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

