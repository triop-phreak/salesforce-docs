---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f63cef22443fdd5500fca14706e9ee4d980b494662b57526cdc39953e97a5e06
title: Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/standard-objects.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/standard-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e666914bedd84245aec7451aa5442c9bfd938f648af49a3cc046d3da0505442
products:
  - Industry Solutions
---
# Standard Objects

Advanced Orders for Telesales uses standard and custom objects to model account-based selling, assortments and locations, inventory movement, product cataloging, and advanced order capture.

The objects documented in this guide are grouped by whether they're specific to Advanced Orders or shared with other Salesforce features. For the complete Orders object domain, including the foundational platform and cross-cloud objects that link to their canonical reference, see the [Data Model](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/data-model.md).

## Orders-Specific Objects and APIs

The following objects make up the Orders-specific portion of this domain — the assortment/location model, inventory and catalog objects, and the Advanced Orders feature — and aren't documented in a separate external guide.

- [AssociatedLocation](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/standard-objects/associated-location.md)
- [Assortment](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/standard-objects/assortment.md)
- [AssortmentProduct](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/standard-objects/assortment-product.md)
- [AssortmentSpec](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/standard-objects/assortment-spec.md)
- [Location](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/standard-objects/location.md)
- [LocationAssortment](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/standard-objects/location-assortment.md)
- [Order](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/standard-objects/order.md)
- [OrderItem](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/standard-objects/order-item.md)
- [OrderItemSpec](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/standard-objects/order-item-spec.md)
- [OrderItemSpecRule](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/standard-objects/order-item-spec-rule.md)
- [OrderSpec](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/standard-objects/order-spec.md)
- [OrderSpecOrderItemSpec](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/standard-objects/order-spec-order-item-spec.md)
- [ProductCatalog](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/standard-objects/product-catalog.md)
- [ProductCatalogQual](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/standard-objects/product-catalog-qual.md)
- [ProductCategory](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/standard-objects/product-category.md)
- [ProductCategoryProduct](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/standard-objects/product-category-product.md)
- [ProductInternalOrgUnit](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/standard-objects/product-internal-org-unit.md)
- [ProductUnitOfMeasure](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/standard-objects/product-unit-of-measure.md)
- [StoreAssortment](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/standard-objects/store-assortment.md)
- [UnitofMeasure](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/standard-objects/unit-of-measure.md)

## Other Shared Objects

The following objects are shared with other Salesforce Industries features and have no single canonical external reference; their full documentation is provided below.

- [AccountFlattenedHierarchy](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/standard-objects/account-flattened-hierarchy.md)
- [AccountInternalOrgUnit](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/standard-objects/account-internal-org-unit.md)
- [AccountRole](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/standard-objects/account-role.md)
- [InternalOrgUnitUser](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/standard-objects/internal-org-unit-user.md)
