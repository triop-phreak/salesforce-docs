---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8e7b7b71029351a89f6cb561ce24aa77e0a414cd88469329a2bfa4ea1364f5b
title: PartyWealthSrcRelaRecord
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-partywealthsrcrelarecord.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-partywealthsrcrelarecord.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ccf34aa715493db4e1018950da20483e123f75ffb593fe061903f5218b69cb3
products:
  - Financial Services
---

# PartyWealthSrcRelaRecord

Represents a junction between a party wealth source and a related record. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ContributionPct

- **Type**: percent
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The percentage contribution of this source of wealth to the related income or asset.

### EndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the wealth source stopped contributing to the related income or asset.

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
- **Description**: A unique number that represents the party wealth source related record.

### Notes

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Additional notes describing how the wealth source contributes to the related income or asset.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the user who owns the record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### PartyWealthSourceId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The party wealth source that contributed to this income or asset.

  This field is a relationship field.

- **Relationship Name**: PartyWealthSource
- **Refers To**: PartyWealthSource

### RelatedRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The party income, party financial asset, or party wealth source created as a result of this wealth source.

  This field is a polymorphic relationship field.

- **Relationship Name**: RelatedRecord
- **Refers To**: PartyFinancialAsset, PartyIncome, PartyWealthSource

### RelationshipType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Specifies the direction of the relationship between the wealth source and the related income, asset, or wealth source.

### StartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the wealth source began contributing to the related income or asset.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Specifies the status of the wealth contribution relationship.
