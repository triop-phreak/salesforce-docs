---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 895d1652a58fd0961ce081444fc641a2de62755dd32630a095fbd05159138293
title: CommerceSearch Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-commercesearch-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-commercesearch-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3974e5c5f9357ef6bd9c80e77c4dbddfa89b7a93d5eaa01b126d516c23b17f4f
products:
  - Salesforce Platform
---

# CommerceSearch Class

Get sort rules for the live search index. Get product search suggestions. Search products.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## CommerceSearch Methods

These methods are for `CommerceSearch`. All methods are static.

-   **[getSortRules(webstoreId)](#getsortruleswebstoreid)**  


    Get sort rules for the live index.

-   **[getSuggestions(webstoreId, effectiveAccountId, searchTerm, maxResults)](#getsuggestionswebstoreid-effectiveaccountid-searchterm-maxresults)**  


    Get suggestions for product searches.

-   **[getSuggestions(webstoreId, effectiveAccountId, searchTerm, maxResults, includeSuggestedProducts, maxSuggestedProducts)](#getsuggestionswebstoreid-effectiveaccountid-searchterm-maxresults-includesuggestedproducts-maxsuggestedproducts)**  


    Get suggestions for product searches.

-   **[getSuggestions(webstoreId, effectiveAccountId, searchTerm, maxResults, includeSuggestedProducts, maxSuggestedProducts, suggestedFields)](#getsuggestionswebstoreid-effectiveaccountid-searchterm-maxresults-includesuggestedproducts-maxsuggestedproducts-suggestedfields)**  


    Get suggestions for product searches.

-   **[getSuggestions(webstoreId, effectiveAccountId, searchTerm, maxResults, includeSuggestedProducts, maxSuggestedProducts, suggestedFields, includeSuggestedTerms, popularProductsCategoryId)](#getsuggestionswebstoreid-effectiveaccountid-searchterm-maxresults-includesuggestedproducts-maxsuggestedproducts-suggestedfields-includesuggestedterms-popularproductscategoryid)**  


    Get suggestions for product searches.

-   **[searchProducts(webstoreId, effectiveAccountId, productSearchInput)](#searchproductswebstoreid-effectiveaccountid-productsearchinput)**  


    Search products.


### `getSortRules(webstoreId)`

Get sort rules for the live index.

#### API Version

52.0

#### Available to Guest Users

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.SortRulesCollection getSortRules(String webstoreId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

#### Return Value

Type: [`ConnectApi.SortRulesCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-sort-rules-collection-output.md)

### `getSuggestions(webstoreId, effectiveAccountId, searchTerm, maxResults)`

Get suggestions for product searches.

#### API Version

52.0

#### Available to Guest Users

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ProductSearchSuggestionsResults getSuggestions(String webstoreId, String effectiveAccountId, String searchTerm, Integer maxResults)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _searchTerm_

    - : Type: String

      Search term with up to 100 characters. If specified, the service returns autocomplete suggestions from the user’s recent searches. If unspecified, the service returns suggestions from the user’s recent searches.

- _maxResults_

    - : Type: Integer

      Maximum number of suggestions. Values are from 1 through 10. If unspecified, defaults to 10.

#### Return Value

Type: [`ConnectApi.ProductSearchSuggestionsResults`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-search-suggestions-results.md)

### `getSuggestions(webstoreId, effectiveAccountId, searchTerm, maxResults, includeSuggestedProducts, maxSuggestedProducts)`

Get suggestions for product searches.

#### API Version

58.0

#### Available to Guest Users

58.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ProductSearchSuggestionsResults getSuggestions(String webstoreId, String effectiveAccountId, String searchTerm, Integer maxResults, Boolean includeSuggestedProducts, Integer maxSuggestedProducts)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _searchTerm_

    - : Type: String

      Search term with up to 100 characters. If specified, the service returns autocomplete suggestions from the user’s recent searches. If unspecified, the service returns suggestions from the user’s recent searches.

- _maxResults_

    - : Type: Integer

      Maximum number of suggestions. Values are from 1 through 10. If unspecified, defaults to 10.

- _includeSuggestedProducts_

    - : Type: Boolean

      Specifies whether a search term returns product suggestions (`true`) or not (`false`). If unspecified, defaults to `false`. If `true`, the service returns the suggested product IDs.

- _maxSuggestedProducts_

    - : Type: String

      Maximum number of product suggestions. Values are from 1 through 10. If unspecified, defaults to 6.

#### Return Value

Type: [`ConnectApi.ProductSearchSuggestionsResults`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-search-suggestions-results.md)

### `getSuggestions(webstoreId, effectiveAccountId, searchTerm, maxResults, includeSuggestedProducts, maxSuggestedProducts, suggestedFields)`

Get suggestions for product searches.

#### API Version

59.0

#### Available to Guest Users

50.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ProductSearchSuggestionsResults getSuggestions(String webstoreId, String effectiveAccountId, String searchTerm, Integer maxResults, Boolean includeSuggestedProducts, Integer maxSuggestedProducts, List<String> suggestedFields)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _searchTerm_

    - : Type: String

      Search term with up to 100 characters. If specified, the service returns autocomplete suggestions from the user’s recent searches. If unspecified, the service returns suggestions from the user’s recent searches.

- _maxResults_

    - : Type: Integer

      Maximum number of suggestions. Values are from 1 through 10. If unspecified, defaults to 10.

- _includeSuggestedProducts_

    - : Type: Boolean

      Specifies whether a search term returns product suggestions (`true`) or not (`false`). If unspecified, defaults to `false`. If `true`, the service returns the suggested product IDs.

- _maxSuggestedProducts_

    - : Type: Integer

      Maximum number of product suggestions. Values are from 1 through 10. If unspecified, defaults to 6.

- _suggestedFields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of field names recommended for inclusion in the response based on the search context.

#### Return Value

Type: [`ConnectApi.ProductSearchSuggestionsResults`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-search-suggestions-results.md)

### `getSuggestions(webstoreId, effectiveAccountId, searchTerm, maxResults, includeSuggestedProducts, maxSuggestedProducts, suggestedFields, includeSuggestedTerms, popularProductsCategoryId)`

Get suggestions for product searches.

#### API Version

64.0

#### Available to Guest Users

50.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ProductSearchSuggestionsResults getSuggestions(String webstoreId, String effectiveAccountId, String searchTerm, Integer maxResults, Boolean includeSuggestedProducts, Integer maxSuggestedProducts, List<String> suggestedFields, Boolean includeSuggestedTerms, String popularProductsCategoryId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _searchTerm_

    - : Type: String

      Search term with up to 100 characters. If specified, the service returns autocomplete suggestions from the user’s recent searches. If unspecified, the service returns suggestions from the user’s recent searches.

- _maxResults_

    - : Type: Integer

      Maximum number of suggestions. Values are from 1 through 10. If unspecified, defaults to 10.

- _includeSuggestedProducts_

    - : Type: Boolean

      Specifies whether a search term returns product suggestions (`true`) or not (`false`). If unspecified, defaults to `false`. If `true`, the service returns the suggested product IDs.

- _maxSuggestedProducts_

    - : Type: Integer

      Maximum number of product suggestions. Values are from 1 through 10. If unspecified, defaults to 6.

- _suggestedFields_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of field names recommended for inclusion in the response based on the search context.

- _includeSuggestedTerms_

    - : Type: Boolean

      Specifies whether a request returns search term suggestions (`true`) or not (`false`). If unspecified, defaults to `true`. The value returned can include recent or popular term suggestions. At least one of `includeSuggestedTerms` or `includeSuggestedProducts` must be set to `true`.

- _popularProductsCategoryId_

    - : Type: String

      ID of the category that identifies a store's popular products. This category can be configured on the search input component. If `popularProducts​CategoryId` is populated, the search term for a request is empty, and `includeSuggested​Products` is `true`, product suggestions are returned from the specified category. If a search term is specified, `popularProducts​CategoryId` is ignored and suggestions are based on the search term instead.

#### Return Value

Type: [`ConnectApi.ProductSearchSuggestionsResults`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-search-suggestions-results.md)

### `searchProducts(webstoreId, effectiveAccountId, productSearchInput)`

Search products.

#### API Version

52.0

#### Available to Guest Users

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ProductSearchResults searchProducts(String webstoreId, String effectiveAccountId, ConnectApi.ProductSearchInput productSearchInput)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _productSearchInput_

    - : Type: [`ConnectApi.ProductSearchInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-product-search.md)

      A `ConnectApi.ProductSearchInput` body with either a category ID or search terms.

#### Return Value

Type: [`ConnectApi.ProductSearchResults`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-search-results.md)

#### Usage

Searching products respects buyer View Product entitlements and only users entitled to view product data can access this resource.

