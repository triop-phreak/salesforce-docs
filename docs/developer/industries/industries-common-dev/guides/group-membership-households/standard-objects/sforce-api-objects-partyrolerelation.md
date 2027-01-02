---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3080c12a154ff438f368d031d4583570c52917914c4a846542b3e27cdd2f7c20
title: PartyRoleRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/group-membership-households/standard-objects/sforce-api-objects-partyrolerelation.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-partyrolerelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c44ea41ec853211178a128d2fc77831dd0ad692fb11599015e4d12fd0e1a2c9e
products:
  - Industry Solutions
---

# PartyRoleRelation

Represents information about the type of relationship between the participants. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (`LastReferencedDate`) and not viewed.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: Name of the party role relationship.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner of this object.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### RelatedInverseRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The record that specifies the inverse relationship between the roles.

  This field is a relationship field.

- **Relationship Name**: RelatedInverseRecord
- **Relationship Type**: Lookup
- **Refers To**: PartyRoleRelation

### RelatedRoleName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The role that's related to another role in the relationship.

### RelationshipObjectName

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The object that's associated with the relationship.
- **Default value**: `Account_Account_Relationship`
- **Possible values**:

  - `Account_Account_Relationship`—Account Account Relationship
  - `Contact_Contact_Relationship`—Contact Contact Relationship

### RoleName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The name of the role in the relationship.

### ShouldCreaInversRoleAuto

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether a role record should be created automatically for the relationship (true) or not (false).
- **Default value**: `false`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PartyRoleRelationChangeEvent](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md) (API Version 63.0)

  - : Change events are available for the object.

- [PartyRoleRelationFeed](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [PartyRoleRelationHistory](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for the object.

- [PartyRoleRelationOwnerSharingRule](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [PartyRoleRelationShare](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
