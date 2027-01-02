---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf9c0a1749cd9f628e3b082c2ba7856892bf2dade230e61e1e0a57289814718d
title: CommerceEntitlementPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-commerceentitlementpolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commerceentitlementpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d31def6bfa59e4022d8465ce58870ce24bbb17b79addada85e964f10ebd90526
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

