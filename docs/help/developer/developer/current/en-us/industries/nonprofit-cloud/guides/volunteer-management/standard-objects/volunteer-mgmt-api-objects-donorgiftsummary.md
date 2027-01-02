---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb6e055e93a1b629873525ccea59294243d51e7d947405d1dbd0eae365046ff9
title: DonorGiftSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/volunteer-management/standard-objects/volunteer-mgmt-api-objects-donorgiftsummary.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/volunteer-mgmt-api-objects-donorgiftsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44a63ece5c1ed66184960bcf529c69c0421774593a2f9f84325965894f991a2a
products:
  - Nonprofit
---

# DonorGiftSummary

Represents gift summaries for accounts and contacts. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the VolunteerManagementPsl permission set license is enabled and the Manage Volunteer Data permission is assigned to users.

## Fields

### FirstVolunJobPstnAsgntDt

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date of the contact's first volunteer shift. Data Processing Engine finds the first job position assignment that's related to a volunteer initiative and calculates the value. You can schedule this calculation to run regularly.

### LastVolunJobPstnAsgntDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date of the contact's last volunteer shift. Data Processing Engine calculates this value by finding the most recent job position assignment that is related to a volunteer initiative. You can schedule this calculation to run on a regular basis.

### TotalVolunJobPstnAsgnCnt

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of times a contact has volunteered, which is the number of job position assignments related to volunteer initiatives. The Data Processing Engine adds the assignments and calculates the value. You can schedule this calculation to run regularly.

### TotalVolunteerHours

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total hours a contact volunteered. The Data Processing Engine adds the hours from job position assignments related to volunteer initiatives and calculates the value. You can schedule this calculation to run regularly.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [>DonorGiftSummaryChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [DonorGiftSummaryFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [DonorGiftSummaryHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [DonorGiftSummaryOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [DonorGiftSummaryShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.
