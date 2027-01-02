---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da140474038a33378e4a753d41120d66cf015b113eb6bc605cd5fdde48656b3c
title: ApplicationForm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/volunteer-management/standard-objects/volunteer-mgmt-api-objects-applicationform.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/volunteer-mgmt-api-objects-applicationform.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8364b6bba41bec3cd1a72b66719f18aa3d8abcd439b08add1d4f19f4f6838612
products:
  - Nonprofit
---

# ApplicationForm

Represents the high level information of a submitted application. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CompletionDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date that the application was completed.

### DueDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the application is due.

### ReferralId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The referral that's associated with the application.

  This field is a relationship field.

- **Relationship Name**: Referral
- **Refers To**: Referral

### UsageType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the usage of application.
- **Possible values**:

  - `Other`
  - `Program` This value is available from API version 65.0 and later.
  - `Volunteer`This value is available from API version 65.0 and later.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ApplicationFormChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [ApplicationFormFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ApplicationFormHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [ApplicationFormOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [ApplicationFormShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.
