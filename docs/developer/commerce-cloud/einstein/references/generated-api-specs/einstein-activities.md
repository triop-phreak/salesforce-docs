---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73ed3e6636e91dbb82ba48722b32c5c2ea1a9f5755473d21573b5589a752a424
title: Einstein Activities
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/einstein/references/generated-api-specs/einstein-activities.md
canonical_url: https://developer.salesforce.com/docs/commerce/einstein-api/references/einstein-activities
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b9c632b28b73a6e53faa40e84c81bd1d76111f2c83053589c046e1e23be63b5
products:
  - B2C Commerce
---
Einstein Activities

# Einstein Activities

Use the Einstein engine to track shopper activity.

**Version:** v3

## Servers

*   `https://api.cquotient.com/v3`

## Operations

### POST sendViewReco

`POST /activities/{siteId}/viewReco`

Operation ID: `sendViewReco`.

Notifies the Einstein engine when a shopper views a set of recommendations.

#### Parameters

*   `siteId` (path, string, required) The Einstein site ID. Locate this ID in the upper-right corner of the [Einstein Configurator](https://configurator.cquotient.com). The ID has the format `xxxx-<Commerce Cloud Site ID>`.
*   `x-cq-client-id` (header, string, required) Make sure to pass the `x-cq-client-id` header with your API Client ID from Account Manager. Locate this value in Business Manager under **Administration** > **Site Development** > **Open Commerce API Settings**. This settings page displays a JSON object containing the current OCAPI configuration. You can use any of the values in a `client_id` field, but it's better to create one specifically for Einstein API calls.

#### Request body (required)

Media type: `application/json`. Schema: `object`.

*   `recommenderName` (_string_, required) The name of the recommender used in the recommendation request.
*   `__recoUUID` (_string_, required) The UUID that was returned in the recommendation response.
*   `products` (_array of ProductForView_, required) The product recommendations that the shopper viewed.
*   `userId` (_UserIdParam_)
*   `cookieId` (_CookieIdParam_)
*   `clientIp` (_ClientIpParam_)
*   `clientUserAgent` (_ClientUserAgentParam_)
*   `realm` (_RealmParam_)
*   `instanceType` (_InstanceTypeParam_)

#### Responses

*   **200** A successful response contains a UUID for the given shopper.
    
    Media type: `application/json`. Schema: `ActivityResponse`.
    
*   **400** A validation error response contains an array of invalid parameters.
    
    Media type: `application/json`. Schema: `ValidationError`.
    

### POST sendClickReco

`POST /activities/{siteId}/clickReco`

Operation ID: `sendClickReco`.

Notifies the Einstein engine when a shopper clicks a recommendation.

#### Parameters

*   `siteId` (path, string, required) The Einstein site ID. Locate this ID in the upper-right corner of the [Einstein Configurator](https://configurator.cquotient.com). The ID has the format `xxxx-<Commerce Cloud Site ID>`.
*   `x-cq-client-id` (header, string, required) Make sure to pass the `x-cq-client-id` header with your API Client ID from Account Manager. Locate this value in Business Manager under **Administration** > **Site Development** > **Open Commerce API Settings**. This settings page displays a JSON object containing the current OCAPI configuration. You can use any of the values in a `client_id` field, but it's better to create one specifically for Einstein API calls.

#### Request body (required)

Media type: `application/json`. Schema: `object`.

*   `recommenderName` (_string_, required) The name of the recommender used in the recommendation request.
*   `__recoUUID` (_string_, required) The UUID that was returned in the recommendation response.
*   `product` (_ProductForView_, required)
*   `userId` (_UserIdParam_)
*   `cookieId` (_CookieIdParam_)
*   `clientIp` (_ClientIpParam_)
*   `clientUserAgent` (_ClientUserAgentParam_)
*   `realm` (_RealmParam_)
*   `instanceType` (_InstanceTypeParam_)

#### Responses

*   **200** A successful response contains a UUID for the given shopper.
    
    Media type: `application/json`. Schema: `ActivityResponse`.
    
*   **400** A validation error response contains an array of invalid parameters.
    
    Media type: `application/json`. Schema: `ValidationError`.
    

### POST sendViewProduct

`POST /activities/{siteId}/viewProduct`

Operation ID: `sendViewProduct`.

Notifies the Einstein engine when a shopper opens a product page.

#### Parameters

*   `siteId` (path, string, required) The Einstein site ID. Locate this ID in the upper-right corner of the [Einstein Configurator](https://configurator.cquotient.com). The ID has the format `xxxx-<Commerce Cloud Site ID>`.
*   `x-cq-client-id` (header, string, required) Make sure to pass the `x-cq-client-id` header with your API Client ID from Account Manager. Locate this value in Business Manager under **Administration** > **Site Development** > **Open Commerce API Settings**. This settings page displays a JSON object containing the current OCAPI configuration. You can use any of the values in a `client_id` field, but it's better to create one specifically for Einstein API calls.

#### Request body (required)

Media type: `application/json`. Schema: `object`.

*   `product` (_ProductForView_, required)
*   `userId` (_UserIdParam_)
*   `cookieId` (_CookieIdParam_)
*   `clientIp` (_ClientIpParam_)
*   `clientUserAgent` (_ClientUserAgentParam_)
*   `realm` (_RealmParam_)
*   `instanceType` (_InstanceTypeParam_)

#### Responses

*   **200** A successful response contains a UUID for the given shopper.
    
    Media type: `application/json`. Schema: `ActivityResponse`.
    
*   **400** A validation error response contains an array of invalid parameters.
    
    Media type: `application/json`. Schema: `ValidationError`.
    

### POST sendAddToCart

`POST /activities/{siteId}/addToCart`

Operation ID: `sendAddToCart`.

Notifies the Einstein engine when a shopper adds an item to their cart.

#### Parameters

*   `siteId` (path, string, required) The Einstein site ID. Locate this ID in the upper-right corner of the [Einstein Configurator](https://configurator.cquotient.com). The ID has the format `xxxx-<Commerce Cloud Site ID>`.
*   `x-cq-client-id` (header, string, required) Make sure to pass the `x-cq-client-id` header with your API Client ID from Account Manager. Locate this value in Business Manager under **Administration** > **Site Development** > **Open Commerce API Settings**. This settings page displays a JSON object containing the current OCAPI configuration. You can use any of the values in a `client_id` field, but it's better to create one specifically for Einstein API calls.

#### Request body (required)

Media type: `application/json`. Schema: `object`.

*   `products` (_array of object_, required) The products that the shopper has added to their cart.
    *   `id` (_string_, required) A unique identifier for the given product.
    *   `sku` (_string_, required) A unique identifier for a sellable unit of the given product, when applicable.
    *   `price` (_number_, required) The discounted or negotiated price of each individual unit of the product.
    *   `originalPrice` (_number_, required) The price of each individual unit of the product.
    *   `quantity` (_integer_, required) The total number of items in the cart for the product.
*   `source` (_SourceParam_)
*   `userId` (_UserIdParam_)
*   `cookieId` (_CookieIdParam_)
*   `clientIp` (_ClientIpParam_)
*   `clientUserAgent` (_ClientUserAgentParam_)
*   `realm` (_RealmParam_)
*   `instanceType` (_InstanceTypeParam_)

#### Responses

*   **200** A successful response contains a UUID for the given shopper.
    
    Media type: `application/json`. Schema: `ActivityResponse`.
    
*   **400** A validation error response contains an array of invalid parameters.
    
    Media type: `application/json`. Schema: `ValidationError`.
    

### POST sendViewSearch

`POST /activities/{siteId}/viewSearch`

Operation ID: `sendViewSearch`.

Notifies the Einstein engine when a shopper is looking at the results of their search.

#### Parameters

*   `siteId` (path, string, required) The Einstein site ID. Locate this ID in the upper-right corner of the [Einstein Configurator](https://configurator.cquotient.com). The ID has the format `xxxx-<Commerce Cloud Site ID>`.
*   `x-cq-client-id` (header, string, required) Make sure to pass the `x-cq-client-id` header with your API Client ID from Account Manager. Locate this value in Business Manager under **Administration** > **Site Development** > **Open Commerce API Settings**. This settings page displays a JSON object containing the current OCAPI configuration. You can use any of the values in a `client_id` field, but it's better to create one specifically for Einstein API calls.

#### Request body (required)

Media type: `application/json`. Schema: `object`.

*   `searchText` (_string_, required) The text that the shopper searched for.
*   `products` (_array of ProductForView_, required) The products that the shopper is viewing on a search results page.
*   `userId` (_UserIdParam_)
*   `cookieId` (_CookieIdParam_)
*   `clientIp` (_ClientIpParam_)
*   `clientUserAgent` (_ClientUserAgentParam_)
*   `realm` (_RealmParam_)
*   `instanceType` (_InstanceTypeParam_)
*   `correlationId` (_CorrelationIDParam_)
*   `sortingRule` (_SortingRuleData_)
*   `itemRange` (_ItemRangeData_)
*   `showProducts` (_ShowProductsParam_)
*   `locale` (_string_) A descriptor that combines language and country codes. If using [Einstein Search Recommendations](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_search_recommendations.htm), the locale must match a locale defined in Business Manager. The locale typically follows ISO standards, such as ISO 639 for the language and ISO 3166 for the country. The locale can also just refer to a language code as a default if there is no specific match for a country.

#### Responses

*   **200** A successful response contains a UUID for the given shopper.
    
    Media type: `application/json`. Schema: `ActivityResponse`.
    
*   **400** A validation error response contains an array of invalid parameters.
    
    Media type: `application/json`. Schema: `ValidationError`.
    

### POST sendClickSearch

`POST /activities/{siteId}/clickSearch`

Operation ID: `sendClickSearch`.

Notifies the Einstein engine when a shopper clicks a search result.

#### Parameters

*   `siteId` (path, string, required) The Einstein site ID. Locate this ID in the upper-right corner of the [Einstein Configurator](https://configurator.cquotient.com). The ID has the format `xxxx-<Commerce Cloud Site ID>`.
*   `x-cq-client-id` (header, string, required) Make sure to pass the `x-cq-client-id` header with your API Client ID from Account Manager. Locate this value in Business Manager under **Administration** > **Site Development** > **Open Commerce API Settings**. This settings page displays a JSON object containing the current OCAPI configuration. You can use any of the values in a `client_id` field, but it's better to create one specifically for Einstein API calls.

#### Request body (required)

Media type: `application/json`. Schema: `object`.

*   `searchText` (_string_, required) The text that the shopper searched for.
*   `product` (_ProductForView_, required)
*   `userId` (_UserIdParam_)
*   `cookieId` (_CookieIdParam_)
*   `clientIp` (_ClientIpParam_)
*   `clientUserAgent` (_ClientUserAgentParam_)
*   `realm` (_RealmParam_)
*   `instanceType` (_InstanceTypeParam_)
*   `correlationId` (_CorrelationIDParam_)

#### Responses

*   **200** A successful response contains a UUID for the given shopper.
    
    Media type: `application/json`. Schema: `ActivityResponse`.
    
*   **400** A validation error response contains an array of invalid parameters.
    
    Media type: `application/json`. Schema: `ValidationError`.
    

### POST sendViewPage

`POST /activities/{siteId}/viewPage`

Operation ID: `sendViewPage`.

Notifies the Einstein engine when a shopper views a page that doesn't fit another activity.

#### Parameters

*   `siteId` (path, string, required) The Einstein site ID. Locate this ID in the upper-right corner of the [Einstein Configurator](https://configurator.cquotient.com). The ID has the format `xxxx-<Commerce Cloud Site ID>`.
*   `x-cq-client-id` (header, string, required) Make sure to pass the `x-cq-client-id` header with your API Client ID from Account Manager. Locate this value in Business Manager under **Administration** > **Site Development** > **Open Commerce API Settings**. This settings page displays a JSON object containing the current OCAPI configuration. You can use any of the values in a `client_id` field, but it's better to create one specifically for Einstein API calls.

#### Request body (required)

Media type: `application/json`. Schema: `object`.

*   `userId` (_UserIdParam_)
*   `cookieId` (_CookieIdParam_)
*   `clientIp` (_ClientIpParam_)
*   `clientUserAgent` (_ClientUserAgentParam_)
*   `realm` (_RealmParam_)
*   `instanceType` (_InstanceTypeParam_)

#### Responses

*   **200** A successful response contains a UUID for the given shopper.
    
    Media type: `application/json`. Schema: `ActivityResponse`.
    
*   **400** A validation error response contains an array of invalid parameters.
    
    Media type: `application/json`. Schema: `ValidationError`.
    

### POST sendViewCategory

`POST /activities/{siteId}/viewCategory`

Operation ID: `sendViewCategory`.

Notifies the Einstein engine when a shopper is looking at a category listing page.

#### Parameters

*   `siteId` (path, string, required) The Einstein site ID. Locate this ID in the upper-right corner of the [Einstein Configurator](https://configurator.cquotient.com). The ID has the format `xxxx-<Commerce Cloud Site ID>`.
*   `x-cq-client-id` (header, string, required) Make sure to pass the `x-cq-client-id` header with your API Client ID from Account Manager. Locate this value in Business Manager under **Administration** > **Site Development** > **Open Commerce API Settings**. This settings page displays a JSON object containing the current OCAPI configuration. You can use any of the values in a `client_id` field, but it's better to create one specifically for Einstein API calls.

#### Request body (required)

Media type: `application/json`. Schema: `object`.

*   `category` (_CategoryParam_, required)
*   `products` (_array of ProductForView_, required) The products that the shopper is viewing on a category listing page.
*   `userId` (_UserIdParam_)
*   `cookieId` (_CookieIdParam_)
*   `clientIp` (_ClientIpParam_)
*   `clientUserAgent` (_ClientUserAgentParam_)
*   `realm` (_RealmParam_)
*   `instanceType` (_InstanceTypeParam_)
*   `correlationId` (_CorrelationIDCategoryParam_)
*   `sortingRule` (_SortingRuleData_)
*   `itemRange` (_ItemRangeData_)
*   `showProducts` (_ShowProductsParam_)

#### Responses

*   **200** A successful response contains a UUID for the given shopper.
    
    Media type: `application/json`. Schema: `ActivityResponse`.
    
*   **400** A validation error response contains an array of invalid parameters.
    
    Media type: `application/json`. Schema: `ValidationError`.
    

### POST sendClickCategory

`POST /activities/{siteId}/clickCategory`

Operation ID: `sendClickCategory`.

Notifies the Einstein engine when a shopper clicks a product from the category listing page and not when the shopper clicks a category from the navigation bar.

#### Parameters

*   `siteId` (path, string, required) The Einstein site ID. Locate this ID in the upper-right corner of the [Einstein Configurator](https://configurator.cquotient.com). The ID has the format `xxxx-<Commerce Cloud Site ID>`.
*   `x-cq-client-id` (header, string, required) Make sure to pass the `x-cq-client-id` header with your API Client ID from Account Manager. Locate this value in Business Manager under **Administration** > **Site Development** > **Open Commerce API Settings**. This settings page displays a JSON object containing the current OCAPI configuration. You can use any of the values in a `client_id` field, but it's better to create one specifically for Einstein API calls.

#### Request body (required)

Media type: `application/json`. Schema: `ClickCategoryActivityData`.

#### Responses

*   **200** A successful response contains a UUID for the given shopper.
    
    Media type: `application/json`. Schema: `ActivityResponse`.
    
*   **400** A validation error response contains an array of invalid parameters.
    
    Media type: `application/json`. Schema: `ValidationError`.
    

### POST sendBeginCheckout

`POST /activities/{siteId}/beginCheckout`

Operation ID: `sendBeginCheckout`.

Notifies the Einstein engine when a shopper starts a checkout process but hasn't completed it yet.

#### Parameters

*   `siteId` (path, string, required) The Einstein site ID. Locate this ID in the upper-right corner of the [Einstein Configurator](https://configurator.cquotient.com). The ID has the format `xxxx-<Commerce Cloud Site ID>`.
*   `x-cq-client-id` (header, string, required) Make sure to pass the `x-cq-client-id` header with your API Client ID from Account Manager. Locate this value in Business Manager under **Administration** > **Site Development** > **Open Commerce API Settings**. This settings page displays a JSON object containing the current OCAPI configuration. You can use any of the values in a `client_id` field, but it's better to create one specifically for Einstein API calls.

#### Request body (required)

Media type: `application/json`. Schema: `object`.

*   `products` (_array of ProductForCheckout_, required) The products whose purchase has been initiated.
*   `amount` (_AmountParam_, required)
*   `userId` (_UserIdParam_)
*   `cookieId` (_CookieIdParam_)
*   `clientIp` (_ClientIpParam_)
*   `clientUserAgent` (_ClientUserAgentParam_)
*   `realm` (_RealmParam_)
*   `instanceType` (_InstanceTypeParam_)

#### Responses

*   **200** A successful response contains a UUID for the given shopper.
    
    Media type: `application/json`. Schema: `ActivityResponse`.
    
*   **400** A validation error response contains an array of invalid parameters.
    
    Media type: `application/json`. Schema: `ValidationError`.
    

### POST sendFinishCheckout

`POST /activities/{siteId}/finishCheckout`

Operation ID: `sendFinishCheckout`.

Notifies the Einstein engine when a checkout process has completed.

#### Parameters

*   `siteId` (path, string, required) The Einstein site ID. Locate this ID in the upper-right corner of the [Einstein Configurator](https://configurator.cquotient.com). The ID has the format `xxxx-<Commerce Cloud Site ID>`.
*   `x-cq-client-id` (header, string, required) Make sure to pass the `x-cq-client-id` header with your API Client ID from Account Manager. Locate this value in Business Manager under **Administration** > **Site Development** > **Open Commerce API Settings**. This settings page displays a JSON object containing the current OCAPI configuration. You can use any of the values in a `client_id` field, but it's better to create one specifically for Einstein API calls.

#### Request body (required)

Media type: `application/json`. Schema: `object`.

*   `products` (_array of ProductForCheckout_, required) The products whose purchase has been completed.
*   `amount` (_AmountParam_, required)
*   `userId` (_UserIdParam_)
*   `cookieId` (_CookieIdParam_)
*   `clientIp` (_ClientIpParam_)
*   `clientUserAgent` (_ClientUserAgentParam_)
*   `realm` (_RealmParam_)
*   `instanceType` (_InstanceTypeParam_)

#### Responses

*   **200** A successful response contains a UUID for the given shopper.
    
    Media type: `application/json`. Schema: `ActivityResponse`.
    
*   **400** A validation error response contains an array of invalid parameters.
    
    Media type: `application/json`. Schema: `ValidationError`.
    

### POST sendCheckoutStep

`POST /activities/{siteId}/checkoutStep`

Operation ID: `sendCheckoutStep`.

Notifies the Einstein engine when a shopper performs one of the site's checkout steps.

#### Parameters

*   `siteId` (path, string, required) The Einstein site ID. Locate this ID in the upper-right corner of the [Einstein Configurator](https://configurator.cquotient.com). The ID has the format `xxxx-<Commerce Cloud Site ID>`.
*   `x-cq-client-id` (header, string, required) Make sure to pass the `x-cq-client-id` header with your API Client ID from Account Manager. Locate this value in Business Manager under **Administration** > **Site Development** > **Open Commerce API Settings**. This settings page displays a JSON object containing the current OCAPI configuration. You can use any of the values in a `client_id` field, but it's better to create one specifically for Einstein API calls.

#### Request body (required)

Media type: `application/json`. Schema: `object`.

*   `stepName` (_string_, required) The name of the step being performed by the shopper within the checkout process. For example, `Billing`, `OrderSummary`, `ShippingMethod`.
*   `stepNumber` (_string_, required) The number of the step being performed by the shopper within the checkout process. For example, `2`, `3`, `6`.
*   `basketId` (_string_, required) The basket ID of the shopper's current basket.
*   `userId` (_UserIdParam_)
*   `cookieId` (_CookieIdParam_, required)
*   `clientIp` (_ClientIpParam_)
*   `clientUserAgent` (_ClientUserAgentParam_)
*   `realm` (_RealmParam_)
*   `instanceType` (_InstanceTypeParam_)

#### Responses

*   **200** A successful response contains a UUID for the given shopper.
    
    Media type: `application/json`. Schema: `ActivityResponse`.
    
*   **400** A validation error response contains an array of invalid parameters.
    
    Media type: `application/json`. Schema: `ValidationError`.
    

### POST sendCustomerSignup

`POST /activities/{siteId}/customerSignup`

Operation ID: `sendCustomerSignup`.

Notifies the Einstein engine when a shopper creates an account.

#### Parameters

*   `siteId` (path, string, required) The Einstein site ID. Locate this ID in the upper-right corner of the [Einstein Configurator](https://configurator.cquotient.com). The ID has the format `xxxx-<Commerce Cloud Site ID>`.
*   `x-cq-client-id` (header, string, required) Make sure to pass the `x-cq-client-id` header with your API Client ID from Account Manager. Locate this value in Business Manager under **Administration** > **Site Development** > **Open Commerce API Settings**. This settings page displays a JSON object containing the current OCAPI configuration. You can use any of the values in a `client_id` field, but it's better to create one specifically for Einstein API calls.

#### Request body (required)

Media type: `application/json`. Schema: `object`.

*   `userId` (_UserIdParam_, required)
*   `cookieId` (_CookieIdParam_, required)
*   `uuid` (_UuidParam_)
*   `clientIp` (_ClientIpParam_)
*   `clientUserAgent` (_ClientUserAgentParam_)
*   `realm` (_RealmParam_)
*   `instanceType` (_InstanceTypeParam_)

#### Responses

*   **200** A successful response contains a UUID for the given shopper.
    
    Media type: `application/json`. Schema: `ActivityResponse`.
    
*   **400** A validation error response contains an array of invalid parameters.
    
    Media type: `application/json`. Schema: `ValidationError`.
    

### POST sendViewCart

`POST /activities/{siteId}/viewCart`

Operation ID: `sendViewCart`.

Notifies the Einstein engine when a shopper views their cart.

#### Parameters

*   `siteId` (path, string, required) The Einstein site ID. Locate this ID in the upper-right corner of the [Einstein Configurator](https://configurator.cquotient.com). The ID has the format `xxxx-<Commerce Cloud Site ID>`.
*   `x-cq-client-id` (header, string, required) Make sure to pass the `x-cq-client-id` header with your API Client ID from Account Manager. Locate this value in Business Manager under **Administration** > **Site Development** > **Open Commerce API Settings**. This settings page displays a JSON object containing the current OCAPI configuration. You can use any of the values in a `client_id` field, but it's better to create one specifically for Einstein API calls.

#### Request body (required)

Media type: `application/json`. Schema: `object`.

*   `products` (_array of object_, required) The products that are in the cart that the shopper is viewing.  
    Minimum items: 1.
    *   `id` (_string_, required) A unique identifier for the given product.
    *   `sku` (_string_) A unique identifier for a sellable unit of the given product, when applicable.
    *   `price` (_number_, required) The discounted or negotiated price of each individual unit of the product.
    *   `originalPrice` (_number_) The price of each individual unit of the product.
    *   `quantity` (_integer_) The total number of items in the cart for the product.
*   `userId` (_UserIdParam_)
*   `cookieId` (_CookieIdParam_)
*   `uuid` (_UuidParam_)
*   `clientIp` (_ClientIpParam_)
*   `clientUserAgent` (_ClientUserAgentParam_)
*   `realm` (_RealmParam_)
*   `instanceType` (_InstanceTypeParam_)

#### Responses

*   **200** A successful response contains a UUID for the given shopper.
    
    Media type: `application/json`. Schema: `ActivityResponse`.
    
*   **400** A validation error response contains an array of invalid parameters.
    
    Media type: `application/json`. Schema: `ValidationError`.
    

### POST sendViewSearchSuggestion

`POST /activities/{siteId}/viewSearchSuggestion`

Operation ID: `sendViewSearchSuggestion`.

Notifies the Einstein engine when a shopper views search suggestions.

#### Parameters

*   `siteId` (path, string, required) The Einstein site ID. Locate this ID in the upper-right corner of the [Einstein Configurator](https://configurator.cquotient.com). The ID has the format `xxxx-<Commerce Cloud Site ID>`.
*   `x-cq-client-id` (header, string, required) Make sure to pass the `x-cq-client-id` header with your API Client ID from Account Manager. Locate this value in Business Manager under **Administration** > **Site Development** > **Open Commerce API Settings**. This settings page displays a JSON object containing the current OCAPI configuration. You can use any of the values in a `client_id` field, but it's better to create one specifically for Einstein API calls.

#### Request body (required)

Media type: `application/json`. Schema: `ViewSearchSuggestionActivityData`.

#### Responses

*   **200** A successful response contains a UUID for the given shopper.
    
    Media type: `application/json`. Schema: `ActivityResponse`.
    
*   **400** A validation error response contains an array of invalid parameters.
    
    Media type: `application/json`. Schema: `ValidationError`.
    

### POST sendViewSearchSuggestionBulk

`POST /activities/viewSearchSuggestion/bulk`

Operation ID: `sendViewSearchSuggestionBulk`.

Sends multiple viewSearchSuggestion activities in one request.

#### Parameters

*   `x-cq-client-id` (header, string, required) Make sure to pass the `x-cq-client-id` header with your API Client ID from Account Manager. Locate this value in Business Manager under **Administration** > **Site Development** > **Open Commerce API Settings**. This settings page displays a JSON object containing the current OCAPI configuration. You can use any of the values in a `client_id` field, but it's better to create one specifically for Einstein API calls.

#### Request body (required)

Media type: `application/json`. Schema: `object`.

*   `activities` (_array of object_, required) The activities to send in this request.  
    Minimum items: 1.
    *   `activityData` (_ViewSearchSuggestionActivityData_, required)

#### Responses

*   **200** A successful response contains a UUID for the given shopper.
    
    Media type: `application/json`. Schema: `ActivityResponse`.
    
*   **400** A validation error response contains an array of invalid parameters.
    
    Media type: `application/json`. Schema: `ValidationError`.
    

### POST sendUpdateProfile

`POST /activities/{siteId}/updateProfile`

Operation ID: `sendUpdateProfile`.

Notifies the Einstein engine when a shopper’s profile attributes change.

#### Parameters

*   `siteId` (path, string, required) The Einstein site ID. Locate this ID in the upper-right corner of the [Einstein Configurator](https://configurator.cquotient.com). The ID has the format `xxxx-<Commerce Cloud Site ID>`.
*   `x-cq-client-id` (header, string, required) Make sure to pass the `x-cq-client-id` header with your API Client ID from Account Manager. Locate this value in Business Manager under **Administration** > **Site Development** > **Open Commerce API Settings**. This settings page displays a JSON object containing the current OCAPI configuration. You can use any of the values in a `client_id` field, but it's better to create one specifically for Einstein API calls.

#### Request body (required)

Media type: `application/json`. Schema: `UpdateProfileActivityData`.

#### Responses

*   **200** A successful response contains a UUID for the given shopper.
    
    Media type: `application/json`. Schema: `ActivityResponse`.
    
*   **400** A validation error response contains an array of invalid parameters.
    
    Media type: `application/json`. Schema: `ValidationError`.
    

### POST sendUpdateProfileBulk

`POST /activities/updateProfile/bulk`

Operation ID: `sendUpdateProfileBulk`.

Sends multiple updateProfile activities in one request.

#### Parameters

*   `x-cq-client-id` (header, string, required) Make sure to pass the `x-cq-client-id` header with your API Client ID from Account Manager. Locate this value in Business Manager under **Administration** > **Site Development** > **Open Commerce API Settings**. This settings page displays a JSON object containing the current OCAPI configuration. You can use any of the values in a `client_id` field, but it's better to create one specifically for Einstein API calls.

#### Request body (required)

Media type: `application/json`. Schema: `object`.

*   `activities` (_array of object_, required) The activities to send in this request.  
    Minimum items: 1.
    *   `activityData` (_UpdateProfileActivityData_, required)

#### Responses

*   **200** A successful response contains a UUID for the given shopper.
    
    Media type: `application/json`. Schema: `ActivityResponse`.
    
*   **400** A validation error response contains an array of invalid parameters.
    
    Media type: `application/json`. Schema: `ValidationError`.
    

## Schemas

### ProductForView

*   `id` (_string_, required) A unique identifier for the given product.
*   `sku` (_string_) A unique identifier for a sellable unit of the given product, when applicable.
*   `altId` (_string_) An alternate identifier for the given product. You must specify a type in the `altIdType` field.
*   `altIdType` (_string_) The type of alternate identifier.  
    Allowed values: , `vgroup`.

### UserIdParam

A unique identifier for logged-in shoppers (hashed) that is provided by the application.

Type: `string`.

### CookieIdParam

The unique identifier of an anonymous shopper. **If you're making API requests from a traditional B2C Commerce storefront, pass the `dwanonymous_*` cookie value (See [Browser-Based Local Data Storage](https://documentation.b2c.commercecloud.salesforce.com/DOC1/index.jsp?topic=%2Fcom.demandware.dochelp%2FDataProtectionAndPrivacy%2FLocalDataStorage.html&resultof=%22%64%77%61%6e%6f%6e%79%6d%6f%75%73%22%20%22%64%77%61%6e%6f%6e%79%6d%22%20) for more information).**

Type: `string`.

### ClientIpParam

The IP address of the end user. Use this parameter if you're sending activities on the server side for a client application.

Type: `string`.

### ClientUserAgentParam

The User Agent of the end user. Use this paramenter if you're sending activities on the server side for a client application.

Type: `string`.

### RealmParam

A unique, four-character ID that you can get from your Account Executive (AE) or Customer Success Manager (CSM). The realm is often the first four characters of the Einstein site ID. If your site changes realms, the Einstein site ID won’t use the correct realm.

Type: `string`.

### InstanceTypeParam

Indicates whether the activity comes from a production instance or from a nonproduction instance, such as a sandbox or a mock call. Optional, but required for Reports & Dashboards, which shows only data with this value set to `prd`. Einstein doesn't exclude activities based on this value. Accepted values are `prd` and `sbx`.

Type: `string`.

Allowed values: `prd`, `sbx`.

### ActivityResponse

*   `requestId` (_string_) The unique identifier for the request. Use it when troubleshooting with support.
*   `uuid` (_string_, required) The unique identifier for the end user. If you don't already have identifiers associated with a shopper, you can use this value in subsequent requests.  
    Example: `ce035cc0-2cbb-4d9e-95ed-c67fa55d1eb8`.

### ValidationError

*   `code` (_string_, required) A short error code to classify types of errors.  
    Example: `ValidationError`.
*   `errors` (_array of object_, required) A set of invalid parameters.
    *   `location` (_string_, required) The location of the invalid parameter.  
        Example: `body`.
    *   `msg` (_string_, required) A message describing why the parameter is invalid.  
        Example: ``Must provide a `products` array.``.
    *   `param` (_string_, required) The name of the invalid parameter.  
        Example: `products`.
*   `msg` (_string_, required) A descriptive message about the error that you can use to troubleshoot.  
    Example: ``There was a problem validating the request. See `errors`.``.

### SourceParam

The page or site location where the Add to Cart button was clicked. Accepted values are `pdp`, `plp`, `recs`, `quick add` and `wishlist`.

Type: `string`.

### CorrelationIDParam

Identifies the search request. Ensure that the ID matches in viewSearch and clickSearch. Must be unique. Generating a UUID is recommended.

Type: `string`.

### SortingRuleData

Array of `object`.

*   `attribute` (_string_, required)
*   `direction` (_string_, required)

_Example_

```
[
  {
    "attribute": "price",
    "direction": "ascending"
  }
]
```

### ItemRangeData

Represents pagination. Use the `start` property for the rank of the first product that is displayed.

*   `start` (_number_, required)

_Example_

```
{
  "start": 17
}
```

### ShowProductsParam

Indicates whether the search or category results include products. Set to `true` if the results contain products, or `false` if no products are found. Reports & Dashboards uses this value for the search conversion reports, such as Conversion of Search Phrases and Search Phrases without Results. If you don't send this value from a headless or hybrid storefront, these reports can be empty.

Type: `boolean`.

### CategoryParam

A grouping of products within the catalog.

*   `id` (_string_, required) A unique identifier for the given category.

### CorrelationIDCategoryParam

Identifies the category of a search request. Ensure that the ID matches in viewSearch and clickSearch. Must be unique. Generating a UUID is recommended.

Type: `string`.

### ClickCategoryActivityData

*   `category` (_CategoryParam_, required)
*   `product` (_ProductForView_, required)
*   `userId` (_UserIdParam_)
*   `cookieId` (_CookieIdParam_)
*   `clientIp` (_ClientIpParam_)
*   `clientUserAgent` (_ClientUserAgentParam_)
*   `realm` (_RealmParam_)
*   `instanceType` (_InstanceTypeParam_)
*   `correlationId` (_CorrelationIDCategoryParam_)

### ProductForCheckout

*   `id` (_string_, required) A unique identifier for the given product.
*   `sku` (_string_, required) A unique identifier for a sellable unit of the given product, when applicable.
*   `price` (_number_, required) The price of each individual unit of the product.
*   `quantity` (_integer_, required) The total number of items purchased for the product.

### AmountParam

The total checkout amount of the purchase, including taxes and discounts.

Type: `number`.

### UuidParam

Universally unique identifier (UUID) for the current shopper that is provided by the Einstein API. This UUID is passed when available. It must only be populated with the last value that was returned in an activity response and never a client-generated value.

Type: `string`.

### ViewSearchSuggestionActivityData

*   `searchText` (_string_, required) The text that the shopper entered in the search field.
*   `suggestions` (_object_, required) The search suggestions that were shown to the shopper.
*   `userId` (_UserIdParam_)
*   `cookieId` (_CookieIdParam_)
*   `uuid` (_UuidParam_)
*   `clientIp` (_ClientIpParam_)
*   `clientUserAgent` (_ClientUserAgentParam_)
*   `realm` (_RealmParam_)
*   `instanceType` (_InstanceTypeParam_)

### UpdateProfileActivityData

*   `profile` (_array of object_, required) The profile attributes to update for the shopper.  
    Minimum items: 1.
    *   `name` (_string_, required) The name of the profile attribute.
    *   `value` (_array of string_, required) The values of the profile attribute. Each value must be nonempty.  
        Items: Minimum length: 1. Minimum items: 1.
*   `userId` (_UserIdParam_)
*   `cookieId` (_CookieIdParam_)
*   `uuid` (_UuidParam_)
*   `clientIp` (_ClientIpParam_)
*   `clientUserAgent` (_ClientUserAgentParam_)
*   `realm` (_RealmParam_)
*   `instanceType` (_InstanceTypeParam_)

### EinsteinSiteIdParam

The Einstein site ID. Locate this ID in the upper-right corner of the [Einstein Configurator](https://configurator.cquotient.com). The ID has the format `xxxx-<Commerce Cloud Site ID>`.

Type: `string`.

### ClientIdParam

Make sure to pass the `x-cq-client-id` header with your API Client ID from Account Manager. Locate this value in Business Manager under **Administration** > **Site Development** > **Open Commerce API Settings**. This settings page displays a JSON object containing the current OCAPI configuration. You can use any of the values in a `client_id` field, but it's better to create one specifically for Einstein API calls.

Type: `string`.