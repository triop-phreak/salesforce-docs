---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc794e1368aca7ebe6902c141e2c10a08ec42013986c5b70e861cbb0a47db2cd
title: Visual Search SPI
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/retail-cloud/reference/generated-api-specs/visual-search-spi.md
canonical_url: https://developer.salesforce.com/docs/commerce/retail-cloud/references/visual-search-spi
source_site: developer.salesforce.com
content_type: documentation
content_hash: 795977c03357131d58a64ce37e64f081c0593e3231a6249a3835c6f93e261de0
products:
  - Retail
---
Visual Search SPI

# Visual Search SPI

[Download specification](https://developer.salesforce.com/static/commercecloud/retail-cloud/visual-search-spi/visual-search-spi-oas-public.yaml)

Merchant SPI for visual product search powered by an external image recognition provider. Enables store associates to search products by photographing them with the POS device camera. The Retail Cloud backend forwards the image and search parameters to this SPI endpoint and expects matching product IDs in return.

**Version:** 2.3.4

## Tags

### Visual Search SPI

[Download specification](https://developer.salesforce.com/static/commercecloud/retail-cloud/visual-search-spi/visual-search-spi-oas-public.yaml)

Merchant SPI for visual product search powered by an external image recognition provider. Enables store associates to search products by photographing them with the POS device camera. The Retail Cloud backend forwards the image and search parameters to this SPI endpoint and expects matching product IDs in return.

## Operations

### POST Product Filter API - Filter, sort, or paginate visual search results

`POST /merchant/spi/sample/endpoint/spiVisualSearch/products`

Operation ID: `search`. Tags: Visual Search SPI.

Product Filter API endpoint for operating on an existing visual search session. Point of Sale sends a `searchId` from the Visual Search API response, along with optional filter, sort, and pagination parameters. The SPI applies them to the stored result set and returns updated results with the same `searchId`.

**Custom API Connector:** `VISUAL_SEARCH`. This connector is configured independently of `VISUAL_SEARCH_UPLOAD`, so the headers configured for the two connectors can differ.

**Request format:** `application/json`, with the fields described in the request schema. The request example shows a filter-and-sort request. The response uses the same format as the Visual Search API response.

**Session expiry:** The SPI defines its own session expiry policy. When a session expires, return an error response with `errorCode` set, for example `SESSION_EXPIRED`. Point of Sale returns HTTP 404 to the POS app.

**Error handling:** On error, set `errorCode` and `errorMessage`, inherited from SpiPSResponse, and leave the data fields null or absent.

For the headers POS sends, see [Headers Sent by Point of Sale](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/retail-cloud-api-spi-webhook-specs.html#headers-sent-by-point-of-sale). For setup steps and how POS uses each response field, see [Visual Search using SPI](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/visual-search-via-spi.html).

#### Request body

Media type: `application/json`. Schema: `SpiVisualSearchRequest`.

_Example: filterAndSort_ Filter by brand and sort by price

```
{
  "searchId": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "start": 0,
  "limit": 100,
  "filters": [
    {
      "name": "Brand",
      "type": "FIELD",
      "selected": [
        "Nike",
        "Adidas"
      ]
    }
  ],
  "sortOption": "PRICE_LOW_TO_HIGH"
}
```

#### Responses

*   **default** Matching product IDs and search session data, or an error.
    
    Media type: `application/json`. Schema: `SpiVisualSearchSpecResponse`.
    
    _Example: fullResults_ Results with pagination, filters, and sort options
    
    ```
    {
      "searchId": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
      "results": [
        "PROD-001",
        "PROD-002",
        "PROD-003"
      ],
      "pagination": {
        "start": 0,
        "limit": 40,
        "totalResults": 47
      },
      "responseTime": 342,
      "filters": [
        {
          "name": "Brand",
          "displayName": "Brand",
          "type": "FIELD",
          "values": [
            {
              "value": "Nike"
            },
            {
              "value": "Adidas"
            }
          ]
        }
      ],
      "sortOptions": {
        "current": "RELEVANCE",
        "options": [
          {
            "key": "RELEVANCE",
            "label": "Relevance"
          },
          {
            "key": "PRICE_LOW_TO_HIGH",
            "label": "Price: Low to High"
          }
        ]
      }
    }
    ```
    
    _Example: resultsOnly_ Results only, for an SPI that doesn't implement the Product Filter API
    
    ```
    {
      "searchId": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
      "results": [
        "PROD-001",
        "PROD-002",
        "PROD-003"
      ],
      "responseTime": 342
    }
    ```
    
    _Example: noMatches_ No matching products
    
    ```
    {
      "searchId": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
      "results": []
    }
    ```
    
    _Example: sessionExpired_ Search session expired
    
    ```
    {
      "errorCode": "SESSION_EXPIRED"
    }
    ```
    

### POST Visual Search API - Upload image for visual product search

`POST /merchant/spi/sample/endpoint/spiVisualSearch/products/upload`

Operation ID: `upload`. Tags: Visual Search SPI.

Visual Search API endpoint. The store associate captures an image with the POS device camera, and POS sends it to this endpoint. The SPI performs image recognition, creates a search session identified by a unique `searchId`, and returns matching product IDs in relevance order.

**Custom API Connector:** `VISUAL_SEARCH_UPLOAD`

**Request format:** `multipart/form-data`, with a binary image part named `image` and the text form fields `start` and `limit`. Read the image part by field name, not by filename. The image isn't base64-encoded or wrapped in JSON.

**Example request:**

```http
POST /merchant/spi/sample/endpoint/spiVisualSearch/products/upload
Content-Type: multipart/form-data; boundary=PosBoundary

--PosBoundary
Content-Disposition: form-data; name="image"; filename="<image file name>"
Content-Type: <image content type>

<binary image bytes>
--PosBoundary
Content-Disposition: form-data; name="start"

0
--PosBoundary
Content-Disposition: form-data; name="limit"

100
--PosBoundary--
```

**Error handling:** On error, set `errorCode` and `errorMessage`, inherited from SpiPSResponse, and leave the data fields null or absent.

For the headers POS sends, see [Headers Sent by Point of Sale](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/retail-cloud-api-spi-webhook-specs.html#headers-sent-by-point-of-sale). For setup steps and how POS uses each response field, see [Visual Search using SPI](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/visual-search-via-spi.html).

#### Request body

Media type: `multipart/form-data`. Schema: `SpiVisualSearchUploadRequest`.

#### Responses

*   **default** Matching product IDs and search session data, or an error.
    
    Media type: `application/json`. Schema: `SpiVisualSearchSpecResponse`.
    
    _Example fullResults: same as POST /merchant/spi/sample/endpoint/spiVisualSearch/products default response._ Results with pagination, filters, and sort options
    
    _Example: fullResults_ Results with pagination, filters, and sort options
    
    _Example: resultsOnly_ Results only, for an SPI that doesn't implement the Product Filter API
    
    ```
    {
      "searchId": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
      "results": [
        "PROD-001",
        "PROD-002",
        "PROD-003"
      ],
      "responseTime": 342
    }
    ```
    
    _Example: noMatches_ No matching products
    
    ```
    {
      "searchId": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
      "results": []
    }
    ```
    
    _Example: error_ Error
    
    ```
    {
      "errorCode": "INTERNAL_ERROR",
      "errorMessage": "Invalid request. Please check the request and try again."
    }
    ```
    

## Schemas

### SpiVisualSearchRequest

JSON request body sent by the Retail Cloud backend to the Product Filter API endpoint for filter, sort, and pagination operations on an existing visual search session.

*   `searchId` (_string_, required) SPI-generated unique session identifier returned in the Visual Search API response. REQUIRED on every Product Filter API request. The SPI must maintain session state associated with this identifier (result set, cursor position, active filters).  
    Example: `a1b2c3d4-e5f6-7890-abcd-ef1234567890`.
*   `start` (_integer (int32)_) Pagination offset. Zero-based index of the first result to return. Defaults to 0 if not provided.  
    Example: `0`.
*   `limit` (_integer (int32)_) Page size. Maximum number of product IDs to return in a single response. Maximum supported value is 100. The SPI should respect this limit and return at most this many results.  
    Example: `100`.
*   `filters` (_array of SpiVisualSearchSelectedFilter_) Active filters applied by the store associate. Each entry identifies a filter by name and type, and includes the selected values. The API combines multiple filter entries with AND. Only include filters where the store associate has made a selection. If no filters are active, omit the entire field from the request.
*   `sortOption` (_string_) Sort key determining the order of results. Must be one of the sort option keys returned in the `sortOptions.options` array of the Visual Search API response (for example, RELEVANCE, PRICE\_LOW\_TO\_HIGH, or PRICE\_HIGH\_TO\_LOW). If not provided, the SPI should use its default sort order (typically RELEVANCE).  
    Example: `RELEVANCE`.

### SpiVisualSearchSpecResponse

Full response returned by both the Visual Search API and the Product Filter API. Contains matched product IDs in relevance order, a session identifier, and optional pagination metadata, filtering options, and sort options. The response shape is identical for both APIs. On error, set errorCode and errorMessage (inherited from SpiPSResponse) and leave the data fields null.

*   `errorMessage` (_string_, nullable) Error message shown to the user  
    Example: `Invalid request. Please check the request and try again.`.
*   `errorCode` (_string_, nullable) Error code shown to the user  
    Example: `INTERNAL_ERROR`.
*   `searchId` (_string_, required) SPI-generated unique session identifier. REQUIRED on every successful response. If the Product Filter API is implemented, this identifier is used in subsequent calls for pagination, filtering, and sorting. The SPI must maintain session state associated with it (result set, cursor position, active filters/sort). If the Product Filter API is not implemented, return any unique string. No session state is needed. The SPI defines the session expiry policy. When a session expires, the SPI should return an error response with errorCode set.  
    Example: `a1b2c3d4-e5f6-7890-abcd-ef1234567890`.
*   `results` (_array of string_, required) Product IDs matching the search criteria, in relevance order (most relevant first). REQUIRED on every successful response. Plain string array — each element is a product identifier that exists in the retailer's product catalog. Order is authoritative: the Retail Cloud backend preserves this order when enriching products with catalog data. The array represents a single page of results as determined by start/limit. Empty array when no products match.
    
    Each item: Product ID.
    
      
    Items: Example: `PROD-001`.
    
    _Example_
    
    ```
    [
      "PROD-001",
      "PROD-002",
      "PROD-003"
    ]
    ```
    
*   `pagination` (_SpiVisualSearchPagination_)
*   `responseTime` (_integer (int64)_) SPI processing time in milliseconds. Measured from when the SPI received the request to when it began sending the response. Point of Sale logs this value and uses it for performance monitoring. Optional but recommended for production observability.  
    Example: `342`.
*   `filters` (_array of SpiVisualSearchFilter_) List of product attributes that can be used as filter parameters on the current result set. These parameters are provided to the store associate to facilitate filtering. **Optional.** If provided, the Product Filter API must be implemented and configured to handle filter requests. If not provided, the store associate will not be able to apply any filter on the result set.
*   `sortOptions` (_SpiVisualSearchSort_)
*   `error` (_boolean_)

### SpiVisualSearchUploadRequest

Form fields sent by the Retail Cloud backend to the Visual Search API endpoint as part of a multipart/form-data POST request. These fields accompany the binary image part on the initial Visual Search API call.

*   `image` (_string (binary)_, required) Raw image bytes captured by the POS device camera. REQUIRED on the Visual Search API call. Sent as a binary multipart file field with field name `image`, content type matching the uploaded image, and filename set to the actual image name from the device. The SPI should read the binary part by field name (image), not by filename.
*   `start` (_string_) Pagination offset. Always "0" on the initial Visual Search API call. Sent as a string because multipart/form-data fields are text-encoded.  
    Example: `0`.
*   `limit` (_string_) Page size. Maximum number of product IDs to return in a single response. Maximum supported value is 100. The SPI should respect this limit and return at most this many results. Sent as a string because multipart/form-data fields are text-encoded.  
    Example: `100`.

### SpiVisualSearchSelectedFilter

A filter selection sent by the store associate. Each entry identifies a filter by name and type, and includes the selected values.

*   `name` (_string_, required) Programmatic filter identifier. Must match the 'name' field from the corresponding filter in the Visual Search API response's filters array.  
    Example: `Brand`.
*   `type` (_string_, required) Filter type discriminator. Currently only FIELD is supported.  
    Allowed values: `FIELD`.
*   `selected` (_array of string_, required) List of selected filter values. Each value must be one of the 'value' strings from the corresponding filter's values array in the Visual Search API response. Multiple selections within a single filter are combined with OR.
    
    Each item: Selected filter value.
    
      
    Items: Example: `Nike`.
    
    _Example_
    
    ```
    [
      "Nike",
      "Adidas"
    ]
    ```
    

### SpiVisualSearchPagination

Pagination metadata for the search result set. Only returned when the Product Filter API is implemented and configured to handle pagination.

*   `start` (_integer (int32)_, required) Zero-based offset of the first result in the current page. Echoes back the `start` value from the request, or 0 if the request did not specify a start offset.  
    Example: `0`.
*   `limit` (_integer (int32)_, required) Effective page size, which is the actual number of results the SPI included in this page. If the SPI's maximum page size is smaller than the requested limit, return the SPI's actual page size here — not the originally requested value. For example, if the request specifies limit=100 but the SPI can only serve 40 per page, return limit=40. This value is used to compute the next page offset (start + limit). If the request did not specify a limit, return the SPI's default page size.  
    Example: `40`.
*   `totalResults` (_integer (int32)_, required) Total number of products matching the current search criteria across all pages (not just the current page). This count reflects any active filters. When filters are applied, this value may decrease as the result set narrows.  
    Example: `47`.

### SpiVisualSearchFilter

A discrete-value filter entry in the filters array. Each entry carries its own name, display label, type, and selectable values. Array position in the parent `filters` list determines display order in the filter UI.

*   `name` (_string_, required) Programmatic filter identifier. Stable across requests within the same session. Sent back to the SPI in the `name` field of the selected filter when the store associate applies a filter selection.  
    Example: `Brand`.
*   `displayName` (_string_) Human-readable label shown to the store associate in the filter UI. Falls back to `name` if null or empty. Use this field to turn technical field names into friendly labels, for example `ListPrice` to `Price`.  
    Example: `Brand`.
*   `type` (_string_, required) Filter type discriminator. Currently only FIELD is supported.  
    Allowed values: `FIELD`.
*   `values` (_array of SpiVisualSearchFilterValue_, required) Selectable values for this filter. Each entry is an object containing a 'value' string that the store associate can select.

### SpiVisualSearchSort

Sort state and available sort options for the search results.

*   `current` (_string_, required) The sort key currently applied to the result set. Must match one of the 'key' values in the options array. If the request did not specify a sort, this reflects the SPI's default (typically RELEVANCE).  
    Example: `RELEVANCE`.
*   `options` (_array of SpiVisualSearchSortOption_, required) Available sort options for this search session. Each option has a programmatic `key` (sent back in the `sortOption` field) and a display `label`.

### SpiVisualSearchFilterValue

A selectable value within a field-based filter.

*   `value` (_string_, required) Filter value the store associate can select. When selected, include it in the filter's `selected` array on the next request.  
    Example: `Nike`.

### SpiVisualSearchSortOption

A single sort option available for the search results. Presented to the store associate in a sort control (for example, a dropdown). When the store associate selects a sort option, the `key` value is sent back in the `sortOption` field.

*   `key` (_string_, required) Programmatic sort key sent back to the SPI in the `sortOption` field when this option is selected. Must be stable across requests within the same session. Common values: RELEVANCE, PRICE\_LOW\_TO\_HIGH, PRICE\_HIGH\_TO\_LOW.  
    Example: `RELEVANCE`.
*   `label` (_string_, required) Human-readable label shown to the store associate in the sort control. Should be a localized, user-friendly string (for example, "Relevance" or "Price: Low to High").  
    Example: `Relevance`.