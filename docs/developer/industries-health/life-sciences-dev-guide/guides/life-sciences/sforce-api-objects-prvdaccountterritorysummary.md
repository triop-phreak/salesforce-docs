---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f44e2db523a4f5d77048c198197b470e5f53832cdc519ae3e6194b5355dbd773
title: PrvdAccountTerritorySummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-prvdaccountterritorysummary.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-prvdaccountterritorysummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b996523739b97f3c3ab439966c8318e1d385056faef71df3887ef924d8f5e5f
products:
  - Life Sciences
---

# PrvdAccountTerritorySummary

Represents the summaries generated for a provider account for the terrories it is aligned to. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Account for which the summary is generated.

  This field is a relationship field.

- **Relationship Name**: Account
- **Refers To**: Account

### ChangeInfoSummaryDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Date and time at which change information summary is generated.

### ChangeInfoSummaryHistory

- **Type**: textarea
- **Properties**: Nillable
- **Description**: History of latest change history summaries.

### ChangeInformationHash

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Hash of the change information for which summary is generated.

### ChangeInformationSummary

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Summary of the change information of the account since the user's last interaction.

### KeyInfoSummaryDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Date and time at which key information summary is generated.

### KeyInfoSummaryHistory

- **Type**: textarea
- **Properties**: Nillable
- **Description**: History of latest Key info summaries.

### KeyInformationHash

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Hash of the key information for which the summary is generated.

### KeyInformationSummary

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Summary of the key information of the account.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last referenced a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record may have been referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: Name of the provider account territory summary.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the user who owns this record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: ID of the record in the external system.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Name of the external system that generated the record.

### Territory2Id

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Territory of the account for which the summary is generated.

  This field is a relationship field.

- **Relationship Name**: Territory2
- **Refers To**: Territory2

### UserId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: Context of the user for which the account summary is generated.

  This field is a relationship field.

- **Relationship Name**: User
- **Refers To**: User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PrvdAccountTerritorySummaryChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [PrvdAccountTerritorySummaryFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [PrvdAccountTerritorySummaryHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [PrvdAccountTerritorySummaryOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [PrvdAccountTerritorySummaryShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
