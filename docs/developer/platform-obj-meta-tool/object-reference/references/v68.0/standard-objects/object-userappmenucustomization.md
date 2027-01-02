---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f97b959a7960ee791623deabb8881c957c5832312a475fda1ad1163b6f1aba1f
title: UserAppMenuCustomization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-userappmenucustomization.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userappmenucustomization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2d2327405efc806199ceacd718b0ec4ce172ed2dc09d87252bdb2c85edd1353
products:
  - Salesforce Platform
---
# UserAppMenuCustomization

Represents an individual user’s settings for items in the app menu or App Launcher.

## Version

Introduced in API version 35.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApplicationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The 15-character ID for the application associated with the menu item.

This is a relationship field.
- **Relationship name:** Application
- **Relationship type:** polymorphic
- **Refers to:** [ConnectedApplication](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-connectedapplication.html), CustomTabDefinition, [ExternalClientApplication](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-externalclientapplication.html), [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html), ServiceProvider, TabSet

### SortOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The index value that controls where this item appears in the menu. For example, a menu item with a sort order value of 5 will appear between items with sort order values of 3 and 9.

## Usage

See the AppMenuItem object for the organization-wide default settings This object contains the fields representing any changes the user made to the menu.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [UserAppMenuCustomizationOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [UserAppMenuCustomizationShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

