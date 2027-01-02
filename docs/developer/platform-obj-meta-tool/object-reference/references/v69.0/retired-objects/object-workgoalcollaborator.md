---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de60359274c89a1b4e9f4160ab017b8a76fea8f08a0a932e380dd2d67c0a37d8
title: WorkGoalCollaborator
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/retired-objects/object-workgoalcollaborator.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/retired-objects/object-workgoalcollaborator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd847983fd9211ebca9c55ad227c92d2ada1ddd3d4866116c7e27f973e8e67ac
products:
  - Salesforce Platform
---

# WorkGoalCollaborator

Represents collaborators on a WorkGoal object. This doesn’t include WorkGoal followers, which is handled by Chatter Feed Follow functionality. This object has been deprecated as of API version 35.0. Use the [Goal](https://developer.salesforce.com/docs/platform/object-reference/references/retired-objects/object-goal.md) object to query information about WDC goals.

**important:** The original WDC (legacy Work.com) feature is retired. This object remains in the API but is unavailable to most orgs. For more information, see [Phased WDC (legacy Work.com) Feature Retirement](https://help.salesforce.com/s/articleView?id=000356306&type=1).

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### InvitationDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date that a user was invited to become a collaborator (nill if the user was not invited).

### State

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Indicates the state of the collaborating user. Whether the user has not responded, joined, or declined collaboration.
- **Possible values**:

  - PendingResponse: a user who was invited to collaborate but hasn’t joined or declined
  - Joined: a user who is collaborating on a goal (joined/commit)
  - Declined: a user who declined to collaborate on a goal

### UserId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The collaborating user.

### WorkGoalId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The WorkGoal object that this collaborator is a part of.

## Associated Objects

This object has these associated objects. Unless noted, they are available in the same API version as this object.

- [WorkGoalCollaboratorHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

  **important:** The original WDC feature is unavailable as of Spring '22. This object isn't available as of API version 54.0. For more information, see [Phased WDC (legacy Work.com) Feature Retirement](https://help.salesforce.com/s/articleView?id=000356306&type=1).
