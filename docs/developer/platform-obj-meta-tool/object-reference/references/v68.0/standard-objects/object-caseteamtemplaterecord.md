---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76c98ae3e06355282b771f5881b84c786bc59117779361f5a820eb543c93c247
title: CaseTeamTemplateRecord
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-caseteamtemplaterecord.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-caseteamtemplaterecord.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d3403f839d90759caefa68d2d2599ad8245c40ed0711fe3da9d852aa03f68e7
products:
  - Salesforce Platform
---

# CaseTeamTemplateRecord

The CaseTeamTemplateRecord object is a linking object between the Case and CaseTeamTemplate objects. To assign a predefined case team to a case (customer inquiry), create a CaseTeamTemplateRecord record and point the `ParentId` to the case and the `TeamTemplateId` to the predefined case team.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- As of Spring ’20 and later, only users with read access to the Case object can access this object.

## Fields

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the case with which the case team template record is associated.

This is a relationship field.
- **Relationship name:** Parent
- **Relationship type:** relationship
- **Refers to:** [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html)

### TeamTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the predefined case team with which the case team template record is associated.

This is a relationship field.
- **Relationship name:** TeamTemplate
- **Relationship type:** relationship
- **Refers to:** [CaseTeamTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-caseteamtemplate.html)

