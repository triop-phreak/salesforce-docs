---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06198782c30fcdfd1678955effe1539e7006931d99564f7707e23267c333546f
title: CommerceEntitlementProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-commerceentitlementproduct.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commerceentitlementproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62fda290493c87297b8e1988dd01005b59c4ad58ad73a57b69b6db36b90bf064
products:
  - Salesforce Platform
---

# CommerceEntitlementProduct

Represents the entitlement policy for a product.

## Version

Introduced in API version 47.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`

## Special Access Rules
- The CommerceEntitlementProduct object is available when you meet these requirements. The B2B Commerce license is enabled. The Commerce Buyer and Entitlements Integrator permission is granted.

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The product entitlement policy name.

### PolicyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The unique ID for the product entitlement policy.
- **Relationship name:** Policy
- **Relationship type:** masterdetail
- **Refers to:** [CommerceEntitlementPolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commerceentitlementpolicy.html)

### ProductId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The unique ID for the product referenced in the entitlement policy.
- **Relationship name:** Product
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CommerceEntitlementProductChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

