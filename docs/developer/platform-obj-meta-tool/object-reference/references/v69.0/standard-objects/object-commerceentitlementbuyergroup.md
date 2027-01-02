---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdd475fc3f60582129a51f0e61f8babcea7d9aeb769e0952a0097db595504d2a
title: CommerceEntitlementBuyerGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-commerceentitlementbuyergroup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commerceentitlementbuyergroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8561d7e369c4baa1f26eafb72c1a625db15e937dea3850677a30eb0beab5fc50
products:
  - Salesforce Platform
---

# CommerceEntitlementBuyerGroup

Represents the entitlement policy for a buyer group.

## Version

Introduced in API version 47.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`

## Special Access Rules
- The CommerceEntitlementBuyerGroup object is available when you meet these requirements. The B2B Commerce license is enabled. The Commerce Buyer and Entitlements Integrator permission is granted.

## Fields

### BuyerGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The unique ID for the buyer group.
- **Relationship name:** BuyerGroup
- **Relationship type:** relationship
- **Refers to:** [BuyerGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyergroup.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the entitlement buyer group.

### PolicyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The unique ID for the entitlement policy.
- **Relationship name:** Policy
- **Relationship type:** masterdetail
- **Refers to:** [CommerceEntitlementPolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commerceentitlementpolicy.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CommerceEntitlementBuyerGroupChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

