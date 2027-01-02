---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b92c1154d37ad74e93f0fada69b303a421242f985794c6fe23ea9994735c40aa
title: ContentNotification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contentnotification.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentnotification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71f3ece12855223fea01a03107e5ecf294a2f3dca7d2232960452848ac566618
products:
  - Salesforce Platform
---

# ContentNotification

Represents a notification for a file.

## Version

Introduced in API version 17.0.

## Supported Calls

`delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Only users with Modify All Data permission have access to this object.

## Fields

### EntityIdentifierId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the object with the notification.
- **Relationship name:** EntityIdentifier
- **Relationship type:** polymorphic
- **Refers to:** [ContentDocument](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentdocument.html), ContentTagName, [ContentVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentversion.html), [ContentWorkspace](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentworkspace.html), [ContentWorkspacePermission](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentworkspacepermission.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### EntityType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Type of object with the notification. One of the following.

- `ContentDocument`
- `ContentTagName`
- `ContentVersion`
- `ContentWorkspace`
- `ContentWorkspacePermission`
- `User`

### Nature

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Type of notification.

### Subject

- **Type:** textarea
- **Properties:** Filter, Nillable, Sort
- **Description:** Subject of the notification.

### Text

- **Type:** textarea
- **Properties:** Filter, Nillable, Sort
- **Description:** Text of the notification.

### UsersId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the user who received the notification.

This is a relationship field.
- **Relationship name:** Users
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

