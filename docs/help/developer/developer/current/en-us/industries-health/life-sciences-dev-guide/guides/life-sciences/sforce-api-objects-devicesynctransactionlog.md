---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a71be6dd187ee07903181c3a47dc10291b76a7ac44a27445990fe3facd61eb80
title: DeviceSyncTransactionLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-devicesynctransactionlog.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-devicesynctransactionlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ae8575d4d28f91b4d2b4144e15153676824139f08a4a3655b7f36cf061e2b32
products:
  - Life Sciences
---

# DeviceSyncTransactionLog

Represents a log with information about the synchronized data from a mobile device. This object is available in API version 65.0 and later.

{% include "../../../shared/partials/resource-disclaimers-apis.md" %}

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### DeviceGenRecordIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the record associated with the log entry.

### DeviceSyncTransactionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Required. The device sync transaction associated with the log.

  This field is a relationship field.

- **Relationship Name**: DeviceSyncTransaction
- **Relationship Type**: Master-detail
- **Refers To**: DeviceSyncTransaction (the master object)

### ExceptionCode

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The error code if the sync process encountered an error.

### ExceptionLocation

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The device sync transaction record associated with the log entry.

### ExceptionLog

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The raw log data.

### ExceptionType

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The type of error associated with a log entry.

### FieldName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The field associated with a log entry.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### LogType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Required. The type of log.
- **Possible values**:

  - `Error`

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the device sync transaction log record.

### ObjectName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The type of object associated with the log.

### SyncStatus

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The sync status.
- **Possible values**:

  - `Error`
  - `New`
  - `Ok`
  - `Pending`

### Value

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The data item associated with the log entry.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [DeviceSyncTransactionLogFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [DeviceSyncTransactionLogHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
