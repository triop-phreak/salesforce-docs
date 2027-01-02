---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a389d686128ecb7aea816ba17a629258b1107b4b6277afbc581b329dd797ebdf
title: CommerceSearchConnectFamily Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-commercesearchconnectfamily-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-commercesearchconnectfamily-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1e50a38d11be94da9e420bff5213656b4ce4269f90e0f8dfe31238e07334b52
products:
  - Salesforce Platform
---

# CommerceSearchConnectFamily Class

Search products by search term or category in a webstore.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## CommerceSearchConnectFamily Methods

These methods are for `CommerceSearchConnectFamily`. All methods are static.

-   **[searchProducts(webstoreId, searchTerm, categoryId, sortRuleId, grouping, fields, refinements, pageParam, pageSize, effectiveAccountId, includeQuantityRule)](#searchproductswebstoreid-searchterm-categoryid-sortruleid-grouping-fields-refinements-pageparam-pagesize-effectiveaccountid-includequantityrule)**  


    Search products by search term or category in a webstore.

-   **[searchProducts(webstoreId, searchTerm, categoryId, sortRuleId, searchFields, grouping, fields, refinements, page, pageSize, effectiveAccountId, effectiveBuyerGroupIds, includeQuantityRule, includeProduct​VariationInfo)](#searchproductswebstoreid-searchterm-categoryid-sortruleid-searchfields-grouping-fields-refinements-page-pagesize-effectiveaccountid-effectivebuyergroupids-includequantityrule-includeproductvariationinfo)**  


    Search products by search term or category in a webstore.


### `searchProducts(webstoreId, searchTerm, categoryId, sortRuleId, grouping, fields, refinements, pageParam, pageSize, effectiveAccountId, includeQuantityRule)`

Search products by search term or category in a webstore.

#### API Version

58.0

#### Available to Guest Users

58.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CommerceProductSearchResults searchProducts(String webstoreId, String searchTerm, String categoryId, String sortRuleId, String grouping, List<String> fields, String refinements, Integer pageParam, Integer pageSize, String effectiveAccountId, Boolean includeQuantityRule)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _searchTerm_

    - : Type: String

      List of up to 32 space-separated search terms.

- _categoryId_

    - : Type: String

      Category ID returns results for products in this category or its subcategories.

- _sortRuleId_

    - : Type: String

      ID of the sort rule that specifies the order of products in the search results. If unspecified, the default sort type is relevancy.

- _grouping_

    - : Type: String

      Grouping option for search results. If unspecified, the default is the value specified in **Search** | **Results Display Settings** | **Results Grouping**.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Product fields to return in search results. Search results include fields you have access to.

- _refinements_

    - : Type: String

      List up to nine refinements (facets) for search results. Buyers or shoppers can select up to 20 values for each refinement. The `refinements` parameter is encoded as a Base64 string from the JSON representation of [ConnectApi.DistinctValueRefinementInput](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-distinct-value-refinement.md) .

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 200. If unspecified, defaults to 20.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made. If unspecified, the default value is determined from context.

- _includeQuantityRule_

    - : Type: Boolean

      Specifies whether to include purchase quantity rule information for products in search results (`true`) or not (`false`). If unspecified, defaults to `false`.

#### Return Value

Type: [`ConnectApi.CommerceProductSearchResults`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-commerce-product-search-results.md)

#### Usage

Searching products respects buyer View Product entitlements and only users entitled to view product data can access this resource.

### `searchProducts(webstoreId, searchTerm, categoryId, sortRuleId, searchFields, grouping, fields, refinements, page, pageSize, effectiveAccountId, effectiveBuyerGroupIds, includeQuantityRule, includeProduct​VariationInfo)`

Search products by search term or category in a webstore.

#### API Version

58.0

#### Available to Guest Users

58.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CommerceProductSearchResults searchProducts(String webstoreId, String searchTerm, List<String> searchFields, String categoryId, String sortRuleId, String grouping, List<String> fields, String refinements, Integer page, Integer pageSize, String effectiveAccountId, List<String> effectiveBuyerGroupIds, Boolean includeQuantityRule, Boolean includeProductVariationInfo)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _searchTerm_

    - : Type: String

      List of up to 32 space-separated search terms.

- _categoryId_

    - : Type: String

      Category ID returns results for products in this category or its subcategories.

- _sortRuleId_

    - : Type: String

      ID of the sort rule that specifies the order of products in the search results. If unspecified, the default sort type is relevancy.

- _grouping_

    - : Type: String

      Grouping option for search results. If unspecified, the default is the value specified in **Search** | **Results Display Settings** | **Results Grouping**.

- _fields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      Product fields to return in search results. Search results include fields you have access to.

- _refinements_

    - : Type: String

      List up to nine refinements (facets) for search results. Buyers or shoppers can select up to 20 values for each refinement. The `refinements` parameter is encoded as a Base64 string from the JSON representation of [ConnectApi.DistinctValueRefinementInput](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-distinct-value-refinement.md) .

- _page_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you don’t specify a value or if you specify 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 200. If unspecified, defaults to 20.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made. If unspecified, the default value is determined from context.

- _includeQuantityRule_

    - : Type: Boolean

      Specifies whether to include purchase quantity rule information for products in search results (`true`) or not (`false`). If unspecified, defaults to `false`.

- _includeProduct​VariationInfo_

    - : Type: Boolean

      Specifies whether to include product variation information in search results (`true`) or not (`false`). If unspecified, defaults to `false`.

- _effectiveBuyerGroupIds_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List containing an ID of the buyer group for which the request is made. This parameter accepts only a single ID in the list.

- _searchFields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      The subset of searchable fields to search. Only the fields specified in this parameter are searched. If you don't specify this parameter, or if the fields specified are invalid, all searchable fields are searched. To use the `searchFields` parameter, you must also specify the `searchTerm` parameter. The variation attribute field is not supported by the `searchFields` parameter.

#### Return Value

Type: [`ConnectApi.CommerceProductSearchResults`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-commerce-product-search-results.md)

#### Usage

Searching products respects buyer View Product entitlements and only users entitled to view product data can access this resource.

