---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd5b30132b8e52ef986a5d9578917f1ca57cb7bdbacabb8483645fa0622322f0
title: AppAlertUserResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-appalertuserresponse.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-appalertuserresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 245c23334a658ef75cfdfe14e0a75387949db64e6af2f9dbe3263a526ac3acf8
products:
  - Life Sciences
---

# AppAlertUserResponse

Represents the user action for an alert. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AlertReferenceRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The app alert or record alert that's associated with the alert user action.

  This field is a polymorphic relationship field.

- **Relationship Name**: AlertReferenceRecord
- **Refers To**: AppAlert, RecordAlert

### DismissalReason

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The reason why the user dismissed the alert.

### IsAlertRead

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the user read the alert or not.
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the app alert user response.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the owner of this app alert user response record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### UserAction

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the action performed by the user on the alert.
- **Possible values**:

  - `Dismissed`
  - `Resolved`

### UserId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The user who acted upon the alert.

  This field is a relationship field.

- **Relationship Name**: User
- **Refers To**: User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AppAlertUserResponseChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [AppAlertUserResponseFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [AppAlertUserResponseHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [AppAlertUserResponseShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
