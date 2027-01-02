---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93de29d1c9276d3b189f0ec02990a655bd0ea599f6ed02c1407f80545bf8a9fa
title: UserMembershipSharingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-usermembershipsharingrule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-usermembershipsharingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79b5c2e5c013c9a5936d6dd8874b76e125113cd88f2c1f8cec9f707162775f54
products:
  - Salesforce Platform
---
# UserMembershipSharingRule

Represents the rules for sharing user records from a source group to a target group. A user record contains details about a user. Users who are members of the source group can be shared with members of the target group. The source and target groups can be based on roles, portal roles, public groups, or territories.

## Version

Introduced in API version 26.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`

## Special Access Rules
- As of Spring ’20 and later, only users with the View Setup and Configuration permission can access this object, and only users with the Manage Sharing permission can edit this object.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 29.0
- **Description:** A description of the sharing rule. Maximum size is 1000 characters.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 24.0
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization. Corresponds to **Rule Name** in the user interface.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

### GroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID representing the source group.
- **Relationship name:** Group
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Introduced:** API version 24.0
- **Description:** Label of the sharing rule as it appears in the user interface. Limited to 80 characters. Corresponds to **Label** on the user interface.

### OptionsIncludeHVUOwnedRecords

- **Type:** boolean

### OptionsIncludeRecordsOwnedByAll

- **Type:** boolean

### UserAccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** A value that represents the type of sharing being allowed.
- **Possible values:**
  - **Read** — Read
  - **Edit** — Edit

### UserOrGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID representing the target group being given access.
- **Relationship name:** UserOrGroup
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

## Usage

Use this object to manage sharing rules for user records. Source and target groups can include internal users, portal users, Chatter or Chatter External users.

