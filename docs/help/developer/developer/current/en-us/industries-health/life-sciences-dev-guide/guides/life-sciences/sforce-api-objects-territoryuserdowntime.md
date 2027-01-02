---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8407fca3252e6c55613560410acdd6f038aceafca595c2cd4e26ef249471cf29
title: TerritoryUserDowntime
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-territoryuserdowntime.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-territoryuserdowntime.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54360a70119070cf1263185e83ccfd46d6be81e3d3387768c7fb8b3a10a7002d
products:
  - Life Sciences
---

# TerritoryUserDowntime

Defines the blocks of time during normal business hours for various types of reasons when sales representatives are out of their territories. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### DowntimeCategory

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Stores the category of a territory user's downtime, such as holiday, training, or vacation.

### DowntimeType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Stores the type of territory user downtime.
- **Possible values**:

  - `CivicActivity`—Civic Activity
  - `Disciplinary`
  - `Holiday`
  - `PersonalAbsence`—Personal Absence
  - `Training`
  - `Unexcused`
  - `Vacation`

### EndDate

- **Type**: dateTime
- **Properties**: Create, Filter, Sort, Update
- **Description**: Stores the end date and time of the territory user downtime.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

  If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: Territory user downtime name.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner or creator of this object.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### SlotType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Stores the selected slot for territory user downtime.
- **Possible values**:

  - `Afternoon`
  - `AllDay`
  - `Evening`
  - `Morning`

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The ID of the record in the external source system for data integrations.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the external source system from which the record was imported.

### StartDate

- **Type**: dateTime
- **Properties**: Create, Filter, Sort, Update
- **Description**: Stores the start date and time of the territory user downtime.

### TerritoryId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Stores the sales representative's territory for the downtime.

  This field is a relationship field.

- **Relationship Name**: Territory
- **Refers To**: Territory2

### UserId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The user who logs the territory user downtime event.

  This field is a relationship field.

- **Relationship Name**: User
- **Refers To**: User

