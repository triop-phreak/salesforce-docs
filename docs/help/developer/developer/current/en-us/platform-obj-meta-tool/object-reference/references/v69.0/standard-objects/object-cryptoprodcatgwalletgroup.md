---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7b25af1877b24c3d9d19787d90a5c75e14271c0c97bd8bd2553f0be2328ad30
title: CryptoProdCatgWalletGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-cryptoprodcatgwalletgroup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cryptoprodcatgwalletgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9cefcfe6796a5301b328bbfb6e2f11179f1cd3ab4eb6e14b631385eef1d232a0
products:
  - Salesforce Platform
---

# CryptoProdCatgWalletGroup

Specifies if CryptoWalletGroup is in the allowlist or airdrop for the ProductCategory. A custom object between ProductCategory and CryptoWalletGroup adding the CryptoWalletGroup to allowlist or airdrop.

## Version

Introduced in API version 55.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object has read, create, update, delete, modify all, and view all access.

## Fields

### CryptoWalletGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The CryptoWalletGroup ID.

This field is a relationship field.
- **Relationship name:** CryptoWalletGroup
- **Relationship type:** masterdetail
- **Refers to:** CryptoWalletGroup

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the record.

### ProductCategoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the category.

This field is a relationship field.
- **Relationship name:** ProductCategory
- **Relationship type:** relationship
- **Refers to:** [ProductCategory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productcategory.html)

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 57.0
- **Description:** Specifies if CryptoProdCatgWalletGroup is active and functional, or inactive and disabled.
- **Possible values:**
  - **Active** — Active
  - **Inactive** — Inactive

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 57.0
- **Description:** Determines whether the list of wallets is for minting allowlist or for executing an airdrop.
- **Possible values:**
  - **Airdrop** — Airdrop
  - **Allowlist** — Allowlist

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CryptoProdCatgWalletGroupHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [CryptoProdCatgWalletGroupFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [CryptoProdCatgWalletGroupChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 56.0.

- [CryptoProdCatgWalletGroupOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

