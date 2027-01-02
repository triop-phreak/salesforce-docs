---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4327db5b7d2530ba65bab47131d6a860a1d70ae1ee0589e418969f4f454da3bf
title: LifeSciMobileMetadataRecord
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifescimobilemetadatarecord.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifescimobilemetadatarecord.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf10dd41200e508253f8186b4c3682df70a213e691251d95fc3150e004ac8c32
products:
  - Life Sciences
---

# LifeSciMobileMetadataRecord

Represents the metadata created for the mobile application. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApplicationVersionName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the version name for the mobile application.

### ApplicationVersionNumber

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the version number for the mobile application.

### ErrorLog

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Stores the error log.

### IntegrationErrorCode

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the error code that occurs while intergation.

### IntegrationErrorMessage

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the error message that occurs while intergation.

### IntegrationStatus

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Represents the status of the integration.
- **Default value**: `New`
- **Possible values**:

  - `Error`
  - `New`
  - `Ok`
  - `Pending`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### MetadataDocumentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the content document associated with the metadata.

  This field is a relationship field.

- **Relationship Name**: MetadataDocument
- **Refers To**: ContentDocument

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the metadata.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: This field is a polymorphic relationship field.
- **Relationship Name**: Owner
- **Refers To**: Group, User

### ParentMobileMetadataRecId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Name of the parent metadata.

  This field is a relationship field.

- **Relationship Name**: ParentMobileMetadataRec
- **Refers To**: LifeSciMobileMetadataRecord

### ProfileId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the profile associated with metadata.

  This field is a relationship field.

- **Relationship Name**: Profile
- **Refers To**: Profile

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: Identifier of the record in the source system.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Name of the system from which data is loaded into the object.

### Status

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Represents the status of metadata.
- **Default value**: `New`
- **Possible values**:

  - `Active`
  - `InProgress`
  - `Inactive`
  - `Loading`
  - `New`
  - `Processing`
  - `Published`
  - `Queued`
  - `Validating`
  - `Validated`

### UpdateAvailableAlertDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the alert date to update the metadata.

### UpdateDueDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the due date to update the metadata.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [LifeSciMobileMetadataRecordFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [LifeSciMobileMetadataRecordHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [LifeSciMobileMetadataRecordShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
