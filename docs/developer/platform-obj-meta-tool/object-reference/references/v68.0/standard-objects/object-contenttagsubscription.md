---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f070910efd04e444b9dd4e1470da36c053423cac548bb7c739b79f540cda939
title: ContentTagSubscription
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-contenttagsubscription.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contenttagsubscription.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9cc8edbff3ac05ff26684b978a520953ca8986a505d1b8230cb0462a61b0b0c2
products:
  - Salesforce Platform
---
# ContentTagSubscription

Represents a subscription for a user following a tag on a file.

## Version

Introduced in API version 17.0.

## Supported Calls

`delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Only users with Modify All Data permission have access to this object.

## Fields

### ContentTagNameId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** ContentTagName
- **Relationship type:** relationship
- **Refers to:** ContentTagName

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the user following the tag on the file.

This is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

