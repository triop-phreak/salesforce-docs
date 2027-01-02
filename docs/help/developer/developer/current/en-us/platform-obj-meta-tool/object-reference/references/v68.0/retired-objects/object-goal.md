---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22252d6b751935cdf5ca75208e3a785456e75c5047ff6e42d7ef662d71e80407
title: Goal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/retired-objects/object-goal.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/retired-objects/object-goal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8d3e965361e1011a4f6aa64a2439a82771a07888b9d5367ccf0d23942c9c263
products:
  - Salesforce Platform
---

# Goal

The Goal object represents the components of a goal such as its name, description, and status.

**important:** The original WDC (legacy Work.com) feature is retired. This object remains in the API but is unavailable to most orgs. For more information, see [Phased WDC (legacy Work.com) Feature Retirement](https://help.salesforce.com/s/articleView?id=000356306&type=1).

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CompletionDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The completion date of the goal.

### Description

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The description of the goal. The maximum length is 65,535 characters.

### DueDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date the goal is due.

### ImageUrl

- **Type**: url
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The URL for the goal image. The image must be stored in Documents and set as externally available. Applicable only to Goal objects of Type: Goal.

### IsKeyCompanyGoal

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the goal is a key company goal.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp that indicates when a user last viewed a record that is related to this goal.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp that indicates when a user last viewed this goal. If this value is null, this record might have been only referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The name of the goal. The maximum length is 255 characters.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the user who owns the goal.

### Progress

- **Type**: percent
- **Properties**: Filter, Nillable, Sort
- **Description**: The progress of the goal measured as a percentage.

### StartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The start date of the goal.

### Status

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The status of the goal.
- **Possible values**:

  - Draft
  - Published
  - Completed
  - Canceled
  - Not Completed

## Associated Objects

This object has these associated objects. Unless noted, they are available in the same API version as this object.

- [GoalFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)
- [GoalHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)
- [GoalOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

  **important:** The original WDC feature is unavailable as of Spring '22. This object isn't available as of API version 54.0. For more information, see Phased WDC (legacy Work.com) Feature Retirement.

- [GoalShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)
