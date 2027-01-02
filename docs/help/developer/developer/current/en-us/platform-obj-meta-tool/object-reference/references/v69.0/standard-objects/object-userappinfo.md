---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: afefcc84a53781b800b1c527f99126a0c5bdf0d6b759b3effb3e125db7b5b86b
title: UserAppInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-userappinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userappinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51e7c84a011e90108c686ecf440ac45a6a9abf7a55e4949871570c318c24d251
products:
  - Salesforce Platform
---
# UserAppInfo

Stores the last Lightning app logged in to. If the user hasn’t logged into Salesforce or if the user lost access to the last accessed app, the UserAppInfo object stores a Null value.

## Version

Introduced in API version 38.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AppDefinitionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 43.0
- **Description:** The ID of the last Lightning app that the user logged in to.

This is a relationship field.
- **Relationship name:** AppDefinition
- **Relationship type:** relationship
- **Refers to:** [AppDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-appdefinition.html)

### FormFactor

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The relative size of the app as displayed. Values are:

- Small—suitable for a small device like a mobile phone
- Medium—suitable for a tablet
- Large—suitable for a large display device, like a monitor

It’s possible to have three versions of the app as the one last logged in to, where each version has a different form factor.

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the user that used this app.

This is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [UserAppInfoChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

