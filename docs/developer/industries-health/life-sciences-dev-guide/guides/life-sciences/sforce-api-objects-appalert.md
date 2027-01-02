---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 689b006b5f437fa685f31d5fcfbd1a70eafd07e059b0c7dfd890a0d521c450ba
title: AppAlert
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-appalert.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-appalert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50c5ac6e09909256db5ccecc960a15d4204a7216987117493c188b117da15749
products:
  - Life Sciences
---

# AppAlert

Represents an alert message at the object, tab, or global level. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdditionalMessage

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The additional details of the message that are communicated in the app alert. This field contains information such as the tag, alert action, URL, or color.

### DisplayContextName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The context name related to the app alert display. Possible values are the object name or API name of the tab.

### DisplayContextType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the context type related to the app alert display.
- **Possible values**:

  - `Global`
  - `Object`
  - `Tab`

### EffectiveDate

- **Type**: dateTime
- **Properties**: Create, Filter, Sort, Update
- **Description**: The date and time that the alert becomes active.

### ImageURL

- **Type**: url
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Indicates whether the app alert is silent or not.
- **Default value**: `false`

### IsSilent

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the app alert is silent or not.
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

### Message

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The message communicated in the app alert.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the app alert.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the owner of this app alert record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### SnoozeUntilDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The date until which the alert is snoozed.

### Source

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The source of the app alert.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Filter, Group, idLookup, Nillable, Sort
- **Description**: The identifier of the record in the source system.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the system from which data is loaded into this object.

### Subject

- **Type**: textarea
- **Properties**: Create, Update
- **Description**: The subject of the app alert.

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the type of app alert.
- **Possible values**:

  - `GuidedAction`
  - `Notification`
  - `Recommendation`
  - `Announcement`

### ValidUntilDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time when the alert becomes invalid.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AppAlertChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [AppAlertFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [AppAlertHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [AppAlertShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
