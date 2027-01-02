---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a40c36857d31b44d24e872b351f1800ffeadd1a0991d7ddd8af60743ea44f36
title: WorkCoaching
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/retired-objects/object-workcoaching.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/retired-objects/object-workcoaching.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ab00bf054644085933a5ef0013f9796f790bf5f11faba220c1f0cc223baf406
products:
  - Salesforce Platform
---

# WorkCoaching

Represents a single coaching relationship between two users. One of the users is defined as the coach and the other is defined as a coachee. WorkCoaching is feed-enabled, so there's a private feed available to the coach and coachee.

**important:** The original WDC (legacy Work.com) feature is retired. This object remains in the API but is unavailable to most orgs. For more information, see [Phased WDC (legacy Work.com) Feature Retirement](https://help.salesforce.com/s/articleView?id=000356306&type=1).

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CoachId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. The coach in this 1:1 coaching relationship.

### CoachedId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. The user being coached in this 1:1 coaching relationship.

### IsInactive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the coaching relationship is inactive (`true`) or not (`false`).

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp that indicates when the current user last viewed a record that is related to this coaching relationship.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp that indicates when the current user last viewed this coaching relationship. If this value is null, this record might have been only referenced (`LastReferencedDate`) and not viewed.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: **Required**. The record’s name. Max length is 255 characters.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the contact who owns the WorkCoaching record.

## Associated Objects

This object has these associated objects. Unless noted, they are available in the same API version as this object.

- [WorkCoachingFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)
- [WorkCoachingHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

  **important:** The original WDC feature is unavailable as of Spring '22. This object isn't available as of API version 54.0. For more information, see [Phased WDC (legacy Work.com) Feature Retirement](https://help.salesforce.com/s/articleView?id=000356306&type=1).

- [WorkCoachingOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

  **important:** The original WDC feature is unavailable as of Spring '22. This object isn't available as of API version 54.0. For more information, see [Phased WDC (legacy Work.com) Feature Retirement](https://help.salesforce.com/s/articleView?id=000356306&type=1).

- [WorkCoachingShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)
