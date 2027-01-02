---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ebb5415b6b7735173b09b0ba7ce59c42ff6fe3556dcfa70ec9d7c2a1ec07ac85
title: TimePeriod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/outcome-management/object-reference/outcome-management-apis-timeperiod.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/outcome-management-apis-timeperiod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18a940ce02a1a436168f07fde4289bdc82d3b6ef69f14435861723ff7adc1e6d
products:
  - Nonprofit
---

# TimePeriod

Represents the time period that's used to calculate the indicator performance and result. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

- This object is available in products that include the Outcome Management license where Outcome Management is enabled and the Manage Outcomes system permission is assigned to users.
- This object is available in Net Zero Cloud with a Growth license where the Manage Environmental, Social, and Governance Programs system permission is assigned to users.

## Fields

### EndDate

- **Type**: dateTime
- **Properties**: Create, Filter, Sort, Update
- **Description**: The end date and time of the time period.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: Date and time when a user last referenced this time period.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: Date and time when a user last viewed this time period.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the time period.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the user who owns the time period.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### StartDate

- **Type**: dateTime
- **Properties**: Create, Filter, Sort, Update
- **Description**: The start date and time of the time period.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [TimePeriodFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [TimePeriodHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [TimePeriodOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [TimePeriodShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
