---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc06e2f051e784319d6acfdae98ab54e32fe89500cdc0c37a1e3050a6f7c016c
title: StandardObjectNameShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/associated-objects/share.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/share.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf01f8c770d2fe4cd6489667ba497d4f73303de7632d1ed3e38789399f1a0fcb
products:
  - Industry Solutions
---
# *StandardObjectName*Share

StandardObjectNameShare is the model for all share objects associated with standard objects. These objects represent a sharing entry on the standard object.

The object name is variable and uses StandardObjectNameShare syntax. For example, AccountBrandShare is a sharing entry on an account brand. For specific version information, see the standard object documentation.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

For specific special access rules, if any, see the documentation for the standard object. For example, for AccountBrandShare, see the special access rules for AccountBrand.

## Fields

### AccessLevel

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** The level of access allowed. Values are:

- `All` (owner)
- `Edit` (read/write)
- `Read` (read only)

### ParentId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the parent record.

### RowCause

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort

**Description:** Reason that the sharing entry exists.

### UserOrGroupId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the user or group that has been given access to the object.

## Objects That Support Sharing

Sharing is available for the following objects:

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
