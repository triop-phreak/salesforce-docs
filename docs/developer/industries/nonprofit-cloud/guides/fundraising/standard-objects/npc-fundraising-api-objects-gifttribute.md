---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f25e37dd9424b8fda20370fe8dff5e95855e51980b43d49267310d0349d26679
title: GiftTribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/standard-objects/npc-fundraising-api-objects-gifttribute.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-gifttribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf2f78b31f52d18bb6a75819689e96ad36b07b262eba2f1dceb48daa00cd1063
products:
  - Nonprofit
---

# GiftTribute

Represents the details and status of the gift tribute. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Fundraising Access license is enabled and the Fundraising User system permission is assigned to users.

## Fields

### GiftCommitmentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The gift commitment associated with this tribute.

  This field is a relationship field.

- **Relationship Name**: GiftCommitment
- **Relationship Type**: Lookup
- **Refers To**: GiftCommitment

### GiftTransactionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The gift transaction associated with this tribute.

  This field is a relationship field.

- **Relationship Name**: GiftTransaction
- **Relationship Type**: Lookup
- **Refers To**: GiftTransaction

### HonoreeContactId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The contact (person account) associated with the tribute gift transaction.

  This field is a relationship field.

- **Relationship Name**: HonoreeContact
- **Relationship Type**: Lookup
- **Refers To**: Account

### HonoreeInformation

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The additional details of the tribute recipient.

### HonoreeName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the person being honored by the tribute gift transaction.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and LastReferenceDate isn’t null, the user accessed this record or list view.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The unique, auto-numbered name of the gift tribute.

### NotificationChannel

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies how to notify the tribute notification contact should be notified.
- **Possible values**:

  - `Email`
  - `Mail`

### NotificationContactId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The contact (person account) who should be notified of the tribute gift transaction.

  This field is a relationship field.

- **Relationship Name**: NotificationContact
- **Relationship Type**: Lookup
- **Refers To**: Account

### NotificationContactName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the person who should be notified of the tribute gift transaction.

### NotificationDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the recipient was notified about the tribute.

### NotificationEmail

- **Type**: email
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The email that's used to notify a person about the tribute gift transaction.

### NotificationInfo

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The information about the person who should be notified of the tribute gift transaction.

### NotificationMessage

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The notification message that's sent for the tribute gift transaction.

### NotificationStatus

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the status of the notification sent to the tribute recipient.
- **Possible values**:

  - `Don't Send`
  - `Sent`
  - `To Be Sent`

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**:

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### TributeType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the type of tribute when a gift is given on behalf of someone else.
- **Possible values**:

  - `Honor`
  - `Memorial`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [GiftTributeChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_change_event.htm) (API Version 64.0)

  - : Change events are available for the object.

- [GiftTributeFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [GiftTributeHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [GiftTributeOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_ownersharingrule.html) (API Version 64.0)

  - : Sharing rules are available for the object.

- [GiftTributeShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.
