---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90b33edc5185e186fea1c006598d0c8ffd48c3da1c644b7ad83d82dc50988780
title: PersonName
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/fhir-r4-objects/hc-r4-api-objects-personname.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-r4-api-objects-personname.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca2752ae28b5cae2312822a72c9ea4d715666c1803d5da86053aebb68c7ca703
products:
  - Health
---

# PersonName

Represents detailed information about a person’s name. This object is available in API version 51.0 and later.

{% include "../../../../shared/partials/resource-disclaimers-apis.md" %}

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### EffectiveDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date from when the name is in effect.

### EndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date from when the name is no longer in use.

### FirstName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The first name of the person.

### FullName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The combination of the first and last names of the person.

### IsPrimary

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the name is the person’s primary name.

### LastName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The person’s last name. In case the person’s name has more than just a first name and a last name, this field stores the combination of all names except the first name.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The date and time when the record was last referenced.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The date and time when the record was last viewed.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The system-generated name of the PersonName record.

### NameUsageType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the usage context of the name.
- **Possible values**:

  - `Anonymous`
  - `Maiden`
  - `Nickname`
  - `Official`
  - `Old`
  - `Temp`
  - `Usual`

### OwnerId

- **Type**: Reference
- **Properties**: Create, Defaulted on Create, Filter, Group, Sort, Update
- **Description**: The owner of the record.
- **Referenced Objects**:

  - User
  - Group

### ParentRecordId

- **Type**: Polymorphic master-detail reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: References the person the name belongs to.
- **Referenced Objects**:

  - Account
  - Contact

### Prefix

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The prefix of the person’s name.

### SourceSystem

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The source system from where the PersonName record was brought into Health Cloud.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The identifier of the person name record in its source system.

### SourceSystemModified

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time when the person name record was last modified in its source system.

### Suffix

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The suffix of the person’s name.

## Usage

PersonName is a data type-like object that’s associated to different objects representing people. The names and name-related information of a person are associated to them by referencing their account, contact, or person account records using the `ParentRecordId` field on `PersonName`.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PersonNameFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [PersonNameHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [PersonNameOwnerSharingRule](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [PersonNameShare](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.

- [PersonNameChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/sforce-api-associated-objects-change-event.md) (API version 61.0)

  - : Change events are available for the object.

## Additional information

◊
