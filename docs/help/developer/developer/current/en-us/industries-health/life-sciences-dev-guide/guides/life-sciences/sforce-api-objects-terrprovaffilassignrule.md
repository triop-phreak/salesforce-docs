---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4882d8b8cbeb150fc38d3c080d324af5e090f034c2be40b268c29ad225be7fb4
title: TerrProvAffilAssignRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-terrprovaffilassignrule.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-terrprovaffilassignrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aacd6738d9b99fa711f472e0d54edcad4843de7c57ce111ac660be5cbc463f1e
products:
  - Life Sciences
---

# TerrProvAffilAssignRule

Represents a rule for aligning the affiliated accounts to the existing set of aligned accounts, based on their role, specialty, and account type. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### AccountType

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The account type for which the assignment rule is defined.

### AffiliationRole

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the territory provider affiliation assignment rule.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the user who owns this record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ParentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The parent mapping through which the current mapping is generated.

  This field is a relationship field.

- **Relationship Name**: Parent
- **Refers To**: TerrProvAffilAssignRule

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the record in the external system.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the external system that generated the record.

### SpecialityId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The affiliation specialty which the assignment rule is defined.

  This field is a relationship field.

- **Relationship Name**: Specialty
- **Refers To**: CareSpecialty

### Territory2Id

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The territory reference for which the rule is defined.

  This field is a relationship field.

- **Relationship Name**: Territory2
- **Refers To**: Territory2

### UsageType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the type of alignment that the rule performs, such as standard provider alignment or wholesaler management.

  Available in API version 69.0 and later.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [TerrProvAffilAssignRuleChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [TerrProvAffilAssignRuleFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [TerrProvAffilAssignRuleHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [TerrProvAffilAssignRuleShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
