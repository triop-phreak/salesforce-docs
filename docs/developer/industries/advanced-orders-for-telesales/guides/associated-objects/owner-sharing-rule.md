---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ab3b5d0cf6cfe642a0eb52ba8b777110e5b625961608218e535691678570f8e
title: StandardObjectNameOwnerSharingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/associated-objects/owner-sharing-rule.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/owner-sharing-rule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ead71e9d734f1555ce3187df2e218ba0154d5e08d6daedeacfb4fade128f856e
products:
  - Industry Solutions
---
# *StandardObjectName*OwnerSharingRule

StandardObjectNameOwnerSharingRule is the model for all owner sharing rule objects associated with standard objects. These objects represent a rule for sharing a standard object with users other than the owner.

The object name is variable and uses StandardObjectNameOwnerSharingRule syntax. For example, ChannelProgramOwnerSharingRule is a rule for sharing a channel program with users other than the channel program owner. For specific version information, see the standard object documentation.

**note:** To enable access to this object for your org, contact Salesforce customer support. However, we recommend that you instead use Metadata API to programmatically update owner sharing rules because it triggers automatic sharing rule recalculation. The SharingRules Metadata API type is enabled for all orgs.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

For specific special access rules, if any, see the documentation for the standard object. For example, for ChannelProgramOwnerSharingRule, see the special access rules for ChannelProgram.

## Fields

### AccessLevel

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Determines the level of access users have to records. Values are:

- `Read` (read only)
- `Edit` (read/write)

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Description of the sharing rule. Maximum length is 1000 characters.

### DeveloperName

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization.

When creating large sets of data, always specify a unique DeveloperName for each record. If no DeveloperName is specified, performance slows down while Salesforce generates one for each record.

### GroupId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the source group. Records that are owned by users in the source group trigger the rule to give access.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** Label of the sharing rule as it appears in the UI. Maximum length is 80 characters.

### UserOrGroupId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the user or group that you are granting access to.

## Objects That Support Owner Sharing Rules

Sharing rules are available for the following objects:

- [AccountFlattenedHierarchy](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/account-flattened-hierarchy.md)
- [AccountInternalOrgUnit](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/account-internal-org-unit.md)
- [AccountRole](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/account-role.md)
- [AssociatedLocation](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/associated-location.md)
- [Assortment](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/assortment.md)
- [AssortmentProduct](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/assortment-product.md)
- [AssortmentSpec](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/assortment-spec.md)
- [InternalOrgUnitUser](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/internal-org-unit-user.md)
- [Location](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/location.md)
- [LocationAssortment](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/location-assortment.md)
- [Order](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/order.md)
- [OrderItem](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/order-item.md)
- [OrderItemSpec](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/order-item-spec.md)
- [OrderItemSpecRule](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/order-item-spec-rule.md)
- [OrderSpec](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/order-spec.md)
- [OrderSpecOrderItemSpec](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/order-spec-order-item-spec.md)
- [ProductCatalog](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/product-catalog.md)
- [ProductCatalogQual](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/product-catalog-qual.md)
- [ProductCategory](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/product-category.md)
- [ProductCategoryProduct](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/product-category-product.md)
- [ProductInternalOrgUnit](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/product-internal-org-unit.md)
- [ProductUnitOfMeasure](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/product-unit-of-measure.md)
- [StoreAssortment](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/store-assortment.md)
- [UnitofMeasure](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/unit-of-measure.md)
