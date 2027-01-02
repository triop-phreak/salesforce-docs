---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d031a82d036868dfc66134f7fee366aa747c2d7b46601c5595bdbcb7d5cd0f1
title: CommerceEntitlementPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-commerceentitlementpolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commerceentitlementpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd22b658209483ecc620fced57f1aef9b45ab78fa32781e59c6213ffec9b81c7
products:
  - Salesforce Platform
---
# CommerceEntitlementPolicy

Represents an entitlement policy, which determines what products and prices a user can see.

## Version

Introduced in API version 47.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The CommerceEntitlementPolicy object is available only if the B2B Commerce license is enabled.

## Fields

### CanViewPrice

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Determines whether a user can view the price of a product (`true`) or not (`false`). Default value is `false`.
- **Default value:** false

### CanViewProduct

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Determines whether a user can view the product (`true`) or not (`false`). Default value is `false`.
- **Default value:** false

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The entitlement policy description.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Determines if the entitlement policy is active (`true`) or inactive (`false`). Default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the entitlement policy.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CommerceEntitlementPolicyChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [CommerceEntitlementPolicyOwnerFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [CommerceEntitlementPolicyHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [CommerceEntitlementPolicyOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

