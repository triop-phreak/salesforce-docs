---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c08b6c6ddc3d45894de46aa30d470acbb364e550865a1fb7d5df1445fb6bada
title: ExternalAccountHierarchy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-externalaccounthierarchy.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-externalaccounthierarchy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f17a3ffa08b6210c60f432fc3ce11d523cd8879e1f7a2f355bf68eb6739885d4
products:
  - Salesforce Platform
---
# ExternalAccountHierarchy

Represents the external account hierarchy, which works like a role-based hierarchy. Use ExternalAccountHierarchy to allow partner and customer users to share data with other external accounts in their hierarchy.

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- You must have a Partner or Customer Community Plus license.

## Fields

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the account in the external account hierarchy.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The description of the external account hierarchy.

### HierarchyType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** The default value is `Partner`.
- **Possible values:**
  - **CustomerPortal** — CustomerPortal — Customer
  - **Partner** — Partner (default)
- **Default value:** Partner

### IsAccessibleToParent

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Allows data to be shared with parent account in the account hierarchy. The default value is `true`.
- **Default value:** false

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** When true, the hierarchy is turned on. The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the external account hierarchy.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the parent account.
- **Relationship name:** Parent
- **Relationship type:** relationship
- **Refers to:** [ExternalAccountHierarchy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-externalaccounthierarchy.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ExternalAccountHierarchyHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-externalaccounthierarchyhistory.md)

- [ExternalAccountHierarchyFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

