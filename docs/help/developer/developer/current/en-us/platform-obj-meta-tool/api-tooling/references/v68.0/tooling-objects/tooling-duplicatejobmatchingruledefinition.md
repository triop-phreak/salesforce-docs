---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fede5678e2df3ca4f01991d7841b6f69b4d51c97fea78ef0b528ba430a8ea277
title: DuplicateJobMatchingRuleDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-duplicatejobmatchingruledefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-duplicatejobmatchingruledefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aae4fb6fedc2d0675f39ce29859a92a63421adfd17501730ac624af3713fac24
products:
  - Salesforce Platform
---
# DuplicateJobMatchingRuleDefinition

Setup object specifying a MatchingRule to use with DuplicateJob instances that share a DuplicateJobDefinition.

## Version

Introduced in API version 41.0.

## Supported SOAP API Calls

`create()`, `describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`GET`, `HEAD`, `POST`, `Query`

## Fields

### DuplicateJobDefinitionId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the duplicate job definition.
- **Relationship name:** DuplicateJobDefinition
- **Relationship type:** masterdetail
- **Refers to:** [DuplicateJobDefinition](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-duplicatejobdefinition.html)

### MatchingRuleId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the matching rule specified for a duplicate job.
- **Relationship name:** MatchingRule
- **Relationship type:** relationship
- **Refers to:** [MatchingRule](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-matchingrule.html)

