---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd6a80d4086bfdca0a1aa8b6d9c9ebbe4dfdadbf0888b77d5ee674232800a7cb
title: GroupMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-groupmember.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-groupmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f214f5ff8b297755c2fa6ebd40f3bd0290bb38b55cf652c25ae0476cb0cfe840
products:
  - Salesforce Platform
---
# GroupMember

Represents a User or Group that is a member of a public group.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### GroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the Group.

This is a relationship field.
- **Relationship name:** Group
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

### UserOrGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the User or Group that is a direct member of the group.

This field is a polymorphic relationship field.
- **Relationship name:** UserOrGroup
- **Relationship type:** polymorphic
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [PartnerNetworkConnection](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnernetworkconnection.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

If your group contains more than 10,000 members, for improved performance, you can adjust group membership using the GroupMember API object instead of the group's detail page in Setup. You can also adjust membership using the public group's access summary or user access policies in Setup.

A record exists for every User or Group who is a direct member of a public group whose `Type` field is set to Regular. User records that are indirect members of Regular public groups aren't listed as group members. A User can be an indirect member of a group if he or she is in a UserRole above the direct group member in the hierarchy, or if he or she is a member of a group that is included as a subgroup in that group.

If you attempt to create a record that matches an existing record, the system simply returns the existing record.

