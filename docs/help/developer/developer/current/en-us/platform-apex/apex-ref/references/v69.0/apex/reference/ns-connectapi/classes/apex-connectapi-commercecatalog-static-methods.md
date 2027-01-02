---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3d6f5144f04cc88de34dca8aaf1329def53aef42124f02c0ab8a2832533f64f
title: CommerceCatalog Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-commercecatalog-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-commercecatalog-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 500a986842376cc6c998dc984514e12e9dc6effa43a6e780b9a1418a133884fa
products:
  - Salesforce Platform
---

# CommerceCatalog Class

Get products, product categories, and product category paths.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## CommerceCatalog Methods

These methods are for `CommerceCatalog`. All methods are static.

-   **[getCategoryMenuItems(webstoreId, includeImageUrl, addHomeMenuItem, publishStatus, effectiveAccountId, maxLevels, maxItems)](#getcategorymenuitemswebstoreid-includeimageurl-addhomemenuitem-publishstatus-effectiveaccountid-maxlevels-maxitems)**  


    Retrieve product category menu items for the given parent item and store.

-   **[getProduct(webstoreId, productId, effectiveAccountId, fields, excludeFields, mediaGroups, excludeMedia, excludeEntitlementDetails, excludePrimaryProductCategory)](#getproductwebstoreid-productid-effectiveaccountid-fields-excludefields-mediagroups-excludemedia-excludeentitlementdetails-excludeprimaryproductcategory)**  


    Get a product.

-   **[getProduct(webstoreId, productId, effectiveAccountId, fields, excludeFields, mediaGroups, excludeMedia, excludeEntitlementDetails, excludePrimaryProductCategory, excludeVariationInfo, excludeAttributeSetInfo)](#getproductwebstoreid-productid-effectiveaccountid-fields-excludefields-mediagroups-excludemedia-excludeentitlementdetails-excludeprimaryproductcategory-excludevariationinfo-excludeattributesetinfo)**  


    Get a product with variation and attribute information.

-   **[getProduct(webstoreId, productId, effectiveAccountId, fields, excludeFields, mediaGroups, excludeMedia, excludeEntitlementDetails, excludePrimaryProductCategory, excludeVariationInfo, excludeAttributeSetInfo, excludeQuantityRule)](#getproductwebstoreid-productid-effectiveaccountid-fields-excludefields-mediagroups-excludemedia-excludeentitlementdetails-excludeprimaryproductcategory-excludevariationinfo-excludeattributesetinfo-excludequantityrule)**  


    Get a product with quantity rule information.

-   **[getProduct(webstoreId, productId, effectiveAccountId, fields, excludeFields, mediaGroups, excludeMedia, excludeEntitlementDetails, excludePrimaryProductCategory, excludeVariationInfo, excludeAttributeSetInfo, excludeQuantityRule, excludeProductSellingModels)](#getproductwebstoreid-productid-effectiveaccountid-fields-excludefields-mediagroups-excludemedia-excludeentitlementdetails-excludeprimaryproductcategory-excludevariationinfo-excludeattributesetinfo-excludequantityrule-excludeproductsellingmodels)**  


    Get detailed information for a product, optionally including information about its product selling models.

-   **[getProduct(webstoreId, productId, effectiveAccountId, fields, mediaGroups, excludeFields, excludeMedia, excludePrimaryProductCategory, excludeVariationInfo, excludeAttributeSetInfo, excludeQuantityRule, excludeProductSellingModels)](#getproductwebstoreid-productid-effectiveaccountid-fields-mediagroups-excludefields-excludemedia-excludeprimaryproductcategory-excludevariationinfo-excludeattributesetinfo-excludequantityrule-excludeproductsellingmodels)**  


    Get detailed information for a product without its entitlement information.

-   **[getProduct(webstoreId, productId, effectiveAccountId, fields, mediaGroups, excludeFields, excludeMedia, excludePrimaryProductCategory, excludeVariationInfo, excludeAttributeSetInfo, excludeQuantityRule, excludeProductSellingModels, noCache)](#getproductwebstoreid-productid-effectiveaccountid-fields-mediagroups-excludefields-excludemedia-excludeprimaryproductcategory-excludevariationinfo-excludeattributesetinfo-excludequantityrule-excludeproductsellingmodels-nocache)**  


    Get detailed information for a product without its entitlement information.

-   **[getProduct(webstoreId, productId, effectiveAccountId, fields, mediaGroups, excludeFields, excludeMedia, excludePrimaryProductCategory, excludeVariationInfo, excludeAttributeSetInfo, excludeQuantityRule, excludeProductSellingModels, excludeDynamicAttributeInfo, noCache)](#getproductwebstoreid-productid-effectiveaccountid-fields-mediagroups-excludefields-excludemedia-excludeprimaryproductcategory-excludevariationinfo-excludeattributesetinfo-excludequantityrule-excludeproductsellingmodels-excludedynamicattributeinfo-nocache)**  


    Get detailed information for a product without its entitlement information.

-   **[getProductCategory(webstoreId, productCategoryId, effectiveAccountId, fields, excludeFields, mediaGroups, excludeMedia)](#getproductcategorywebstoreid-productcategoryid-effectiveaccountid-fields-excludefields-mediagroups-excludemedia)**  


    Get a product category.

-   **[getProductCategoryChildren(webstoreId, effectiveAccountId, parentProductCategoryId, fields, excludeFields, mediaGroups, excludeMedia)](#getproductcategorychildrenwebstoreid-effectiveaccountid-parentproductcategoryid-fields-excludefields-mediagroups-excludemedia)**  


    Get product categories.

-   **[getProductCategoryPath(webstoreId, productCategoryId, effectiveAccountId)](#getproductcategorypathwebstoreid-productcategoryid-effectiveaccountid)**  


    Get the product category path from the root category to the current category.

-   **[getProductChildCollection(webstoreId, productId, effectiveAccountId, fields, mediaGroups, excludeFields, excludeMedia, excludeAttributeSetInfo, excludeQuantityRule, pageToken, pageSize)](#getproductchildcollectionwebstoreid-productid-effectiveaccountid-fields-mediagroups-excludefields-excludemedia-excludeattributesetinfo-excludequantityrule-pagetoken-pagesize)**  


    Get a collection of child products related to a parent product.

-   **[getProductChildCollection(webstoreId, productId, effectiveAccountId, fields, mediaGroups, excludeFields, excludeMedia, excludeAttributeSetInfo, excludeQuantityRule, includeProductSellingModels, includeRequiredChildrenOnly, excludeDynamicAttributeInfo, pageToken, pageSize, noCache)](#getproductchildcollectionwebstoreid-productid-effectiveaccountid-fields-mediagroups-excludefields-excludemedia-excludeattributesetinfo-excludequantityrule-includeproductsellingmodels-includerequiredchildrenonly-excludedynamicattributeinfo-pagetoken-pagesize-nocache)**  


    Get a collection of child products related to a parent product.

-   **[getProducts(webstoreId, effectiveAccountId, ids, skus, fields, excludeMedia, excludePrices)](#getproductswebstoreid-effectiveaccountid-ids-skus-fields-excludemedia-excludeprices)**  


     Get fields, prices, and default images for a list of products. 

-   **[getProducts(webstoreId, effectiveAccountId, ids, skus, fields, excludeMedia)](#getproductswebstoreid-effectiveaccountid-ids-skus-fields-excludemedia)**  


    Get fields and default images for a list of products.

-   **[getProducts(webstoreId, effectiveAccountId, ids, skus, fields, excludeMedia, includeQuantityRule, includeProductSellingModels, includeAttributeSetInfo, includeGroupByAttributeVariationInfo)](#getproductswebstoreid-effectiveaccountid-ids-skus-fields-excludemedia-includequantityrule-includeproductsellingmodels-includeattributesetinfo-includegroupbyattributevariationinfo)**  


    Get fields and default images for a list of products.

-   **[getProducts(webstoreId, effectiveAccountId, ids, skus, fields, excludeMedia, includeQuantityRule, includeProductSellingModels, includeAttributeSetInfo, includeGroupByAttributeVariationInfo, noCache)](#getproductswebstoreid-effectiveaccountid-ids-skus-fields-excludemedia-includequantityrule-includeproductsellingmodels-includeattributesetinfo-includegroupbyattributevariationinfo-nocache)**  


    Get fields and default images for a list of products.


### `getCategoryMenuItems(webstoreId, includeImageUrl, addHomeMenuItem, publishStatus, effectiveAccountId, maxLevels, maxItems)`

Retrieve product category menu items for the given parent item and store.

#### API Version

64.0

#### Available to Guest Users

64.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.NavigationMenuItemCollection getCategoryMenuItems(String webstoreId, Boolean includeImageUrl, Boolean addHomeMenuItem, String publishStatus, String effectiveAccountId, Integer maxLevels, Integer maxItems)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _addHomeMenuItem_

    - : Type: Boolean

      Indicates if a home menu item should be included. The default value is false.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made. If unspecified, the default value is determined from context.

- _includeImageUrl_

    - : Type: Boolean

      Indicates if the image URL should be included for root items.

- _maxItems_

    - : Type: Integer

      Maximum number of category items to be retrieved.

- _maxLevels_

    - : Type: Integer

      Maximum number of hierarchical levels to be retrieved.

- _publishStatus_

    - : Type: String

      Publish status of the storefront.

#### Return Value

Type: [ConnectApi.NavigationMenuItemCollection](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-navigation-menu-item-collection.md)

### `getProduct(webstoreId, productId, effectiveAccountId, fields, excludeFields, mediaGroups, excludeMedia, excludeEntitlementDetails, excludePrimaryProductCategory)`

Get a product.

#### API Version

49.0

Supported in API versions 49.0 to 63.0.

#### Available to Guest Users

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ProductDetail getProduct(String webstoreId, String productId, String effectiveAccountId, List<String> fields, Boolean excludeFields, List<String> mediaGroups, Boolean excludeMedia, Boolean excludeEntitlementDetails, Boolean excludePrimaryProductCategory)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _productId_

    - : Type: String

      ID of the product.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of field names.

      If this list is unspecified, all fields are returned. There is no limit to the number of fields you can specify. The number of fields and number of characters in the field name may affect the URL size limit. If `excludeFields` and `fields` are specified, the `excludeFields` parameter takes precedence.

- _excludeFields_

    - : Type: Boolean

      Specifies whether the fields are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _mediaGroups_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of developer names of media group records.

      If this list is empty or unspecified, all media groups are returned. If `excludeMedia` and `mediaGroups` are specified, the `excludeMedia` parameter takes precedence.

- _excludeMedia_

    - : Type: Boolean

      Specifies whether the media groups and default images of the product are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeEntitlementDetails_

    - : Type: Boolean

      Specifies whether the entitlement details of the product are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludePrimaryProductCategory_

    - : Type: Boolean

      Specifies whether the primary category path of the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

#### Return Value

Type: [`ConnectApi.ProductDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-detail.md)

#### Usage

This method respects buyer View Product entitlements and only users entitled to view product data can access it.

### `getProduct(webstoreId, productId, effectiveAccountId, fields, excludeFields, mediaGroups, excludeMedia, excludeEntitlementDetails, excludePrimaryProductCategory, excludeVariationInfo, excludeAttributeSetInfo)`

Get a product with variation and attribute information.

#### API Version

50.0

Supported in API versions 50.0 to 63.0.

#### Available to Guest Users

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ProductDetail getProduct(String webstoreId, String productId, String effectiveAccountId, List<String> fields, Boolean excludeFields, List<String> mediaGroups, Boolean excludeMedia, Boolean excludeEntitlementDetails, Boolean excludePrimaryProductCategory, Boolean excludeVariationInfo, Boolean excludeAttributeSetInfo)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _productId_

    - : Type: String

      ID of the product.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of field names.

      If this list is unspecified, all fields are returned. There is no limit to the number of fields you can specify. The number of fields and number of characters in the field name may affect the URL size limit. If `excludeFields` and `fields` are specified, the `excludeFields` parameter takes precedence.

- _excludeFields_

    - : Type: Boolean

      Specifies whether the fields are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _mediaGroups_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of developer names of media group records.

      If this list is empty or unspecified, all media groups are returned. If `excludeMedia` and `mediaGroups` are specified, the `excludeMedia` parameter takes precedence.

- _excludeMedia_

    - : Type: Boolean

      Specifies whether the media groups and default images of the product are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeEntitlementDetails_

    - : Type: Boolean

      Specifies whether the entitlement details of the product are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludePrimaryProductCategory_

    - : Type: Boolean

      Specifies whether the primary category path of the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeVariationInfo_

    - : Type: Boolean

      Specifies whether the variation information for the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeAttributeSetInfo_

    - : Type: Boolean

      Specifies whether the attribute set information for the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

#### Return Value

Type: [`ConnectApi.ProductDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-detail.md)

#### Usage

This method respects buyer View Product entitlements and only users entitled to view product data can access it.

### `getProduct(webstoreId, productId, effectiveAccountId, fields, excludeFields, mediaGroups, excludeMedia, excludeEntitlementDetails, excludePrimaryProductCategory, excludeVariationInfo, excludeAttributeSetInfo, excludeQuantityRule)`

Get a product with quantity rule information.

#### API Version

52.0

Supported in API versions 52.0 to 63.0.

#### Available to Guest Users

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ProductDetail getProduct(String webstoreId, String productId, String effectiveAccountId, List<String> fields, Boolean excludeFields, List<String> mediaGroups, Boolean excludeMedia, Boolean excludeEntitlementDetails, Boolean excludePrimaryProductCategory, Boolean excludeVariationInfo, Boolean excludeAttributeSetInfo, Boolean excludeQuantityRule)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _productId_

    - : Type: String

      ID of the product.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of field names.

      If this list is unspecified, all fields are returned. There is no limit to the number of fields you can specify. The number of fields and number of characters in the field name may affect the URL size limit. If `excludeFields` and `fields` are specified, the `excludeFields` parameter takes precedence.

- _excludeFields_

    - : Type: Boolean

      Specifies whether the fields are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _mediaGroups_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of developer names of media group records.

      If this list is empty or unspecified, all media groups are returned. If `excludeMedia` and `mediaGroups` are specified, the `excludeMedia` parameter takes precedence.

- _excludeMedia_

    - : Type: Boolean

      Specifies whether the media groups and default images of the product are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeEntitlementDetails_

    - : Type: Boolean

      Specifies whether the entitlement details of the product are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludePrimaryProductCategory_

    - : Type: Boolean

      Specifies whether the primary category path of the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeVariationInfo_

    - : Type: Boolean

      Specifies whether the variation information for the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeAttributeSetInfo_

    - : Type: Boolean

      Specifies whether the attribute set information for the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeQuantityRule_

    - : Type: Boolean

      Specifies whether the quantity rule information for the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

#### Return Value

Type: [`ConnectApi.ProductDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-detail.md)

#### Usage

This method respects buyer View Product entitlements and only users entitled to view product data can access it.

### `getProduct(webstoreId, productId, effectiveAccountId, fields, excludeFields, mediaGroups, excludeMedia, excludeEntitlementDetails, excludePrimaryProductCategory, excludeVariationInfo, excludeAttributeSetInfo, excludeQuantityRule, excludeProductSellingModels)`

Get detailed information for a product, optionally including information about its product selling models.

#### API Version

56.0

Supported in API versions 56.0 to 63.0.

#### Available to Guest Users

56.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ProductDetail getProduct(String webstoreId, String productId, String effectiveAccountId, List<String> fields, Boolean excludeFields, List<String> mediaGroups, Boolean excludeMedia, Boolean excludeEntitlementDetails, Boolean excludePrimaryProductCategory, Boolean excludeVariationInfo, Boolean excludeAttributeSetInfo, Boolean excludeQuantityRule, Boolean excludeProductSellingModels)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _productId_

    - : Type: String

      ID of the product.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of field names.

      If this list is unspecified, all fields are returned. There is no limit to the number of fields you can specify. The number of fields and number of characters in the field name may affect the URL size limit. If `excludeFields` and `fields` are specified, the `excludeFields` parameter takes precedence.

- _excludeFields_

    - : Type: Boolean

      Specifies whether the fields are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _mediaGroups_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of developer names of media group records.

      If this list is empty or unspecified, all media groups are returned. If `excludeMedia` and `mediaGroups` are specified, the `excludeMedia` parameter takes precedence.

- _excludeMedia_

    - : Type: Boolean

      Specifies whether the media groups and default images of the product are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeEntitlementDetails_

    - : Type: Boolean

      Specifies whether the entitlement details of the product are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludePrimaryProductCategory_

    - : Type: Boolean

      Specifies whether the primary category path of the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeVariationInfo_

    - : Type: Boolean

      Specifies whether the variation information for the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeAttributeSetInfo_

    - : Type: Boolean

      Specifies whether the attribute set information for the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeQuantityRule_

    - : Type: Boolean

      Specifies whether the quantity rule information for the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeProductSellingModels_

    - : Type: Boolean

      Specifies whether product selling models are returned or not. The behavior of this parameter depends on whether you turn on the CommerceSubscription permission. If the permission is on, and if you set the parameter to `false` (or if you omit the parameter), product selling models are returned. If the permission is on, and if you set the parameter to `true`, product selling models are not returned. If the permission is off, product selling models are not returned, regardless of whether you omit the parameter or provide a value.

#### Return Value

Type: [`ConnectApi.ProductDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-detail.md)

#### Usage

This method respects buyer View Product entitlements and only users entitled to view product data can access it.

### `getProduct(webstoreId, productId, effectiveAccountId, fields, mediaGroups, excludeFields, excludeMedia, excludePrimaryProductCategory, excludeVariationInfo, excludeAttributeSetInfo, excludeQuantityRule, excludeProductSellingModels)`

Get detailed information for a product without its entitlement information.

#### API Version

57.0

Supported in API versions 57.0 to 64.0.

#### Available to Guest Users

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ProductDetail getProduct(String webstoreId, String productId, String effectiveAccountId, List<String> fields, List<String> mediaGroups, Boolean excludeFields, Boolean excludeMedia, Boolean excludePrimaryProductCategory, Boolean excludeVariationInfo, Boolean excludeAttributeSetInfo, Boolean excludeQuantityRule, Boolean excludeProductSellingModels)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _productId_

    - : Type: String

      ID of the product.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of field names.

      If this list is unspecified, all fields are returned. There is no limit to the number of fields you can specify. The number of fields and number of characters in the field name may affect the URL size limit. If `excludeFields` and `fields` are specified, the `excludeFields` parameter takes precedence.

- _mediaGroups_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of developer names of media group records.

      If this list is empty or unspecified, all media groups are returned. If `excludeMedia` and `mediaGroups` are specified, the `excludeMedia` parameter takes precedence.

- _excludeFields_

    - : Type: Boolean

      Specifies whether the fields are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeMedia_

    - : Type: Boolean

      Specifies whether the media groups and default images of the product are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludePrimaryProductCategory_

    - : Type: Boolean

      Specifies whether the primary category path of the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeVariationInfo_

    - : Type: Boolean

      Specifies whether the variation information for the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeAttributeSetInfo_

    - : Type: Boolean

      Specifies whether the attribute set information for the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeQuantityRule_

    - : Type: Boolean

      Specifies whether the quantity rule information for the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeProductSellingModels_

    - : Type: Boolean

      Specifies whether product selling models are returned or not. The behavior of this parameter depends on whether you turn on the CommerceSubscription permission. If the permission is on, and if you set the parameter to `false` (or if you omit the parameter), product selling models are returned. If the permission is on, and if you set the parameter to `true`, product selling models are not returned. If the permission is off, product selling models are not returned, regardless of whether you omit the parameter or provide a value.

#### Return Value

Type: [`ConnectApi.ProductDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-detail.md)

#### Usage

This method respects buyer View Product entitlements and only users entitled to view product data can access it.

### `getProduct(webstoreId, productId, effectiveAccountId, fields, mediaGroups, excludeFields, excludeMedia, excludePrimaryProductCategory, excludeVariationInfo, excludeAttributeSetInfo, excludeQuantityRule, excludeProductSellingModels, noCache)`

Get detailed information for a product without its entitlement information.

#### API Version

64.0

Supported in API versions 64.0 to 65.0.

#### Available to Guest Users

64.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ProductDetail getProduct(String webstoreId, String productId, String effectiveAccountId, List<String> fields, List<String> mediaGroups, Boolean excludeFields, Boolean excludeMedia, Boolean excludePrimaryProductCategory, Boolean excludeVariationInfo, Boolean excludeAttributeSetInfo, Boolean excludeQuantityRule, Boolean excludeProductSellingModels, String noCache)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _productId_

    - : Type: String

      ID of the product.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of field names.

      If this list is unspecified, all fields are returned. There is no limit to the number of fields you can specify. The number of fields and number of characters in the field name may affect the URL size limit. If `excludeFields` and `fields` are specified, the `excludeFields` parameter takes precedence.

- _mediaGroups_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of developer names of media group records.

      If this list is empty or unspecified, all media groups are returned. If `excludeMedia` and `mediaGroups` are specified, the `excludeMedia` parameter takes precedence.

- _excludeFields_

    - : Type: Boolean

      Specifies whether the fields are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeMedia_

    - : Type: Boolean

      Specifies whether the media groups and default images of the product are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludePrimaryProductCategory_

    - : Type: Boolean

      Specifies whether the primary category path of the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeVariationInfo_

    - : Type: Boolean

      Specifies whether the variation information for the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeAttributeSetInfo_

    - : Type: Boolean

      Specifies whether the attribute set information for the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeQuantityRule_

    - : Type: Boolean

      Specifies whether the quantity rule information for the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeProductSellingModels_

    - : Type: Boolean

      Specifies whether product selling models are returned or not. The behavior of this parameter depends on whether you turn on the CommerceSubscription permission. If the permission is on, and if you set the parameter to `false` (or if you omit the parameter), product selling models are returned. If the permission is on, and if you set the parameter to `true`, product selling models are not returned. If the permission is off, product selling models are not returned, regardless of whether you omit the parameter or provide a value.

- _noCache_

    - : Type: String

      Specifies whether to ignore cached data and return the latest response (`true`) or not (`false`).

#### Return Value

Type: [`ConnectApi.ProductDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-detail.md)

#### Usage

This method respects buyer View Product entitlements and only users entitled to view product data can access it.

### `getProduct(webstoreId, productId, effectiveAccountId, fields, mediaGroups, excludeFields, excludeMedia, excludePrimaryProductCategory, excludeVariationInfo, excludeAttributeSetInfo, excludeQuantityRule, excludeProductSellingModels, excludeDynamicAttributeInfo, noCache)`

Get detailed information for a product without its entitlement information.

#### API Version

65.0

#### Available to Guest Users

65.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ProductDetail getProduct(String webstoreId, String productId, String effectiveAccountId, List<String> fields, List<String> mediaGroups, Boolean excludeFields, Boolean excludeMedia, Boolean excludePrimaryProductCategory, Boolean excludeVariationInfo, Boolean excludeAttributeSetInfo, Boolean excludeQuantityRule, Boolean excludeProductSellingModels, Boolean excludeDynamicAttributeInfo, String noCache)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _productId_

    - : Type: String

      ID of the product.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of field names.

      If this list is unspecified, all fields are returned. There is no limit to the number of fields you can specify. The number of fields and number of characters in the field name may affect the URL size limit. If `excludeFields` and `fields` are specified, the `excludeFields` parameter takes precedence.

- _mediaGroups_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of developer names of media group records.

      If this list is empty or unspecified, all media groups are returned. If `excludeMedia` and `mediaGroups` are specified, the `excludeMedia` parameter takes precedence.

- _excludeFields_

    - : Type: Boolean

      Specifies whether the fields are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeMedia_

    - : Type: Boolean

      Specifies whether the media groups and default images of the product are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludePrimaryProductCategory_

    - : Type: Boolean

      Specifies whether the primary category path of the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeVariationInfo_

    - : Type: Boolean

      Specifies whether the variation information for the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeAttributeSetInfo_

    - : Type: Boolean

      Specifies whether the attribute set information for the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeQuantityRule_

    - : Type: Boolean

      Specifies whether the quantity rule information for the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeProductSellingModels_

    - : Type: Boolean

      Specifies whether product selling models are returned or not. The behavior of this parameter depends on whether you turn on the CommerceSubscription permission. If the permission is on, and if you set the parameter to `false` (or if you omit the parameter), product selling models are returned. If the permission is on, and if you set the parameter to `true`, product selling models are not returned. If the permission is off, product selling models are not returned, regardless of whether you omit the parameter or provide a value.

- _excludeDynamicAttributeInfo_

    - : Type: Boolean

      Specifies whether the dynamic attribute information for the product is returned (`false`) or not (`true`). If unspecified, defaults to `true`. This behavior of this parameter depends on whether you turn on the Commerce Dynamic Bundles permission. If dynamic bundles are supported, and if you set the parameter to `false` (or if you omit the parameter), count is returned. If dynamic bundles are supported, and if you set the parameter to `true`, count is not returned. If dynamic bundles aren't supported, count isn't returned, regardless of whether you omit the parameter or provide a value.

- _noCache_

    - : Type: String

      Specifies whether to ignore cached data and return the latest response (`true`) or not (`false`).

#### Return Value

Type: [`ConnectApi.ProductDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-detail.md)

#### Usage

This method respects buyer View Product entitlements and only users entitled to view product data can access it.

### `getProductCategory(webstoreId, productCategoryId, effectiveAccountId, fields, excludeFields, mediaGroups, excludeMedia)`

Get a product category.

#### API Version

49.0

#### Available to Guest Users

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ProductCategoryDetail getProductCategory(String webstoreId, String productCategoryId, String effectiveAccountId, List<String> fields, Boolean excludeFields, List<String> mediaGroups, Boolean excludeMedia)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _productCategoryId_

    - : Type: String

      ID of the product category.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of field names.

      If this list is unspecified, all fields are returned. There is no limit to the number of fields you can specify. The number of fields and number of characters in the field name may affect the URL size limit. If `excludeFields` and `fields` are specified, the `excludeFields` parameter takes precedence.

- _excludeFields_

    - : Type: Boolean

      Specifies whether the fields are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _mediaGroups_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of developer names of media group records.

      If this list is empty or unspecified, all media groups are returned. If `excludeMedia` and `mediaGroups` are specified, the `excludeMedia` parameter takes precedence.

- _excludeMedia_

    - : Type: Boolean

      Specifies whether the media groups and default images of the product are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

#### Return Value

Type: [`ConnectApi.ProductCategoryDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-category-detail.md)

### `getProductCategoryChildren(webstoreId, effectiveAccountId, parentProductCategoryId, fields, excludeFields, mediaGroups, excludeMedia)`

Get product categories.

#### API Version

52.0

#### Available to Guest Users

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ProductCategoryDetailCollection getProductCategoryChildren(String webstoreId, String effectiveAccountId, String parentProductCategoryId, List<String> fields, Boolean excludeFields, List<String> mediaGroups, Boolean excludeMedia)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _parentProductCategoryId_

    - : Type: String

      ID of the product category for which you want to get all the children product categories. If `null`, returns all the top-level product categories for the store.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of field names.

      If this list is unspecified, all fields are returned. There is no limit to the number of fields you can specify. The number of fields and number of characters in the field name may affect the URL size limit. If `excludeFields` and `fields` are specified, the `excludeFields` parameter takes precedence.

- _excludeFields_

    - : Type: Boolean

      Specifies whether the fields are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _mediaGroups_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of developer names of media group records.

      If this list is empty or unspecified, all media groups are returned. If `excludeMedia` and `mediaGroups` are specified, the `excludeMedia` parameter takes precedence.

- _excludeMedia_

    - : Type: Boolean

      Specifies whether the media groups and default images of the product are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

#### Return Value

Type: [`ConnectApi.ProductCategoryDetailCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-category-detail-collection.md)

### `getProductCategoryPath(webstoreId, productCategoryId, effectiveAccountId)`

Get the product category path from the root category to the current category.

#### API Version

49.0

#### Available to Guest Users

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ProductCategoryPath getProductCategoryPath(String webstoreId, String productCategoryId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _productCategoryId_

    - : Type: String

      ID of the product category.

- _effectiveAccountId_

    - : Type: String

      If `null`, the default value is determined from context.ID of the buyer account or guest buyer profile for which the request is made. If unspecified, the default value is determined from context. This field is available in API version 65.0 and later.

#### Return Value

Type: [`ConnectApi.ProductCategoryPath`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-category-path.md)

#### Usage

This method respects buyer View Product entitlements and only users entitled to view product data can access it.

### `getProductChildCollection(webstoreId, productId, effectiveAccountId, fields, mediaGroups, excludeFields, excludeMedia, excludeAttributeSetInfo, excludeQuantityRule, pageToken, pageSize)`

Get a collection of child products related to a parent product.

#### API Version

57.0

#### Available to Guest Users

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ProductChildCollection getProductChildCollection(String webstoreId, String productId, String effectiveAccountId, List<String> fields, List<String> mediaGroups, Boolean excludeFields, Boolean excludeMedia, Boolean excludeAttributeSetInfo, Boolean excludeQuantityRule, String pageToken, Integer pageSize)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _productId_

    - : Type: String

      ID of the product.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made. If unspecified, the default value is determined from context.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of field names.

      If this list is empty or unspecified, all fields are returned. There’s no limit to the number of fields you can specify. The number of fields and number of characters in the field name may affect the URL size limit. If `excludeFields` and `fields` are specified, the `excludeFields` parameter takes precedence.

- _mediaGroups_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of developer names of media group records. Possible values:

      -   `Attachment`
      -   `productDetailImage`
      -   `productListImage`

      If this list is empty or unspecified, all media groups are returned. If `excludeMedia` and `mediaGroups` are specified, the `excludeMedia` parameter takes precedence.

      For product bundles, only the `producListImage` is returned.

- _excludeFields_

    - : Type: Boolean

      Specifies whether the fields are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeMedia_

    - : Type: Boolean

      Specifies whether the media groups and default images of the product are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeAttributeSetInfo_

    - : Type: Boolean

      Specifies whether the attribute set information for the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeQuantityRule_

    - : Type: Boolean

      Specifies whether the quantity rule information for the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _pageToken_

    - : Type: String

      Specifies the base64 encoded page token. Page tokens are returned as part of the response. If unspecified, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you don’t specify a value, the default size is 20.

#### Return Value

Type: [`ConnectApi.ProductChildCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-child-collection.md)

### `getProductChildCollection(webstoreId, productId, effectiveAccountId, fields, mediaGroups, excludeFields, excludeMedia, excludeAttributeSetInfo, excludeQuantityRule, includeProductSellingModels, includeRequiredChildrenOnly, excludeDynamicAttributeInfo, pageToken, pageSize, noCache)`

Get a collection of child products related to a parent product.

#### API Version

66.0

#### Available to Guest Users

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ProductChildCollection getProductChildCollection(String webstoreId, String productId, String effectiveAccountId, List<String> fields, List<String> mediaGroups, Boolean excludeFields, Boolean excludeMedia, Boolean excludeAttributeSetInfo, Boolean excludeQuantityRule, Boolean includeProductSellingModels, Boolean includeRequiredChildrenOnly, Boolean excludeDynamicAttributeInfo, String pageToken, Integer pageSize, String noCache)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _productId_

    - : Type: String

      ID of the product.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made. If unspecified, the default value is determined from context.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of field names.

      If this list is empty or unspecified, all fields are returned. There’s no limit to the number of fields you can specify. The number of fields and number of characters in the field name may affect the URL size limit. If `excludeFields` and `fields` are specified, the `excludeFields` parameter takes precedence.

- _mediaGroups_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of developer names of media group records. Possible values:

      -   `Attachment`
      -   `productDetailImage`
      -   `productListImage`

      If this list is empty or unspecified, all media groups are returned. If `excludeMedia` and `mediaGroups` are specified, the `excludeMedia` parameter takes precedence.

      For product bundles, only the `producListImage` is returned.

- _excludeFields_

    - : Type: Boolean

      Specifies whether the fields are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeMedia_

    - : Type: Boolean

      Specifies whether the media groups and default images of the product are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeAttributeSetInfo_

    - : Type: Boolean

      Specifies whether the attribute set information for the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _excludeQuantityRule_

    - : Type: Boolean

      Specifies whether the quantity rule information for the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _includeProductSellingModels_

    - : Type: Boolean

      Specifies whether product selling models are returned or not. The behavior of this parameter depends on whether you turn on the CommerceSubscription permission. If the permission is on, and if you set the parameter to `false` (or if you omit the parameter), product selling models are returned. If the permission is on, and if you set the parameter to `true`, product selling models are not returned. If the permission is off, product selling models are not returned, regardless of whether you omit the parameter or provide a value.

- _includeRequiredChildrenOnly_

    - : Type: Boolean

      Specifies whether to include only the required children for the product (`true`) or not (`false`). If unspecified, defaults to `true`.

- _excludeDynamicAttributeInfo_

    - : Type: Boolean

      Specifies whether to exclue the dynamic attribute information for the product (`true`) or not (`false`). If unspecified, defaults to `true`.

- _pageToken_

    - : Type: String

      Specifies the base64 encoded page token. Page tokens are returned as part of the response. If unspecified, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you don’t specify a value, the default size is 20.

- _noCache_

    - : Type: String

      Specifies whether to ignore cached data and return the latest response (`true`) or not (`false`).

#### Return Value

Type: [`ConnectApi.ProductChildCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-child-collection.md)

### `getProducts(webstoreId, effectiveAccountId, ids, skus, fields, excludeMedia, excludePrices)`

 Get fields, prices, and default images for a list of products. 

#### API Version

54.0

Supported in API versions 54.0 to 63.0.

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ProductOverviewCollection getProducts(String webstoreId, String effectiveAccountId, List<String> ids, List<String> skus, List<String> fields, Boolean excludeMedia, Boolean excludePrices)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made. If unspecified, the default value is determined from context.

- _ids_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of product IDs. Specify either a list of up to 20 product IDs or SKUs, but not both.

- _skus_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of SKUs. Specify either a list of up to 20 SKUs or product IDs, but not both.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of field names to return for each product. If the list is empty or not specified, all fields are returned. You can specify any number of fields.

- _excludeMedia_

    - : Type: Boolean

      Specifies whether default images are returned for the products (`false`) or not (`true`). The default is `false`.

- _excludePrices_

    - : Type: Boolean

      Specifies whether prices are returned for the products (`false`) or not (`true`). The default is `false`.

      In version 58.0 and later, prices aren’t returned for products regardless of this parameter. To get pricing information for products in version 58.0 and later, use the [CommerceStorePricing Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-commercestorepricing-static-methods.md#commercestorepricing-class).

#### Return Value

Type: [`ConnectApi.ProductOverviewCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-overview-collection.md)

### `getProducts(webstoreId, effectiveAccountId, ids, skus, fields, excludeMedia)`

Get fields and default images for a list of products.

#### API Version

58.0

Supported in API versions 58.0 to 62.0.

#### Available to Guest Users

58.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ProductOverviewCollection getProducts(String webstoreId, String effectiveAccountId, List<String> ids, List<String> skus, List<String> fields, Boolean excludeMedia)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _ids_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of product IDs. Specify either a list of up to 20 product IDs or SKUs, but not both.

- _skus_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of SKUs. Specify either a list of up to 20 SKUs or product IDs, but not both.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of field names to return for each product. If the list is empty or not specified, all fields are returned. You can specify any number of fields.

- _excludeMedia_

    - : Type: Boolean

      Specifies whether default images are returnedSpecifies whether the media groups and default images of the product are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

#### Return Value

Type: [`ConnectApi.ProductOverviewCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-overview-collection.md)

### `getProducts(webstoreId, effectiveAccountId, ids, skus, fields, excludeMedia, includeQuantityRule, includeProductSellingModels, includeAttributeSetInfo, includeGroupByAttributeVariationInfo)`

Get fields and default images for a list of products.

#### API Version

63.0

Supported in API versions 63.0 to 64.0.

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ProductOverviewCollection getProducts(String webstoreId, String effectiveAccountId, List<String> ids, List<String> skus, List<String> fields, Boolean excludeMedia, Boolean includeQuantityRule, Boolean includeProductSellingModels, Boolean includeAttributeSetInfo, Boolean includeGroupByAttributeVariationInfo)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _ids_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of product IDs. Specify either a list of up to 20 product IDs or SKUs, but not both.

- _skus_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of skus. Specify either a list of up to 20 SKUs or product IDs, but not both.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of field names to return for each product. If the list is empty or not specified, all fields are returned. You can specify any number of fields.

- _excludeMedia_

    - : Type: Boolean

      Specifies whether the media groups and default images of the product are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _includeQuantityRule_

    - : Type: Boolean

      Specifies whether the quantity rule information for the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _includeProductSellingModels_

    - : Type: Boolean

      Specifies whether product selling models are returned (`true`) or not (`false`). The behavior of this parameter depends on whether you turn on the CommerceSubscription permission. If the permission is on, and if you set the parameter to `false` (or if you omit the parameter), product selling models are returned. If the permission is on, and if you set the parameter to `true`, product selling models are not returned. If the permission is off, product selling models are not returned, regardless of whether you omit the parameter or provide a value.

- _includeAttributeSetInfo_

    - : Type: Boolean

      Specifies whether the attribute set information for the product is returned (`true`) or not (`false`). If unspecified, defaults to `false`.

- _includeGroupByAttributeVariationInfo_

    - : Type: Boolean

      Specifies whether the attribute set information for the product is returned (`true`) or not (`false`). If unspecified, defaults to `false`.

#### Return Value

Type: [`ConnectApi.ProductOverviewCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-overview-collection.md)

### `getProducts(webstoreId, effectiveAccountId, ids, skus, fields, excludeMedia, includeQuantityRule, includeProductSellingModels, includeAttributeSetInfo, includeGroupByAttributeVariationInfo, noCache)`

Get fields and default images for a list of products.

#### API Version

64.0

#### Available to Guest Users

64.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ProductOverviewCollection getProducts(String webstoreId, String effectiveAccountId, List<String> ids, List<String> skus, List<String> fields, Boolean excludeMedia, Boolean includeQuantityRule, Boolean includeProductSellingModels, Boolean includeAttributeSetInfo, Boolean includeGroupByAttributeVariationInfo, String noCache)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.

- _ids_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of product IDs. Specify either a list of up to 20 product IDs or SKUs, but not both.

- _skus_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of skus. Specify either a list of up to 20 SKUs or product IDs, but not both.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Comma-separated list of field names to return for each product. If the list is empty or not specified, all fields are returned. You can specify any number of fields.

- _excludeMedia_

    - : Type: Boolean

      Specifies whether the media groups and default images of the product are returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _includeQuantityRule_

    - : Type: Boolean

      Specifies whether the quantity rule information for the product is returned (`false`) or not (`true`). If unspecified, defaults to `false`.

- _includeProductSellingModels_

    - : Type: Boolean

      Specifies whether product selling models are returned (`true`) or not (`false`). The behavior of this parameter depends on whether you turn on the CommerceSubscription permission. If the permission is on, and if you set the parameter to `false` (or if you omit the parameter), product selling models are returned. If the permission is on, and if you set the parameter to `true`, product selling models are not returned. If the permission is off, product selling models are not returned, regardless of whether you omit the parameter or provide a value.

- _includeAttributeSetInfo_

    - : Type: Boolean

      Specifies whether the attribute set information for the product is returned (`true`) or not (`false`). If unspecified, defaults to `false`.

- _includeGroupByAttributeVariationInfo_

    - : Type: Boolean

      Specifies whether the attribute set information for the product is returned (`true`) or not (`false`). If unspecified, defaults to `false`.

- _noCache_

    - : Type: String

      Specifies whether to ignore cached data and return the latest response (`true`) or not (`false`).

#### Return Value

Type: [`ConnectApi.ProductOverviewCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-overview-collection.md)

