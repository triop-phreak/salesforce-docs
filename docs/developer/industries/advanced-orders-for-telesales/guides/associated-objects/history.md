---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca7fa585a888ad4f786031d7ee589191e319ba84b182150e67b63aba769169b7
title: StandardObjectNameHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/associated-objects/history.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/history.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 626d0403f4e81001bbe03df0f2b50682d33dbe20c5ddbd18e793571f7890d1a2
products:
  - Industry Solutions
---
# *StandardObjectName*History

StandardObjectNameHistory is the model for all history objects associated with standard objects. These objects represent the history of changes to the values in the fields of a standard object.

The object name is variable and uses StandardObjectNameHistory syntax. For example, AccountHistory represents the history of changes to the values of an account record's fields. For specific version information, see the documentation for the standard object.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules

For specific special access rules, if any, see the documentation for the standard object. For example, for AccountHistory, see the special access rules for Account.

## Fields

### StandardObjectNameId

**Type:** reference

**Properties:** Filter, Group, Sort

**Description:** ID of the standard object.

### DataType

**Type:** picklist

**Properties:** Filter, Group, Nillable, Restricted picklist, Sort

**Description:** Data type of the field that was changed.

### Field

**Type:** picklist

**Properties:** Filter, Group, Restricted picklist, Sort

**Description:** Name of the field that was changed.

### NewValue

**Type:** anyType

**Properties:** Nillable, Sort

**Description:** New value of the field that was changed.

### OldValue

**Type:** anyType

**Properties:** Nillable, Sort

**Description:** Old value of the field that was changed.

## Objects That Support Field History

History is available for tracked fields of the following objects:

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
