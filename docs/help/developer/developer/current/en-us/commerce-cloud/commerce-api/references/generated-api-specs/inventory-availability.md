---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 980509044aebae8ab7a4d3a762457c8770a6cae97f8b213634e56bf610555002
title: Inventory Availability (OCI)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/commerce-api/references/generated-api-specs/inventory-availability.md
canonical_url: https://developer.salesforce.com/docs/commerce/commerce-api/references/inventory-availability
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8128ddbd06542f58ec3d0696bf7150a33019e425a4afe314588e0a41475043e1
products:
  - B2C Commerce
---
Inventory Availability (OCI)

# Inventory Availability (OCI)

[Download API specification](https://developer.salesforce.com/static/commercecloud/commerce-api/inventory-availability/availability-oas-v1-public.yaml)

## API Overview

Inventory Availability APIs enable you to get inventory availability and perform inventory updates within Omnichannel Inventory.

Inventory Availability API can be segregated into the following functional categories:

| Category | Endpoint Description |
| --- | --- |
| Inventory Availability | API endpoints for getting inventory SKU availability for groups and locations. You can query for multiple SKUs either by a single group or by multiple locations |
| Inventory Updates and Deletes | API endpoints for updating and deleting inventory availability for specific SKUs. |
| Deltas | API endpoint for reading the stream of changes that have occurred to SKUs in groups or locations. |

**Note**: Omnichannel Inventory uses the Tenant Group ID in place of the Organization ID. For more information, see [Configuration Values](https://developer.salesforce.com/docs/commerce/commerce-api/guide/commerce-api-configuration-values).

### Authentication and Authorization

Clients calling Omnichannel Inventory can be authenticated in one of two ways.

*   Authenticate using Account Manager with your B2C Commerce credentials.
*   Authenticate using your Salesforce org credentials.

If you are using both B2C Commerce and Salesforce Order Management, you can use either authentication approach. However, we recommend choosing only one to avoid mixing approaches across your integrations. The different authentication approaches do not impact the purpose or performance of the APIs. Each authentication approach uses a unique set of scopes.

| Scopes for Account Manager Authentication | Scopes for Salesforce org Authentication |
| --- | --- |
| sfcc.inventory.impex-graphs | sfcc\_inventory\_impex\_graphs |
| \--- | \--- |
| sfcc.inventory.impex-inventory.rw | sfcc\_inventory\_impex\_inventory\_rw |
| sfcc.inventory.impex-inventory | sfcc\_inventory\_impex\_inventory |
| sfcc.inventory.availability | sfcc\_inventory\_availability |
| sfcc.inventory.availability.rw | sfcc\_inventory\_availability\_rw |
| sfcc.inventory.reservations | sfcc\_inventory\_reservations |
| sfcc.inventory.reservations.rw | sfcc\_inventory\_reservations\_rw |

Calls through the API gateway to Omnichannel Inventory must have a valid OAUTH bearer token. The tenant identifier used by Omnichannel Inventory is supplied in the header of the token. All request and response body entities are composed in JSON.

### Response Details

#### Rate Limits

For load shedding and rate limiting information, see [Load Shedding and Rate Limiting.](https://developer.salesforce.com/docs/commerce/commerce-api/guide/throttle-rates.html)

#### Timeouts

Admin API requests must respond within 60 seconds. If a response exceeds this threshold, an HTTP 504 status code is returned. For details, see [Timeouts and Limits.](https://developer.salesforce.com/docs/commerce/commerce-api/guide/timeouts-limits.html)

#### Error Handling

Error responses follow the [RFC 7807](https://datatracker.ietf.org/doc/html/rfc7807) problem detail format. To trace errors, include a `correlation-id` header in your request — the response returns it as `x-correlation-id`. For details, see [HTTP Status Codes and Errors.](https://developer.salesforce.com/docs/commerce/commerce-api/guide/error-response-codes.html)

#### Common Response Codes

The following error codes apply to all API endpoints. See the API documentation for a complete list of the error codes and response bodies that can be expected on each endpoint.

*   401 - The OATH bearer token is not valid for the tenant or is no longer valid. The response body has the details.
*   403 - The tenant is not provisioned in the system.
*   5XX - There was a server error. The response body has the details.
*   Unknown - If an Unknown error type is returned, it indicates that an unknown internal error occurred.

#### Correlation-ID

To facilitate operations tracking in Omnichannel Inventory, populate a header with the name Correlation-ID which will be passed through the CDN and sent with the request to OCI. This helps trace requests as they move through the service. To be accepted, Correlation-ID must be a valid UUIDv2 or it'll be ignored.

When a web-request is passed through the CDN, the CDN's x-correlation-id header value (which comes from their ray-id) also comes into play. In this case, the correlation-id provided is prepended to the CDN's x-correlation-id and both values are passed through, separated by a comma.

Some services use a header X-Correlation-ID. If this header is used with Omnichannel Inventory, it's overwritten by the CDN with a new value and the initial purpose of the header is defeated. Use the Correlation-ID instead for a consistent result.

### Use Cases

#### Inventory Availability

Use these API endpoints to get inventory SKU availability for groups and locations. You can query multiple SKUs either by a single group or by multiple locations.

##### Group Availability

Use this endpoint to retrieve inventory availability for a group identifier and multiple SKUs with the criteria specified as parameters of the URL. A successful response contains the item availability data for the requested group and SKUs

##### Location Availability

Use this endpoint to retrieve inventory availability for multiple location identifiers and SKUs with the criteria specified in the body of the request. A successful response contains the item availability data for the requested locations and SKUs

#### Inventory Updates and Deletes

Use these API endpoints to update and delete inventory availability for specific SKUs.

##### Updates

Use these endpoints to update inventory availability data for a single location or in a batch of locations.

##### Single Location

Use this endpoint to update inventory availability for a specific location identifier and SKU. The data to update is supplied in the body of the request.

##### Batch of Locations

Use this endpoint to update multiple locations and SKUS. The stream of item availability records is supplied in the body of the request.

##### Deletes

The client calls these endpoints to delete inventory availability data. Although the current values are reset, history is maintained.

##### Location

Use this endpoint to delete a SKU at a location with the criteria specified as URL parameters.

##### Group

Use this endpoint to delete a SKU at a group with the criteria specified as URL parameters.

#### Deltas

Use this endpoint to request inventory availability changes by providing a place identifier (for example, group or location) and a token as parameters of the URL. The response contains a stream of inventory availability data with the changes that have occurred since the token was created. Each successful response contains a _new_ token for the next delta call. There are multiple ways that you can generate a delta token. The first is through running an export process. See the Inventory Impex API for details on how to retrieve a delta token from the Inventory Export. A Delta token can also be created using the Create New Delta Token api call. See the Inventory Availability API documentation for details on that call.

It is strongly advised that when implementing the get deltas functionality, the calls for retrieving the delta information are collapsed into two streams. In the first stream, a delta token is created and then processed for all stand alone locations. In the second stream, a delta token is created and then processed for all location groups. These delta tokens are created using the Create New Delta Token API call mentioned above. You, as the caller, can then filter the results to process them and provide optimal performance when using the get deltas functionality.

When using the two-streams method outlined above, there may be times that the location graph is changed and a new delta token is required. In these cases, use the Upadte Delta Token API call outlined in the Inventory Availability API documentation. Using this update delta token call, you can add or remove locations or groups from an existing delta token, eliminating the previous requirement to perform an export to retrieve a new delta token.

#### Futures

Be advised that this API references Future inventory collections as `futures` and `futureStock`. These are the same thing. Also the Inventory Impex API references Future inventory collections as `futures`.

#### attributeSet

The attributeSet is a list of attributes that can be applied to an item to change it's behavior. An example of this is the `groupEligibilityExclusion` attribute, which allows you to apply an array of Groups that are excluded from aggregating the sku for a particular location.

### External Reference Identifier

Currently, there are a number of places where a consumer can submit an `ExternalRefId` with their request. This allows the consumer to submit user generated data along with their request as a link to other external systems data. For example, if you're pulling data from an order that has an order ID, you can submit that order ID with your reservation request as the `externalRefId`. Then, if there is a problem with the reservation, there is a way to connect it with the order in the external system that generated the error or problem. This is NOT to be confused with `externalRefId` used in Salesforce Core, or any other services. The usage is exclusive to OCI and is not used anywhere else.

**Version:** 1.2.0

## Servers

*   `https://{shortCode}.api.commercecloud.salesforce.com/inventory/availability/v1`
    *   `shortCode (default shortCode) An eight-character string assigned to a realm for routing purposes. See [Base URL and Request Formation.](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html)`

## Security

*   `AmOAuth2` (oauth2) AccountManager OAuth 2.0 bearer token Authentication.
    *   OAuth flow clientCredentials (tokenUrl: https://account.demandware.com/dwsso/oauth2/access\_token)
    *   Scope sfcc.inventory.availability.rw: Inventory Availability scope
    *   Scope sfcc\_inventory\_availability\_rw: Inventory Availability scope
    *   Scope sfcc.inventory.availability: Inventory Availability scope READONLY
    *   Scope sfcc\_inventory\_availability: Inventory Availability scope READONLY
    *   Scope sfcc.inventory.impex-inventory.rw: Inventory Impex Inventory scope
    *   Scope sfcc\_inventory\_impex\_inventory\_rw: Inventory Impex Inventory scope

## Operations

### POST Create a new Delta Token.

`POST /organizations/{organizationId}/availability-records/delta-token`

Operation ID: `createNewDeltaToken`. Security: AmOAuth2 (sfcc.inventory.availability.rw, sfcc\_inventory\_availability\_rw).

#### Parameters

*   `organizationId` (path, string, required) An identifier for the organization the request is being made by. For Omnichannel Inventory, this is the Tenant Group ID (a 36-character UUID) that you can retrieve from your Salesforce core org — not the B2C Commerce `f_ecom_...` realm identifier. See [Commerce API Configuration Values](https://developer.salesforce.com/docs/commerce/commerce-api/guide/commerce-api-configuration-values.html).
    
    The Tenant Group ID (UUID) of the Omnichannel Inventory tenant the request is being made against.
    
      
    Minimum length: 1. Maximum length: 36. Example: `2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52`.
    
    _Example_
    
    ```
    2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `CreateNewDeltaTokenBody`.

_Example: CreateDeltaTokenGroups_

```
{
  "placeType": "GROUP",
  "places": [
    "UnitedStates"
  ]
}
```

_Example: CreateDeltaTokenLocations_

```
{
  "placeType": "LOCATION",
  "places": [
    "warehouse5"
  ]
}
```

#### Responses

*   **200** New Delta Token was created successfully.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `CreateNewDeltaTokenResponse`.
    
    _Example: createNewDeltaToken200_
    
    ```
    {
      "deltaToken": "e3NoYXJkSWQtMDAwMDAwMDE1NzczOTkxNTc2MDItYmE5MGYxNGE6MDAwMDAwMDAwMDAwMDAwMDAwNDQ0fQ=="
    }
    ```
    
*   **400** Invalid request.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: createNewDeltaToken400_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "InvalidRequestParameter",
      "message": "places must be of type location or group",
      "parameterName": "places"
    }
    ```
    
*   **429** The user has sent too many requests in a given amount of time ("rate limiting")
    
    Headers:
    
    *   `Retry-After` (string)
    
    Media type: `application/problem+json`. Schema: `object`.
    
    *   `title` (_string_) A short, human-readable summary of the problem type. It will not change from occurrence to occurrence of the problem, except for purposes of localization.  
        Example: `You do not have enough credit.`.
    *   `type` (_string_, required) A URI reference \[RFC3986\] that identifies the problem type. This specification encourages that, when dereferenced, it provide human-readable documentation for the problem type (e.g., using HTML \[W3C.REC-html5-20141028\]). When this member is not present, its value is assumed to be "about:blank". It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `https://example.com/probs/out-of-credit`.
    *   `detail` (_string_) A human-readable explanation specific to this occurrence of the problem.  
        Example: `Your current balance is 30, but that costs 50.`.
    *   `instance` (_string_) A URI reference that identifies the specific occurrence of the problem. It may or may not yield further information if dereferenced. It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `/account/12345/msgs/abc`.
    
    _Example_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/too-many-requests",
      "title": "Too Many Requests",
      "detail": "You have performed too many requests in a short period of time."
    }
    ```
    

### POST Update a Delta Token stream.

`POST /organizations/{organizationId}/availability-records/delta-token/actions/update`

Operation ID: `updateDeltaToken`. Security: AmOAuth2 (sfcc.inventory.availability.rw, sfcc\_inventory\_availability\_rw).

#### Parameters

*   `organizationId` (path, string, required) An identifier for the organization the request is being made by. For Omnichannel Inventory, this is the Tenant Group ID (a 36-character UUID) that you can retrieve from your Salesforce core org — not the B2C Commerce `f_ecom_...` realm identifier. See [Commerce API Configuration Values](https://developer.salesforce.com/docs/commerce/commerce-api/guide/commerce-api-configuration-values.html).
    
    The Tenant Group ID (UUID) of the Omnichannel Inventory tenant the request is being made against.
    
      
    Minimum length: 1. Maximum length: 36. Example: `2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52`.
    
    _Example_
    
    ```
    2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `UpdateDeltaTokenBody`.

_Example: UpdateDeltaTokenGroups_

```
{
  "deltaToken": "e3NoYXJkSWQtMDAwMDAwMDE1NzczOTkxNTc2MDItYmE5MGYxNGE6MDAwMDAwMDAwMDAwMDAwMDAwNDQ0fQ==",
  "places": [
    "UnitedStates",
    "Canada"
  ]
}
```

#### Responses

*   **200** Delta Token stream updated successfully.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `UpdateDeltaTokenResponse`.
    
    _Example: updateDeltaTokenSuccess_
    
    ```
    {
      "deltaToken": "e3NoYXJkSWQtMDAwMDAwMDE1NzczOTkxNTc2MDItYmE5MGYxNGE6MDAwMDAwMDAwMDAwMDAwMDAwNDQ0fQ==",
      "places": [
        "UnitedStates",
        "Canada"
      ]
    }
    ```
    
*   **400** Invalid request.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: updateDeltaToken400_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "InvalidRequestParameter",
      "message": "The delta token provided is invalid."
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: updateDeltaToken403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "The client is not correctly configured to access the system."
    }
    ```
    
*   **410** Delta Token link expired.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: updateDeltaToken410_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "ExpiredDeltaLink",
      "message": "The delta token provided has expired."
    }
    ```
    
*   **429** The user has sent too many requests in a given amount of time ("rate limiting")
    
    Headers:
    
    *   `Retry-After` (string)
    
    Media type: `application/problem+json`. Schema: `object`.
    
    *   `title` (_string_) A short, human-readable summary of the problem type. It will not change from occurrence to occurrence of the problem, except for purposes of localization.  
        Example: `You do not have enough credit.`.
    *   `type` (_string_, required) A URI reference \[RFC3986\] that identifies the problem type. This specification encourages that, when dereferenced, it provide human-readable documentation for the problem type (e.g., using HTML \[W3C.REC-html5-20141028\]). When this member is not present, its value is assumed to be "about:blank". It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `https://example.com/probs/out-of-credit`.
    *   `detail` (_string_) A human-readable explanation specific to this occurrence of the problem.  
        Example: `Your current balance is 30, but that costs 50.`.
    *   `instance` (_string_) A URI reference that identifies the specific occurrence of the problem. It may or may not yield further information if dereferenced. It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `/account/12345/msgs/abc`.
    
    _Example_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/too-many-requests",
      "title": "Too Many Requests",
      "detail": "You have performed too many requests in a short period of time."
    }
    ```
    

### POST Update a batch of inventory items with one call.

`POST /organizations/{organizationId}/availability-records/actions/batch-update`

Operation ID: `batchInventoryUpdate`. Security: AmOAuth2 (sfcc.inventory.availability.rw, sfcc\_inventory\_availability\_rw).

#### Parameters

*   `organizationId` (path, string, required) An identifier for the organization the request is being made by. For Omnichannel Inventory, this is the Tenant Group ID (a 36-character UUID) that you can retrieve from your Salesforce core org — not the B2C Commerce `f_ecom_...` realm identifier. See [Commerce API Configuration Values](https://developer.salesforce.com/docs/commerce/commerce-api/guide/commerce-api-configuration-values.html).
    
    The Tenant Group ID (UUID) of the Omnichannel Inventory tenant the request is being made against.
    
      
    Minimum length: 1. Maximum length: 36. Example: `2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52`.
    
    _Example_
    
    ```
    2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `BatchInventoryUpdateRequest`.

_Example: BatchUpdateOneRecord_

```
{
  "records": [
    {
      "location": "warehouse5",
      "sku": "sku123",
      "id": "82251928-8863-488e-840b-2aebd10b57ba",
      "onHand": 1200.35,
      "safetyStockCount": 12.45,
      "inTransit": 25,
      "effectiveDate": "2025-05-19T21:13:00Z",
      "futureStock": [
        {
          "expectedDate": "2025-05-31T21:13:00Z",
          "quantity": 10.25
        }
      ],
      "attributeSet": {
        "groupEligibilityExclusion": [
          "GroupA"
        ]
      },
      "externalRefId": "7282822-9823-aaa"
    }
  ]
}
```

#### Responses

*   **200** Batch inventory updated successfully.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `BatchInventoryUpdateErrors`.
    
    _Example: batchInventoryUpdate200_
    
    ```
    {
      "errors": [
        {
          "details": {
            "locationId": "warehouse5",
            "sku": "sku123",
            "id": "82251928-8863-488e-840b-2aebd10b57ba",
            "externalRefId": "7282822-9823-aaa"
          },
          "message": "Inventory record update failed",
          "errorCode": "InvalidRequest"
        }
      ]
    }
    ```
    
*   **204** Batch inventory updated successfully.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
*   **400** Invalid request.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: batchInventoryUpdate400_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "InvalidRequestParameter",
      "message": "Invalid characters in sku: bad$sku",
      "parameterName": "sku"
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: batchInventoryUpdate403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "The client is not correctly configured to access the system."
    }
    ```
    
*   **429** The user has sent too many requests in a given amount of time ("rate limiting")
    
    Headers:
    
    *   `Retry-After` (string)
    
    Media type: `application/problem+json`. Schema: `object`.
    
    *   `title` (_string_) A short, human-readable summary of the problem type. It will not change from occurrence to occurrence of the problem, except for purposes of localization.  
        Example: `You do not have enough credit.`.
    *   `type` (_string_, required) A URI reference \[RFC3986\] that identifies the problem type. This specification encourages that, when dereferenced, it provide human-readable documentation for the problem type (e.g., using HTML \[W3C.REC-html5-20141028\]). When this member is not present, its value is assumed to be "about:blank". It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `https://example.com/probs/out-of-credit`.
    *   `detail` (_string_) A human-readable explanation specific to this occurrence of the problem.  
        Example: `Your current balance is 30, but that costs 50.`.
    *   `instance` (_string_) A URI reference that identifies the specific occurrence of the problem. It may or may not yield further information if dereferenced. It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `/account/12345/msgs/abc`.
    
    _Example_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/too-many-requests",
      "title": "Too Many Requests",
      "detail": "You have performed too many requests in a short period of time."
    }
    ```
    

### PATCH Partially update a batch of inventory items with one call. Only fields that are included in the request will be updated.

`PATCH /organizations/{organizationId}/availability-records/actions/batch-update`

Operation ID: `batchInventoryPatch`. Security: AmOAuth2 (sfcc.inventory.availability.rw, sfcc\_inventory\_availability\_rw).

#### Parameters

*   `organizationId` (path, string, required) An identifier for the organization the request is being made by. For Omnichannel Inventory, this is the Tenant Group ID (a 36-character UUID) that you can retrieve from your Salesforce core org — not the B2C Commerce `f_ecom_...` realm identifier. See [Commerce API Configuration Values](https://developer.salesforce.com/docs/commerce/commerce-api/guide/commerce-api-configuration-values.html).
    
    The Tenant Group ID (UUID) of the Omnichannel Inventory tenant the request is being made against.
    
      
    Minimum length: 1. Maximum length: 36. Example: `2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52`.
    
    _Example_
    
    ```
    2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `BatchInventoryUpdateRequest`.

_Example: BatchInventoryPatchRequest_

```
{
  "records": [
    {
      "id": "82251928-8863-488e-840b-2aebd10b57ba",
      "externalRefId": "7282822-9823-aaa",
      "location": "warehouse5",
      "sku": "sku123",
      "onHand": 1200.35,
      "safetyStockCount": 12.45,
      "inTransit": 25,
      "effectiveDate": "2025-05-19T21:13:00Z",
      "futureStock": [
        {
          "expectedDate": "2025-05-31T21:13:00Z",
          "quantity": 10.25
        }
      ],
      "attributeSet": {
        "groupEligibilityExclusion": [
          "arizona",
          "utah"
        ]
      }
    },
    {
      "id": "82251928-8863-488e-840b-2aebd10b6666",
      "externalRefId": "7282822-9823-bbb",
      "location": "warehouse6",
      "sku": "sku456",
      "onHand": 500.75,
      "safetyStockCount": 25,
      "inTransit": 0,
      "effectiveDate": "2025-05-19T21:13:00Z",
      "futureStock": [
        {
          "expectedDate": "2025-06-15T21:13:00Z",
          "quantity": 50
        }
      ],
      "attributeSet": {
        "groupEligibilityExclusion": [
          "california"
        ]
      }
    }
  ]
}
```

#### Responses

*   **200** Batch inventory partially updated with potentially some errors reported.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `BatchInventoryUpdateErrors`.
    
    _Example: batchInventoryPatch200_
    
    ```
    {
      "errors": [
        {
          "details": {
            "locationId": "warehouse5",
            "sku": "sku123",
            "id": "82251928-8863-488e-840b-2aebd10b57ba",
            "externalRefId": "7282822-9823-aaa"
          },
          "message": "Inventory record update failed",
          "errorCode": "InventoryReset"
        },
        {
          "details": {
            "locationId": "warehouse6",
            "sku": "sku456",
            "id": "82251928-8863-488e-840b-2aebd10b6666",
            "externalRefId": "7282822-9823-bbb"
          },
          "message": "Location not found",
          "errorCode": "EntityNotFound"
        }
      ]
    }
    ```
    
*   **204** All batch inventory items updated successfully.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
*   **400** Invalid request.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: batchInventoryPatch400_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "InvalidRequestParameter",
      "message": "An invalid request parameter was provided.",
      "parameterName": "location"
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: batchInventoryPatch403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "The client is not correctly configured to access the system."
    }
    ```
    
*   **429** The user has sent too many requests in a given amount of time ("rate limiting")
    
    Headers:
    
    *   `Retry-After` (string)
    
    Media type: `application/problem+json`. Schema: `object`.
    
    *   `title` (_string_) A short, human-readable summary of the problem type. It will not change from occurrence to occurrence of the problem, except for purposes of localization.  
        Example: `You do not have enough credit.`.
    *   `type` (_string_, required) A URI reference \[RFC3986\] that identifies the problem type. This specification encourages that, when dereferenced, it provide human-readable documentation for the problem type (e.g., using HTML \[W3C.REC-html5-20141028\]). When this member is not present, its value is assumed to be "about:blank". It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `https://example.com/probs/out-of-credit`.
    *   `detail` (_string_) A human-readable explanation specific to this occurrence of the problem.  
        Example: `Your current balance is 30, but that costs 50.`.
    *   `instance` (_string_) A URI reference that identifies the specific occurrence of the problem. It may or may not yield further information if dereferenced. It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `/account/12345/msgs/abc`.
    
    _Example_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/too-many-requests",
      "title": "Too Many Requests",
      "detail": "You have performed too many requests in a short period of time."
    }
    ```
    

### POST Initiate an asynchronous batch-deletion of inventory records.

`POST /organizations/{organizationId}/availability-records/actions/batch-deletions`

Operation ID: `initiateBatchDeletion`. Security: AmOAuth2 (sfcc.inventory.availability.rw, sfcc\_inventory\_availability\_rw).

Returns a `batchId` and a single-use upload link the customer must POST file bytes to within `linkDuration` minutes. The file is processed row-by-row through the same delete code path as the per-item DELETE endpoint; per-row outcomes are reported in a downloadable result file. At most one batch-deletion job runs per organization at a time.

#### Parameters

*   `organizationId` (path, string, required) An identifier for the organization the request is being made by. For Omnichannel Inventory, this is the Tenant Group ID (a 36-character UUID) that you can retrieve from your Salesforce core org — not the B2C Commerce `f_ecom_...` realm identifier. See [Commerce API Configuration Values](https://developer.salesforce.com/docs/commerce/commerce-api/guide/commerce-api-configuration-values.html).
    
    The Tenant Group ID (UUID) of the Omnichannel Inventory tenant the request is being made against.
    
      
    Minimum length: 1. Maximum length: 36. Example: `2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52`.
    
    _Example_
    
    ```
    2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `BatchDeletionInitiateRequest`.

_Example: BatchDeletionInitiateRequestCsvGzipExample_ Initiate a batch-deletion of a gzip-compressed CSV file with SHA-256 integrity verification. Either CSV or NDJSON may be gzipped — fileFormat and fileEncoding are independent.

```
{
  "fileName": "deletions-2026-06-08.csv.gz",
  "fileFormat": "CSV",
  "fileEncoding": "GZIP",
  "gzipped": true,
  "fileHash": "15fba5d9facf494749b9cfabdc2c8fe1c73d974b9579bc67ab293e607f3c92bb",
  "fileHashType": "SHA-256",
  "linkDuration": 30
}
```

_Example: BatchDeletionInitiateRequestNdjsonGzipExample_ Initiate a batch-deletion of a gzip-compressed NDJSON file with SHA-512 integrity verification. NDJSON typically compresses 15–20× under gzip; CSV typically 10–15×.

```
{
  "fileName": "deletions-2026-06-08.json.gz",
  "fileFormat": "JSON",
  "fileEncoding": "GZIP",
  "gzipped": true,
  "fileHash": "3f968146b484897b11bd9bb4d298d8e0e1681741099c519e4d47d0419bd309797203b57b2bbce069a495dd8b9cc6ab2d165aef8a79152c791cd76e3de89ba442",
  "fileHashType": "SHA-512",
  "linkDuration": 30
}
```

_Example: BatchDeletionInitiateRequestPlainNdjsonExample_ Initiate a batch-deletion of an uncompressed NDJSON file. fileEncoding is omitted; integrity verification is skipped (fileHash and fileHashType also omitted). Plain CSV submissions follow the same shape with fileFormat=CSV.

```
{
  "fileName": "deletions-2026-06-08.json",
  "fileFormat": "JSON",
  "linkDuration": 60
}
```

#### Responses

*   **201** Batch-deletion job successfully initiated. The response carries the batchId for polling and an absolute uploadLink the customer must POST file bytes to.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `BatchDeletionInitiateResponse`.
    
    _Example: BatchDeletionInitiateResponseExample_ A successful initiate response with absolute upload and status links.
    
    ```
    {
      "batchId": "d88e54c5-23ed-4e33-a6a9-c31dc810662b",
      "uploadLinkId": "7e11e6fa-2a4a-4a8b-99f3-2f6e6e4e5a51",
      "statusLink": "/inventory/availability/v1/organizations/1def0875-f84b-4e19-ac8f-fb8419484299/availability-records/actions/batch-deletions/d88e54c5-23ed-4e33-a6a9-c31dc810662b/status",
      "uploadLink": "/inventory/availability/v1/organizations/1def0875-f84b-4e19-ac8f-fb8419484299/availability-records/actions/batch-deletions/upload/7e11e6fa-2a4a-4a8b-99f3-2f6e6e4e5a51",
      "uploadMethod": "POST",
      "uploadLinkExpirationUTC": "2026-06-08T15:10:04.357Z"
    }
    ```
    
*   **400** Invalid request. linkDuration is missing or out of range, fileFormat is unrecognized, or the request body cannot be parsed.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: initiateBatchDeletion400_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "InvalidRequestParameter",
      "message": "linkDuration must be between 1 and 60 inclusive.",
      "parameterName": "linkDuration"
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: initiateBatchDeletion403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "The client is not correctly configured to access the system."
    }
    ```
    
*   **409** A batch-deletion job is already in flight for this organization. At most one batch-deletion job runs per tenant at a time. Wait for the in-flight job to terminate before initiating another.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: initiateBatchDeletion409_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "BatchDeletionInProgress",
      "message": "A batch-deletion job is already in flight for this organization. At most one batch-deletion job runs per tenant at a time."
    }
    ```
    
*   **429** The user has sent too many requests in a given amount of time ("rate limiting")
    
    Headers:
    
    *   `Retry-After` (string)
    
    Media type: `application/problem+json`. Schema: `object`.
    
    *   `title` (_string_) A short, human-readable summary of the problem type. It will not change from occurrence to occurrence of the problem, except for purposes of localization.  
        Example: `You do not have enough credit.`.
    *   `type` (_string_, required) A URI reference \[RFC3986\] that identifies the problem type. This specification encourages that, when dereferenced, it provide human-readable documentation for the problem type (e.g., using HTML \[W3C.REC-html5-20141028\]). When this member is not present, its value is assumed to be "about:blank". It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `https://example.com/probs/out-of-credit`.
    *   `detail` (_string_) A human-readable explanation specific to this occurrence of the problem.  
        Example: `Your current balance is 30, but that costs 50.`.
    *   `instance` (_string_) A URI reference that identifies the specific occurrence of the problem. It may or may not yield further information if dereferenced. It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `/account/12345/msgs/abc`.
    
    _Example_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/too-many-requests",
      "title": "Too Many Requests",
      "detail": "You have performed too many requests in a short period of time."
    }
    ```
    

### POST Upload the batch-deletion file as a multipart form part. <br> The gateway has a filesize limit of 100 MB. <br> If the file is larger than 100 MB, send it gzip-compressed and declare fileEncoding=GZIP (or gzipped=true) on initiate.

`POST /organizations/{organizationId}/availability-records/actions/batch-deletions/upload/{uploadLinkId}`

Operation ID: `uploadBatchDeletionFile`. Security: AmOAuth2 (sfcc.inventory.availability.rw, sfcc\_inventory\_availability\_rw).

Submit the file (CSV or NDJSON, optionally gzip-compressed) as the `file` part of a `multipart/form-data` request. This matches the inventory-imports upload contract so customers can reuse the same upload code. The integrity hash declared at initiate is verified asynchronously by the batch-job runner; a hash mismatch surfaces as a FAILED status from the status endpoint, not as a 400 here.

#### Parameters

*   `uploadLinkId` (path, string, required) The single-use upload-link identifier embedded in the uploadLink returned by initiate. Distinct from batchId so the upload URL can be safely shared without exposing the batch's status URL.  
    Maximum length: 128. Example: `7e11e6fa-2a4a-4a8b-99f3-2f6e6e4e5a51`.
*   `organizationId` (path, string, required) An identifier for the organization the request is being made by. For Omnichannel Inventory, this is the Tenant Group ID (a 36-character UUID) that you can retrieve from your Salesforce core org — not the B2C Commerce `f_ecom_...` realm identifier. See [Commerce API Configuration Values](https://developer.salesforce.com/docs/commerce/commerce-api/guide/commerce-api-configuration-values.html).
    
    The Tenant Group ID (UUID) of the Omnichannel Inventory tenant the request is being made against.
    
      
    Minimum length: 1. Maximum length: 36. Example: `2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52`.
    
    _Example_
    
    ```
    2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52
    ```
    

#### Request body (required)

Multipart form with a single `file` part containing the CSV or NDJSON payload, optionally gzip-compressed. The examples below show the decompressed content; gzip the same bytes if fileEncoding=GZIP was declared at initiate.

Media type: `multipart/form-data`. Schema: `object`.

*   `file` (_string (binary)_, required)

_Example: BatchDeletionUploadFileCsvExample_ CSV upload-file contents. First non-blank line is the header (locationId, sku, and requestId in any case-insensitive order); subsequent lines are data rows. Sent as the \`file\` part of a multipart/form-data request; gzip the same bytes if fileEncoding=GZIP was declared at initiate.

```
locationId,sku,requestId
warehouse5,sku-abc-123,req-9f3c0a01-1
warehouse5,sku-abc-124,req-9f3c0a01-2
warehouse-east,sku-xyz-789,req-9f3c0a01-3
```

_Example: BatchDeletionUploadFileNdjsonExample_ NDJSON upload-file contents. One JSON object per line; no surrounding array, no commas between lines. Sent as the \`file\` part of a multipart/form-data request; gzip the same bytes if fileEncoding=GZIP was declared at initiate.

```
{"locationId":"warehouse5","sku":"sku-abc-123","requestId":"req-9f3c0a01-1"}
{"locationId":"warehouse5","sku":"sku-abc-124","requestId":"req-9f3c0a01-2"}
{"locationId":"warehouse-east","sku":"sku-xyz-789","requestId":"req-9f3c0a01-3"}
```

#### Responses

*   **204** File received. The batch transitions from STAGING to SUBMITTED and is picked up by the next job-launcher tick.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: uploadBatchDeletionFile403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "The client is not correctly configured to access the system."
    }
    ```
    
*   **404** No upload link exists with the supplied uploadLinkId.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: uploadBatchDeletionFile404_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "EntityNotFound",
      "message": "An invalid entity was provided."
    }
    ```
    
*   **409** A file has already been received for this upload link. Each upload link is single-use; initiate a new batch-deletion to retry.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: uploadBatchDeletionFile409_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "FileAlreadyReceived",
      "message": "A file has already been received for this upload link."
    }
    ```
    
*   **410** The upload link has expired. Initiate a new batch-deletion to obtain a fresh upload link.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: uploadBatchDeletionFile410_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "ExpiredUploadLink",
      "message": "The upload link has expired. Initiate a new batch-deletion to obtain a fresh upload link."
    }
    ```
    
*   **413** The uploaded file exceeds the 100 MB limit. Send the file gzip-compressed.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: uploadBatchDeletionFile413_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "PayloadTooLarge",
      "message": "The uploaded file exceeds the 100 MB limit. Send the file gzip-compressed."
    }
    ```
    
*   **429** The user has sent too many requests in a given amount of time ("rate limiting")
    
    Headers:
    
    *   `Retry-After` (string)
    
    Media type: `application/problem+json`. Schema: `object`.
    
    *   `title` (_string_) A short, human-readable summary of the problem type. It will not change from occurrence to occurrence of the problem, except for purposes of localization.  
        Example: `You do not have enough credit.`.
    *   `type` (_string_, required) A URI reference \[RFC3986\] that identifies the problem type. This specification encourages that, when dereferenced, it provide human-readable documentation for the problem type (e.g., using HTML \[W3C.REC-html5-20141028\]). When this member is not present, its value is assumed to be "about:blank". It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `https://example.com/probs/out-of-credit`.
    *   `detail` (_string_) A human-readable explanation specific to this occurrence of the problem.  
        Example: `Your current balance is 30, but that costs 50.`.
    *   `instance` (_string_) A URI reference that identifies the specific occurrence of the problem. It may or may not yield further information if dereferenced. It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `/account/12345/msgs/abc`.
    
    _Example_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/too-many-requests",
      "title": "Too Many Requests",
      "detail": "You have performed too many requests in a short period of time."
    }
    ```
    

### GET Retrieve the current status of a batch-deletion job.

`GET /organizations/{organizationId}/availability-records/actions/batch-deletions/{batchId}/status`

Operation ID: `getBatchDeletionStatus`. Security: AmOAuth2 (sfcc.inventory.availability.rw, sfcc\_inventory\_availability\_rw).

While the batch is running, the response carries aggregate read and processed counts. Once the batch reaches a terminal state, the response carries the final counts plus a `fullResults` block whose `href` points at the downloadable result file.

#### Parameters

*   `batchId` (path, string, required) The unique identifier returned by the batch-deletion initiate endpoint. Used to poll status, download the result file, and clean up or cancel the batch.  
    Maximum length: 128. Example: `d88e54c5-23ed-4e33-a6a9-c31dc810662b`.
*   `organizationId` (path, string, required) An identifier for the organization the request is being made by. For Omnichannel Inventory, this is the Tenant Group ID (a 36-character UUID) that you can retrieve from your Salesforce core org — not the B2C Commerce `f_ecom_...` realm identifier. See [Commerce API Configuration Values](https://developer.salesforce.com/docs/commerce/commerce-api/guide/commerce-api-configuration-values.html).
    
    The Tenant Group ID (UUID) of the Omnichannel Inventory tenant the request is being made against.
    
      
    Minimum length: 1. Maximum length: 36. Example: `2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52`.
    
    _Example_
    
    ```
    2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52
    ```
    

#### Responses

*   **200** Status snapshot for the supplied batchId.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `BatchDeletionStatusResponse`.
    
    _Example: BatchDeletionStatusRunningExample_ Status snapshot while the job is actively processing rows. fullResults is absent until the job is terminal.
    
    ```
    {
      "batchId": "d88e54c5-23ed-4e33-a6a9-c31dc810662b",
      "status": "RUNNING",
      "batchDeletion": {
        "startTimeUTC": "2026-06-08T15:11:00.000Z",
        "recordsReadCount": 250000,
        "recordsProcessedCount": 248912
      }
    }
    ```
    
    _Example: BatchDeletionStatusCompletedExample_ Status snapshot once the job has reached a terminal state. fullResults points at the downloadable NDJSON.gz result file.
    
    ```
    {
      "batchId": "d88e54c5-23ed-4e33-a6a9-c31dc810662b",
      "status": "COMPLETED",
      "batchDeletion": {
        "startTimeUTC": "2026-06-08T15:11:00.000Z",
        "endTimeUTC": "2026-06-08T15:14:23.421Z",
        "recordsReadCount": 1000000,
        "recordsProcessedCount": 1000000,
        "fullResults": {
          "href": "/inventory/availability/v1/organizations/1def0875-f84b-4e19-ac8f-fb8419484299/availability-records/actions/batch-deletions/d88e54c5-23ed-4e33-a6a9-c31dc810662b/result",
          "exportResultExpirationUTC": "2026-06-09T15:14:23.421Z"
        }
      }
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: getBatchDeletionStatus403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "The client is not correctly configured to access the system."
    }
    ```
    
*   **404** No batch-deletion job exists with the supplied batchId, or it has been cleaned up.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: getBatchDeletionStatus404_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "EntityNotFound",
      "entity": "BatchDeletion",
      "entityId": "d88e54c5-23ed-4e33-a6a9-c31dc810662b",
      "message": "BatchDeletion with id 'd88e54c5-23ed-4e33-a6a9-c31dc810662b' does not exist"
    }
    ```
    
*   **429** The user has sent too many requests in a given amount of time ("rate limiting")
    
    Headers:
    
    *   `Retry-After` (string)
    
    Media type: `application/problem+json`. Schema: `object`.
    
    *   `title` (_string_) A short, human-readable summary of the problem type. It will not change from occurrence to occurrence of the problem, except for purposes of localization.  
        Example: `You do not have enough credit.`.
    *   `type` (_string_, required) A URI reference \[RFC3986\] that identifies the problem type. This specification encourages that, when dereferenced, it provide human-readable documentation for the problem type (e.g., using HTML \[W3C.REC-html5-20141028\]). When this member is not present, its value is assumed to be "about:blank". It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `https://example.com/probs/out-of-credit`.
    *   `detail` (_string_) A human-readable explanation specific to this occurrence of the problem.  
        Example: `Your current balance is 30, but that costs 50.`.
    *   `instance` (_string_) A URI reference that identifies the specific occurrence of the problem. It may or may not yield further information if dereferenced. It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `/account/12345/msgs/abc`.
    
    _Example_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/too-many-requests",
      "title": "Too Many Requests",
      "detail": "You have performed too many requests in a short period of time."
    }
    ```
    

### GET Download the result file for a terminal batch-deletion job. The file is gzip-compressed NDJSON; the customer decompresses locally. Result files are retained for 24 hours after the batch reaches a terminal state.

`GET /organizations/{organizationId}/availability-records/actions/batch-deletions/{batchId}/result`

Operation ID: `downloadBatchDeletionResult`. Security: AmOAuth2 (sfcc.inventory.availability.rw, sfcc\_inventory\_availability\_rw).

The first line of the decompressed file is a summary object (batchId, status, timestamps, totalRows, successful, rejected, failed). Subsequent lines are one per input row, each carrying outcome (SUCCESS, REJECTED, or FAILED) and — for non-success rows — rejectionCode and rejectionMessage. Every input row is represented; reconciliation does not require inferring success from the absence of a row.

#### Parameters

*   `batchId` (path, string, required) The unique identifier returned by the batch-deletion initiate endpoint. Used to poll status, download the result file, and clean up or cancel the batch.  
    Maximum length: 128. Example: `d88e54c5-23ed-4e33-a6a9-c31dc810662b`.
*   `organizationId` (path, string, required) An identifier for the organization the request is being made by. For Omnichannel Inventory, this is the Tenant Group ID (a 36-character UUID) that you can retrieve from your Salesforce core org — not the B2C Commerce `f_ecom_...` realm identifier. See [Commerce API Configuration Values](https://developer.salesforce.com/docs/commerce/commerce-api/guide/commerce-api-configuration-values.html).
    
    The Tenant Group ID (UUID) of the Omnichannel Inventory tenant the request is being made against.
    
      
    Minimum length: 1. Maximum length: 36. Example: `2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52`.
    
    _Example_
    
    ```
    2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52
    ```
    

#### Responses

*   **200** Successfully retrieved the gzip-compressed NDJSON result file. The wire bytes are gzipped; the examples below show the decompressed content the customer sees after `gunzip`.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/octet-stream`. Schema: `BinaryFile`.
    
    _Example: BatchDeletionResultAllSuccessExample_ Result file (decompressed) for a job where every row deleted successfully. Line 1 is a summary object; subsequent lines are one JSON object per input row, in submission order. SUCCESS rows omit rejectionCode and rejectionMessage by convention.
    
    ```
    {"batchId":"d88e54c5-23ed-4e33-a6a9-c31dc810662b","status":"COMPLETED","submittedAt":"2026-06-08T15:10:42.901Z","startedAt":"2026-06-08T15:11:00.000Z","finishedAt":"2026-06-08T15:14:23.421Z","totalRows":3,"successful":3,"rejected":0,"failed":0}
    {"rowNumber":1,"locationId":"warehouse5","sku":"sku-abc-123","requestId":"req-9f3c0a01-1","outcome":"SUCCESS"}
    {"rowNumber":2,"locationId":"warehouse5","sku":"sku-abc-124","requestId":"req-9f3c0a01-2","outcome":"SUCCESS"}
    {"rowNumber":3,"locationId":"warehouse-east","sku":"sku-xyz-789","requestId":"req-9f3c0a01-3","outcome":"SUCCESS"}
    ```
    
    _Example: BatchDeletionResultMixedOutcomesExample_ Result file (decompressed) for a job that completed with a mix of SUCCESS, REJECTED, and FAILED rows. REJECTED rows carry a rejectionCode drawn from the documented set (INVALID\_ROW, LOCATION\_NOT\_FOUND, SKU\_NOT\_FOUND, EXPORT\_IN\_PROGRESS); FAILED rows surface as UNEXPECTED\_ERROR. The batch's overall status remains COMPLETED — per-row failures do not terminate the job.
    
    ```
    {"batchId":"d88e54c5-23ed-4e33-a6a9-c31dc810662b","status":"COMPLETED","submittedAt":"2026-06-08T15:10:42.901Z","startedAt":"2026-06-08T15:11:00.000Z","finishedAt":"2026-06-08T15:14:23.421Z","totalRows":4,"successful":2,"rejected":1,"failed":1}
    {"rowNumber":1,"locationId":"warehouse5","sku":"sku-abc-123","requestId":"req-9f3c0a01-1","outcome":"SUCCESS"}
    {"rowNumber":2,"locationId":"loc-does-not-exist","sku":"sku-abc-123","requestId":"req-9f3c0a01-2","outcome":"REJECTED","rejectionCode":"LOCATION_NOT_FOUND","rejectionMessage":"locationId with id 'loc-does-not-exist' does not exist"}
    {"rowNumber":3,"locationId":"warehouse5","sku":"sku-abc-124","requestId":"req-9f3c0a01-3","outcome":"FAILED","rejectionCode":"UNEXPECTED_ERROR","rejectionMessage":"An unexpected error occurred while processing this row."}
    {"rowNumber":4,"locationId":"warehouse-east","sku":"sku-xyz-789","requestId":"req-9f3c0a01-4","outcome":"SUCCESS"}
    ```
    
    _Example: BatchDeletionResultFailedBatchExample_ Result file (decompressed) for a job that landed FAILED (e.g., hash mismatch on the validate step, or unparseable input file). The batch never iterated rows, so totalRows is 0. The customer resubmits.
    
    ```
    {"batchId":"d88e54c5-23ed-4e33-a6a9-c31dc810662b","status":"FAILED","submittedAt":"2026-06-08T15:10:42.901Z","finishedAt":"2026-06-08T15:11:01.117Z","totalRows":0,"successful":0,"rejected":0,"failed":0}
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: downloadBatchDeletionResult403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "The client is not correctly configured to access the system."
    }
    ```
    
*   **404**
    
    Returned in three cases — (a) no batch-deletion job exists with the supplied batchId; (b) the file has not yet been uploaded for this batch (status is STAGING or WAITING — no result file to fetch yet); (c) the result file is not present in storage (the job aborted before the finalizer ran, or the object is otherwise missing).
    
    Cases (a) and (b) emit an identical wire payload (entity="BatchDeletion") and cannot be distinguished from this response alone. To distinguish them, the client should call GET /{batchId}/status — an unknown batchId returns 404 there as well, while a batch in STAGING/WAITING returns 200 with the corresponding status. Case (c) is distinguishable directly here by entity="Result file for BatchDeletion".
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example downloadBatchDeletionResult404UnknownOrPreTerminal: same as GET /organizations/{organizationId}/availability-records/actions/batch-deletions/{batchId}/status 404 response._
    
    _Example: downloadBatchDeletionResult404ResultFileMissing_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "EntityNotFound",
      "entity": "Result file for BatchDeletion",
      "entityId": "d88e54c5-23ed-4e33-a6a9-c31dc810662b",
      "message": "Result file for BatchDeletion with id 'd88e54c5-23ed-4e33-a6a9-c31dc810662b' does not exist"
    }
    ```
    
*   **409** The batch is not yet in a terminal state. Poll status and try again once the batch reaches COMPLETED, FAILED, STOPPED, or EXPIRED.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: downloadBatchDeletionResult409_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "BatchDeletionInProgress",
      "message": "The result file is not yet available. Poll status and try again once the batch reaches a terminal state."
    }
    ```
    
*   **410** The result file has been cleaned up after the 24-hour retention window.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: downloadBatchDeletionResult410_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "ExpiredResultLink",
      "message": "The batch-deletion result file has been retained for the maximum 24 hours and is no longer available."
    }
    ```
    
*   **429** The user has sent too many requests in a given amount of time ("rate limiting")
    
    Headers:
    
    *   `Retry-After` (string)
    
    Media type: `application/problem+json`. Schema: `object`.
    
    *   `title` (_string_) A short, human-readable summary of the problem type. It will not change from occurrence to occurrence of the problem, except for purposes of localization.  
        Example: `You do not have enough credit.`.
    *   `type` (_string_, required) A URI reference \[RFC3986\] that identifies the problem type. This specification encourages that, when dereferenced, it provide human-readable documentation for the problem type (e.g., using HTML \[W3C.REC-html5-20141028\]). When this member is not present, its value is assumed to be "about:blank". It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `https://example.com/probs/out-of-credit`.
    *   `detail` (_string_) A human-readable explanation specific to this occurrence of the problem.  
        Example: `Your current balance is 30, but that costs 50.`.
    *   `instance` (_string_) A URI reference that identifies the specific occurrence of the problem. It may or may not yield further information if dereferenced. It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `/account/12345/msgs/abc`.
    
    _Example_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/too-many-requests",
      "title": "Too Many Requests",
      "detail": "You have performed too many requests in a short period of time."
    }
    ```
    

### DELETE Clean up a terminal batch-deletion job.

`DELETE /organizations/{organizationId}/availability-records/actions/batch-deletions/{batchId}`

Operation ID: `deleteBatchDeletion`. Security: AmOAuth2 (sfcc.inventory.availability.rw, sfcc\_inventory\_availability\_rw).

Removes the job record and the associated result file. There is no cancel-in-flight path; a request against a still-running batch returns 409.

#### Parameters

*   `batchId` (path, string, required) The unique identifier returned by the batch-deletion initiate endpoint. Used to poll status, download the result file, and clean up or cancel the batch.  
    Maximum length: 128. Example: `d88e54c5-23ed-4e33-a6a9-c31dc810662b`.
*   `organizationId` (path, string, required) An identifier for the organization the request is being made by. For Omnichannel Inventory, this is the Tenant Group ID (a 36-character UUID) that you can retrieve from your Salesforce core org — not the B2C Commerce `f_ecom_...` realm identifier. See [Commerce API Configuration Values](https://developer.salesforce.com/docs/commerce/commerce-api/guide/commerce-api-configuration-values.html).
    
    The Tenant Group ID (UUID) of the Omnichannel Inventory tenant the request is being made against.
    
      
    Minimum length: 1. Maximum length: 36. Example: `2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52`.
    
    _Example_
    
    ```
    2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52
    ```
    

#### Responses

*   **204** Batch-deletion record and result file successfully cleaned up.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: deleteBatchDeletion403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "The client is not correctly configured to access the system."
    }
    ```
    
*   **404** No batch-deletion job exists with the supplied batchId.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example deleteBatchDeletion404: same as GET /organizations/{organizationId}/availability-records/actions/batch-deletions/{batchId}/status 404 response._
    
*   **409** The batch is still running. Wait for it to reach a terminal state before cleaning up.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: deleteBatchDeletion409_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "BatchDeletionInProgress",
      "message": "The batch-deletion job is still running. Wait for it to reach a terminal state before deleting."
    }
    ```
    
*   **429** The user has sent too many requests in a given amount of time ("rate limiting")
    
    Headers:
    
    *   `Retry-After` (string)
    
    Media type: `application/problem+json`. Schema: `object`.
    
    *   `title` (_string_) A short, human-readable summary of the problem type. It will not change from occurrence to occurrence of the problem, except for purposes of localization.  
        Example: `You do not have enough credit.`.
    *   `type` (_string_, required) A URI reference \[RFC3986\] that identifies the problem type. This specification encourages that, when dereferenced, it provide human-readable documentation for the problem type (e.g., using HTML \[W3C.REC-html5-20141028\]). When this member is not present, its value is assumed to be "about:blank". It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `https://example.com/probs/out-of-credit`.
    *   `detail` (_string_) A human-readable explanation specific to this occurrence of the problem.  
        Example: `Your current balance is 30, but that costs 50.`.
    *   `instance` (_string_) A URI reference that identifies the specific occurrence of the problem. It may or may not yield further information if dereferenced. It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `/account/12345/msgs/abc`.
    
    _Example_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/too-many-requests",
      "title": "Too Many Requests",
      "detail": "You have performed too many requests in a short period of time."
    }
    ```
    

### POST Retrieve changes that have occurred since a given Delta Token. An initial Delta Token is obtained from an export call; subsequent Delta Tokens are returned from this call.

`POST /organizations/{organizationId}/availability-records/actions/get-deltas`

Operation ID: `getAvailabilityDeltas`. Security: AmOAuth2 (sfcc.inventory.availability, sfcc\_inventory\_availability).

#### Parameters

*   `organizationId` (path, string, required) An identifier for the organization the request is being made by. For Omnichannel Inventory, this is the Tenant Group ID (a 36-character UUID) that you can retrieve from your Salesforce core org — not the B2C Commerce `f_ecom_...` realm identifier. See [Commerce API Configuration Values](https://developer.salesforce.com/docs/commerce/commerce-api/guide/commerce-api-configuration-values.html).
    
    The Tenant Group ID (UUID) of the Omnichannel Inventory tenant the request is being made against.
    
      
    Minimum length: 1. Maximum length: 36. Example: `2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52`.
    
    _Example_
    
    ```
    2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `GetAvailabilityDeltasPostBody`.

_Example: getAvailabilityDeltaRequest_

```
{
  "deltaToken": "e3NoYXJkSWQtMDAwMDAwMDE1NzczOTkxNTc2MDItYmE5MGYxNGE6MDAwMDAwMDAwMDAwMDAwMDAwNDQ0fQ=="
}
```

#### Responses

*   **200** Changes are returned in the body with a new Delta Token to use for the next call.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `GetAvailabilityDeltasResponse200`.
    
    _Example: getAvailabilityDeltas200_
    
    ```
    {
      "nextDeltaToken": "e3NoYXJkSWQtMDAwMDAwMDE1NzczOTkxNTc2MDItYmE5MGYxNGE6MDAwMDAwMDAwMDAwMDAwMDAwNDQ0fQ==",
      "shouldQueryAgain": true,
      "records": [
        {
          "sku": "sku123",
          "deltaType": "Change",
          "id": "UnitedStates",
          "effectiveDate": "2019-07-24T21:13:00Z",
          "sequenceNumber": 123,
          "onHand": 1200.35,
          "atf": 1137.65,
          "ato": 1147.9,
          "reserved": 50.25,
          "safetyStockCount": 12.45,
          "futures": [
            {
              "expectedDate": "2019-07-24T21:13:00Z",
              "quantity": 10.25
            }
          ],
          "adjustments": 35,
          "inTransit": 25
        }
      ]
    }
    ```
    
*   **400** Invalid request.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: getAvailabilityDeltas400_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "ExpiredDeltaLink",
      "message": "'id' The Delta Link is expired",
      "parameterName": "Delta Link"
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: getAvailabilityDeltas403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "The client is not correctly configured to access the system."
    }
    ```
    
*   **410** Delta Token link expired.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: getAvailabilityDeltas410_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "ExpiredDeltaLink",
      "message": "The delta token provided has expired."
    }
    ```
    
*   **429** The user has sent too many requests in a given amount of time ("rate limiting")
    
    Headers:
    
    *   `Retry-After` (string)
    
    Media type: `application/problem+json`. Schema: `object`.
    
    *   `title` (_string_) A short, human-readable summary of the problem type. It will not change from occurrence to occurrence of the problem, except for purposes of localization.  
        Example: `You do not have enough credit.`.
    *   `type` (_string_, required) A URI reference \[RFC3986\] that identifies the problem type. This specification encourages that, when dereferenced, it provide human-readable documentation for the problem type (e.g., using HTML \[W3C.REC-html5-20141028\]). When this member is not present, its value is assumed to be "about:blank". It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `https://example.com/probs/out-of-credit`.
    *   `detail` (_string_) A human-readable explanation specific to this occurrence of the problem.  
        Example: `Your current balance is 30, but that costs 50.`.
    *   `instance` (_string_) A URI reference that identifies the specific occurrence of the problem. It may or may not yield further information if dereferenced. It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `/account/12345/msgs/abc`.
    
    _Example_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/too-many-requests",
      "title": "Too Many Requests",
      "detail": "You have performed too many requests in a short period of time."
    }
    ```
    

### POST Get SKU availability by location, by group, or by both.

`POST /organizations/{organizationId}/availability-records/actions/get-availability`

Operation ID: `skuAvailabilityByLocationAndOrGroup`. Security: AmOAuth2 (sfcc.inventory.availability, sfcc\_inventory\_availability).

#### Parameters

*   `organizationId` (path, string, required) An identifier for the organization the request is being made by. For Omnichannel Inventory, this is the Tenant Group ID (a 36-character UUID) that you can retrieve from your Salesforce core org — not the B2C Commerce `f_ecom_...` realm identifier. See [Commerce API Configuration Values](https://developer.salesforce.com/docs/commerce/commerce-api/guide/commerce-api-configuration-values.html).
    
    The Tenant Group ID (UUID) of the Omnichannel Inventory tenant the request is being made against.
    
      
    Minimum length: 1. Maximum length: 36. Example: `2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52`.
    
    _Example_
    
    ```
    2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `InventoryAvailabilityRequestBody`.

_Example: GetATSAllLocations_

```
{
  "sku": "sku123",
  "group": "Canada"
}
```

_Example: GetATSAllUnassignedLocations_

```
{
  "sku": "sku123"
}
```

_Example: GetATSLocationsAndGroups_

```
{
  "skus": [
    "sku123"
  ],
  "locations": [
    "warehouse5"
  ],
  "groups": [
    "UnitedStates"
  ],
  "expand": [
    "adjustmentDetails"
  ]
}
```

#### Responses

*   **200** Availability information successfully returned.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `Response200`.
    
    _Example: GetAllLocationsAndGroupsResponse_
    
    ```
    {
      "locations": [
        {
          "id": "warehouse5",
          "records": [
            {
              "sku": "sku123",
              "atf": 1137.65,
              "ato": 1147.9,
              "onHand": 0,
              "reserved": 12.5,
              "safetyStockCount": 0,
              "adjustments": 35,
              "inTransit": 25,
              "adjustmentDetails": {
                "NOT_FOR_SALE": 15,
                "RETURNED_ITEMS": 10,
                "FLOOR_DEMO": 10
              },
              "effectiveDate": "2019-07-24T21:13:00Z",
              "futures": [
                {
                  "expectedDate": "2019-08-24T21:13:00Z",
                  "quantity": 10.25
                }
              ],
              "attributeSet": {
                "groupEligibilityExclusion": [
                  "arizona",
                  "utah"
                ]
              },
              "exists": true
            }
          ]
        }
      ],
      "groups": [
        {
          "id": "UnitedStates",
          "records": [
            {
              "sku": "sku123",
              "atf": 1137.65,
              "ato": 1147.9,
              "onHand": 0,
              "reserved": 12.5,
              "safetyStockCount": 0,
              "adjustments": 35,
              "inTransit": 25,
              "adjustmentDetails": {
                "NOT_FOR_SALE": 15,
                "RETURNED_ITEMS": 10,
                "FLOOR_DEMO": 10
              },
              "effectiveDate": "2019-07-24T21:13:00Z",
              "groupReserved": 10,
              "sharedGroupReserved": 2.5,
              "futures": [
                {
                  "expectedDate": "2019-08-24T21:13:00Z",
                  "quantity": 10.25
                }
              ],
              "exists": true
            }
          ]
        }
      ]
    }
    ```
    
    _Example: GetAllLocationsResponse_
    
    ```
    {
      "locations": [
        {
          "id": "surprise",
          "records": [
            {
              "sku": "sku123",
              "atf": 17,
              "ato": 27.25,
              "reserved": 0,
              "safetyStockCount": 10,
              "adjustments": 5,
              "inTransit": 10,
              "effectiveDate": "2020-04-08T14:05:22.790896-07:00",
              "futures": [
                {
                  "quantity": 10.25,
                  "expectedDate": "2019-08-24T21:13:00Z"
                }
              ],
              "attributeSet": {
                "groupEligibilityExclusion": [
                  "arizona",
                  "utah"
                ]
              },
              "onHand": 27,
              "exists": true
            }
          ]
        },
        {
          "id": "wickenburg",
          "records": [
            {
              "sku": "sku123",
              "atf": 30,
              "ato": 40.25,
              "reserved": 0,
              "safetyStockCount": 20,
              "adjustments": 0,
              "inTransit": 0,
              "effectiveDate": "2020-04-08T14:05:22.790896-07:00",
              "futures": [
                {
                  "quantity": 10.25,
                  "expectedDate": "2019-08-24T21:13:00Z"
                }
              ],
              "attributeSet": {
                "groupEligibilityExclusion": [
                  "arizona",
                  "utah"
                ]
              },
              "onHand": 50,
              "exists": true
            }
          ]
        }
      ],
      "groups": [
        {
          "id": "arizona",
          "records": [
            {
              "sku": "sku123",
              "atf": 47,
              "ato": 67.5,
              "reserved": 0,
              "safetyStockCount": 30,
              "adjustments": 5,
              "inTransit": 10,
              "groupReserved": 0,
              "sharedGroupReserved": 0,
              "effectiveDate": "2020-04-08T14:05:22.790896-07:00",
              "futures": [
                {
                  "quantity": 20.5,
                  "expectedDate": "2019-08-24T21:13:00Z"
                }
              ],
              "onHand": 77,
              "exists": true
            }
          ]
        }
      ]
    }
    ```
    
    _Example: GetAllUnassignedLocationsResponse_
    
    ```
    {
      "locations": [
        {
          "id": "surprise",
          "records": [
            {
              "sku": "sku123",
              "atf": 17,
              "ato": 27.25,
              "reserved": 0,
              "safetyStockCount": 10,
              "adjustments": 5,
              "inTransit": 10,
              "adjustmentDetails": {
                "NOT_FOR_SALE": 5
              },
              "effectiveDate": "2020-04-08T14:05:22.790896-07:00",
              "futures": [
                {
                  "quantity": 10.25,
                  "expectedDate": "2019-08-24T21:13:00Z"
                }
              ],
              "attributeSet": {
                "groupEligibilityExclusion": [
                  "GroupA",
                  "GroupB"
                ]
              },
              "onHand": 27,
              "exists": true
            }
          ]
        },
        {
          "id": "wickenburg",
          "records": [
            {
              "sku": "sku123",
              "atf": 30,
              "ato": 40.25,
              "reserved": 0,
              "safetyStockCount": 20,
              "adjustments": 0,
              "inTransit": 0,
              "effectiveDate": "2020-04-08T14:05:22.790896-07:00",
              "futures": [
                {
                  "quantity": 10.25,
                  "expectedDate": "2019-08-24T21:13:00Z"
                }
              ],
              "attributeSet": {
                "groupEligibilityExclusion": [
                  "arizona",
                  "utah"
                ]
              },
              "onHand": 50,
              "exists": true
            }
          ]
        }
      ]
    }
    ```
    
*   **400** Invalid request.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: skuAvailabilityByLocationAndOrGroup400_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "LocationDoesNotExist",
      "message": "A location provided in the request does not exist."
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: skuAvailabilityByLocationAndOrGroup403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "The client is not correctly configured to access the system."
    }
    ```
    
*   **429** The user has sent too many requests in a given amount of time ("rate limiting")
    
    Headers:
    
    *   `Retry-After` (string)
    
    Media type: `application/problem+json`. Schema: `object`.
    
    *   `title` (_string_) A short, human-readable summary of the problem type. It will not change from occurrence to occurrence of the problem, except for purposes of localization.  
        Example: `You do not have enough credit.`.
    *   `type` (_string_, required) A URI reference \[RFC3986\] that identifies the problem type. This specification encourages that, when dereferenced, it provide human-readable documentation for the problem type (e.g., using HTML \[W3C.REC-html5-20141028\]). When this member is not present, its value is assumed to be "about:blank". It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `https://example.com/probs/out-of-credit`.
    *   `detail` (_string_) A human-readable explanation specific to this occurrence of the problem.  
        Example: `Your current balance is 30, but that costs 50.`.
    *   `instance` (_string_) A URI reference that identifies the specific occurrence of the problem. It may or may not yield further information if dereferenced. It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `/account/12345/msgs/abc`.
    
    _Example_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/too-many-requests",
      "title": "Too Many Requests",
      "detail": "You have performed too many requests in a short period of time."
    }
    ```
    

### POST Submit batches of Product Eligibility Segmentations. The body permits requests to append or delete segmentations. For more information on Product Eligibility, see Product Eligibility Segmentation Import in the OCI Impex API.

`POST /organizations/{organizationId}/product-segmentation/actions/batch-update`

Operation ID: `batchProductSegmentationRequest`. Security: AmOAuth2 (sfcc.inventory.impex-inventory.rw, sfcc\_inventory\_impex\_inventory\_rw).

#### Parameters

*   `organizationId` (path, string, required) An identifier for the organization the request is being made by. For Omnichannel Inventory, this is the Tenant Group ID (a 36-character UUID) that you can retrieve from your Salesforce core org — not the B2C Commerce `f_ecom_...` realm identifier. See [Commerce API Configuration Values](https://developer.salesforce.com/docs/commerce/commerce-api/guide/commerce-api-configuration-values.html).
    
    The Tenant Group ID (UUID) of the Omnichannel Inventory tenant the request is being made against.
    
      
    Minimum length: 1. Maximum length: 36. Example: `2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52`.
    
    _Example_
    
    ```
    2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `ProductSegmentationAppendRequestBody | ProductSegmentationDeleteRequestBody`.

One of: `ProductSegmentationAppendRequestBody`, `ProductSegmentationDeleteRequestBody`.

_Example: ProductSegmentationAppendRequest_

```
{
  "groups": [
    {
      "groupId": "GroupA",
      "mode": "APPEND",
      "skus": [
        "sku123",
        "sku456"
      ]
    }
  ]
}
```

_Example: ProductSegmentationDeleteRequest_

```
{
  "groups": [
    {
      "groupId": "GroupA",
      "mode": "DELETE",
      "skus": [
        "sku123",
        "sku456"
      ]
    }
  ]
}
```

#### Responses

*   **200** Some product segmentations could not be fully processed.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `Errors`.
    
    _Example: DeleteError_
    
    ```
    [
      {
        "error": "Failed to delete product segmentation for group id WarehouseOne and sku DeleteSku1"
      },
      {
        "error": "Failed to delete product segmentation for group id WarehouseOne and sku DeleteSku1"
      }
    ]
    ```
    
    _Example: AppendError_
    
    ```
    [
      {
        "error": "Failed to create product segmentation for group id WarehouseOne and sku AppendNewSku1"
      },
      {
        "error": "to create product segmentation for group id WarehouseOne and sku AppendNewSku2"
      }
    ]
    ```
    
*   **204** Successfully processed all product segmentations.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
*   **400** Invalid request.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: ErrorInvalidRequestParameterMode_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "InvalidRequestParameter",
      "message": "An invalid request parameter was provided",
      "parameterName": "mode"
    }
    ```
    
*   **429** The user has sent too many requests in a given amount of time ("rate limiting")
    
    Headers:
    
    *   `Retry-After` (string)
    
    Media type: `application/problem+json`. Schema: `object`.
    
    *   `title` (_string_) A short, human-readable summary of the problem type. It will not change from occurrence to occurrence of the problem, except for purposes of localization.  
        Example: `You do not have enough credit.`.
    *   `type` (_string_, required) A URI reference \[RFC3986\] that identifies the problem type. This specification encourages that, when dereferenced, it provide human-readable documentation for the problem type (e.g., using HTML \[W3C.REC-html5-20141028\]). When this member is not present, its value is assumed to be "about:blank". It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `https://example.com/probs/out-of-credit`.
    *   `detail` (_string_) A human-readable explanation specific to this occurrence of the problem.  
        Example: `Your current balance is 30, but that costs 50.`.
    *   `instance` (_string_) A URI reference that identifies the specific occurrence of the problem. It may or may not yield further information if dereferenced. It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `/account/12345/msgs/abc`.
    
    _Example_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/too-many-requests",
      "title": "Too Many Requests",
      "detail": "You have performed too many requests in a short period of time."
    }
    ```
    

### PUT Update or create data and quantity information for an item. The PUT call for updating replaces all fields of data. For fields that are not included, the data that currently exists is deleted and everything defaults to 0 (zero).

`PUT /organizations/{organizationId}/locations/{locationId}/availability-records/skus/{sku}/{requestId}`

Operation ID: `replaceSkuLocation`. Security: AmOAuth2 (sfcc.inventory.availability.rw, sfcc\_inventory\_availability\_rw).

#### Parameters

*   `locationId` (path, LocationId, required) The location for the SKU being updated.
*   `sku` (path, SkuId, required) The SKU associated with the inventory record you want to update.
*   `requestId` (path, string, required) The unique request ID associated with the attempt to update an item in inventory.  
    Maximum length: 128. Example: `3678-23456-3456-4567-9999-1232`.
*   `organizationId` (path, string, required) An identifier for the organization the request is being made by. For Omnichannel Inventory, this is the Tenant Group ID (a 36-character UUID) that you can retrieve from your Salesforce core org — not the B2C Commerce `f_ecom_...` realm identifier. See [Commerce API Configuration Values](https://developer.salesforce.com/docs/commerce/commerce-api/guide/commerce-api-configuration-values.html).
    
    The Tenant Group ID (UUID) of the Omnichannel Inventory tenant the request is being made against.
    
      
    Minimum length: 1. Maximum length: 36. Example: `2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52`.
    
    _Example_
    
    ```
    2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `InventoryUpdateRequestBodyPut`.

_Example: InventoryUpdatePutRequest_

```
{
  "externalRefId": "7282822-9823-aaa",
  "onHand": 25,
  "safetyStockCount": 20,
  "inTransit": 5,
  "effectiveDate": "2019-07-24T21:13:00Z",
  "futureStock": [
    {
      "expectedDate": "2019-07-24T21:13:00Z",
      "quantity": 10.25
    }
  ],
  "attributeSet": {
    "groupEligibilityExclusion": [
      "GroupA"
    ]
  }
}
```

#### Responses

*   **204** Data updated successfully.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
*   **400** Invalid request.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: ErrorEntityNotFound_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "EntityNotFound",
      "message": "'EntityId' The provided entity is not found",
      "parameterName": "EntityId"
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: tenantNotProvisioned403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "The client is not correctly configured to access the system."
    }
    ```
    
*   **404** Entity not found.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: EntityNotFound_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "EntityNotFound",
      "message": "An invalid entity was provided."
    }
    ```
    
*   **429** The user has sent too many requests in a given amount of time ("rate limiting")
    
    Headers:
    
    *   `Retry-After` (string)
    
    Media type: `application/problem+json`. Schema: `object`.
    
    *   `title` (_string_) A short, human-readable summary of the problem type. It will not change from occurrence to occurrence of the problem, except for purposes of localization.  
        Example: `You do not have enough credit.`.
    *   `type` (_string_, required) A URI reference \[RFC3986\] that identifies the problem type. This specification encourages that, when dereferenced, it provide human-readable documentation for the problem type (e.g., using HTML \[W3C.REC-html5-20141028\]). When this member is not present, its value is assumed to be "about:blank". It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `https://example.com/probs/out-of-credit`.
    *   `detail` (_string_) A human-readable explanation specific to this occurrence of the problem.  
        Example: `Your current balance is 30, but that costs 50.`.
    *   `instance` (_string_) A URI reference that identifies the specific occurrence of the problem. It may or may not yield further information if dereferenced. It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `/account/12345/msgs/abc`.
    
    _Example_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/too-many-requests",
      "title": "Too Many Requests",
      "detail": "You have performed too many requests in a short period of time."
    }
    ```
    

### DELETE Delete a location SKU. When you call this endpoint, all SKU values are reset and marked for deletion from the system. History is not preservered by this action, and the aggregate for this location SKU is also removed from the group view.

`DELETE /organizations/{organizationId}/locations/{locationId}/availability-records/skus/{sku}/{requestId}`

Operation ID: `deleteLocationSku`. Security: AmOAuth2 (sfcc.inventory.availability.rw, sfcc\_inventory\_availability\_rw).

#### Parameters

*   `locationId` (path, LocationId, required) The location for the SKU being updated.
*   `sku` (path, SkuId, required) The SKU associated with the inventory record you want to update.
*   `requestId` (path, string, required) The unique request ID associated with the attempt to update an item in inventory.  
    Maximum length: 128. Example: `3678-23456-3456-4567-9999-1232`.
*   `organizationId` (path, string, required) An identifier for the organization the request is being made by. For Omnichannel Inventory, this is the Tenant Group ID (a 36-character UUID) that you can retrieve from your Salesforce core org — not the B2C Commerce `f_ecom_...` realm identifier. See [Commerce API Configuration Values](https://developer.salesforce.com/docs/commerce/commerce-api/guide/commerce-api-configuration-values.html).
    
    The Tenant Group ID (UUID) of the Omnichannel Inventory tenant the request is being made against.
    
      
    Minimum length: 1. Maximum length: 36. Example: `2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52`.
    
    _Example_
    
    ```
    2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52
    ```
    

#### Responses

*   **204** Location SKU successfully deleted from the system.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
*   **404** Location SKU not found.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: SKUNotFound_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "EntityNotFound",
      "message": "The Location SKU provided was not found in the system."
    }
    ```
    
*   **409** There is an inventory export in progress, deletion is not allowed.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: ExportInProgress_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "ExportInProcess",
      "message": "Export 1234-3456-45678-1234 is in progress."
    }
    ```
    
*   **429** The user has sent too many requests in a given amount of time ("rate limiting")
    
    Headers:
    
    *   `Retry-After` (string)
    
    Media type: `application/problem+json`. Schema: `object`.
    
    *   `title` (_string_) A short, human-readable summary of the problem type. It will not change from occurrence to occurrence of the problem, except for purposes of localization.  
        Example: `You do not have enough credit.`.
    *   `type` (_string_, required) A URI reference \[RFC3986\] that identifies the problem type. This specification encourages that, when dereferenced, it provide human-readable documentation for the problem type (e.g., using HTML \[W3C.REC-html5-20141028\]). When this member is not present, its value is assumed to be "about:blank". It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `https://example.com/probs/out-of-credit`.
    *   `detail` (_string_) A human-readable explanation specific to this occurrence of the problem.  
        Example: `Your current balance is 30, but that costs 50.`.
    *   `instance` (_string_) A URI reference that identifies the specific occurrence of the problem. It may or may not yield further information if dereferenced. It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `/account/12345/msgs/abc`.
    
    _Example_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/too-many-requests",
      "title": "Too Many Requests",
      "detail": "You have performed too many requests in a short period of time."
    }
    ```
    

### PATCH Update or patch the data or quantity information for an item. On a PATCH call, most fields are optional, and only fields that are included are updated with the provided values.

`PATCH /organizations/{organizationId}/locations/{locationId}/availability-records/skus/{sku}/{requestId}`

Operation ID: `updateSkuLocation`. Security: AmOAuth2 (sfcc.inventory.availability.rw, sfcc\_inventory\_availability\_rw).

#### Parameters

*   `locationId` (path, LocationId, required) The location for the SKU being updated.
*   `sku` (path, SkuId, required) The SKU associated with the inventory record you want to update.
*   `requestId` (path, string, required) The unique request ID associated with the attempt to update an item in inventory.  
    Maximum length: 128. Example: `3678-23456-3456-4567-9999-1232`.
*   `organizationId` (path, string, required) An identifier for the organization the request is being made by. For Omnichannel Inventory, this is the Tenant Group ID (a 36-character UUID) that you can retrieve from your Salesforce core org — not the B2C Commerce `f_ecom_...` realm identifier. See [Commerce API Configuration Values](https://developer.salesforce.com/docs/commerce/commerce-api/guide/commerce-api-configuration-values.html).
    
    The Tenant Group ID (UUID) of the Omnichannel Inventory tenant the request is being made against.
    
      
    Minimum length: 1. Maximum length: 36. Example: `2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52`.
    
    _Example_
    
    ```
    2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `InventoryUpdateRequestBodyPatch`.

_Example: InventoryUpdatePatchRequest_

```
{
  "externalRefId": "7282822-9823-aaa",
  "onHand": 25
}
```

#### Responses

*   **204** Data updated successfully.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
*   **400** Invalid request.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: ErrorEntityNotFound_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "EntityNotFound",
      "message": "'EntityId' The provided entity is not found",
      "parameterName": "EntityId"
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: tenantNotProvisioned403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "The client is not correctly configured to access the system."
    }
    ```
    
*   **404** Entity not found.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: EntityNotFound_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "EntityNotFound",
      "message": "An invalid entity was provided."
    }
    ```
    
*   **429** The user has sent too many requests in a given amount of time ("rate limiting")
    
    Headers:
    
    *   `Retry-After` (string)
    
    Media type: `application/problem+json`. Schema: `object`.
    
    *   `title` (_string_) A short, human-readable summary of the problem type. It will not change from occurrence to occurrence of the problem, except for purposes of localization.  
        Example: `You do not have enough credit.`.
    *   `type` (_string_, required) A URI reference \[RFC3986\] that identifies the problem type. This specification encourages that, when dereferenced, it provide human-readable documentation for the problem type (e.g., using HTML \[W3C.REC-html5-20141028\]). When this member is not present, its value is assumed to be "about:blank". It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `https://example.com/probs/out-of-credit`.
    *   `detail` (_string_) A human-readable explanation specific to this occurrence of the problem.  
        Example: `Your current balance is 30, but that costs 50.`.
    *   `instance` (_string_) A URI reference that identifies the specific occurrence of the problem. It may or may not yield further information if dereferenced. It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `/account/12345/msgs/abc`.
    
    _Example_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/too-many-requests",
      "title": "Too Many Requests",
      "detail": "You have performed too many requests in a short period of time."
    }
    ```
    

### POST Submit a batch of inventory transactions (POS-style increment/decrement) against typed adjustment buckets and on-hand inventory at a single location.

`POST /organizations/{organizationId}/locations/{locationId}/availability-records/actions/transactions`

Operation ID: `submitInventoryTransactions`. Security: AmOAuth2 (sfcc.inventory.availability.rw, sfcc\_inventory\_availability\_rw).

Submit a batch of inventory transactions for a single location. Each record carries one or more typed adjustments (`ON_HAND`, `NOT_FOR_SALE`, `RETURNED_ITEMS`, `FLOOR_DEMO`, `IN_TRANSIT`) applied as additive deltas. Idempotency is per item, keyed by `{transactionId}:{sku}:{type}`.

Returns `204 No Content` when all items are processed successfully. Returns `200 OK` with an `errors` array when one or more items fail (validation, replay-conflict, or downstream error); successful items in the same batch are still applied.

#### Parameters

*   `locationId` (path, LocationId, required) The location for the SKU being updated.
*   `organizationId` (path, string, required) An identifier for the organization the request is being made by. For Omnichannel Inventory, this is the Tenant Group ID (a 36-character UUID) that you can retrieve from your Salesforce core org — not the B2C Commerce `f_ecom_...` realm identifier. See [Commerce API Configuration Values](https://developer.salesforce.com/docs/commerce/commerce-api/guide/commerce-api-configuration-values.html).
    
    The Tenant Group ID (UUID) of the Omnichannel Inventory tenant the request is being made against.
    
      
    Minimum length: 1. Maximum length: 36. Example: `2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52`.
    
    _Example_
    
    ```
    2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `InventoryTransactionsCommand`.

_Example: InventoryTransactionsRequestSale_ POS sale of two SKUs (ON\_HAND decrement)

```
{
  "records": [
    {
      "sku": "SKU001",
      "transactionId": "pos-sale-78901",
      "businessReason": "POS_SALE",
      "adjustments": [
        {
          "type": "ON_HAND",
          "quantity": -1
        }
      ]
    },
    {
      "sku": "SKU002",
      "transactionId": "pos-sale-78901",
      "businessReason": "POS_SALE",
      "adjustments": [
        {
          "type": "ON_HAND",
          "quantity": -2
        }
      ]
    }
  ]
}
```

_Example: InventoryTransactionsRequestReturnToBucket_ Customer return that goes into RETURNED\_ITEMS bucket (on-hand stays decremented from sale; RETURNED\_ITEMS incremented)

```
{
  "records": [
    {
      "sku": "SKU001",
      "transactionId": "pos-return-99012",
      "businessReason": "POS_RETURN_HOLD",
      "adjustments": [
        {
          "type": "ON_HAND",
          "quantity": 1
        },
        {
          "type": "RETURNED_ITEMS",
          "quantity": 1
        }
      ]
    }
  ]
}
```

_Example: InventoryTransactionsRequestAdjustmentDelete_ NOT\_FOR\_SALE bucket increment plus RETURNED\_ITEMS bucket deletion in a single record

```
{
  "records": [
    {
      "sku": "SKU001",
      "transactionId": "pos-adjustment-55001",
      "businessReason": "POS_CORRECTION",
      "adjustments": [
        {
          "type": "NOT_FOR_SALE",
          "quantity": 5
        },
        {
          "type": "RETURNED_ITEMS",
          "op": "DELETE"
        }
      ]
    }
  ]
}
```

#### Responses

*   **200** Batch processed with one or more per-item failures returned in the `errors` array. Items not listed succeeded.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `InventoryTransactionsErrors`.
    
    _Example: InventoryTransactionsResponse200_ Partial-failure response (replay payload mismatch on one item)
    
    ```
    {
      "errors": [
        {
          "details": {
            "transactionId": "pos-sale-78901",
            "sku": "SKU001",
            "type": "NOT_FOR_SALE",
            "quantity": 3,
            "id": "pos-sale-78901:SKU001:NOT_FOR_SALE"
          },
          "errorCode": "EntityAlreadyExists",
          "message": "Request replay payload mismatch"
        }
      ]
    }
    ```
    
*   **204** All transaction items in the batch were processed successfully.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
*   **400** Invalid request (validation error on body, duplicate batch key, or invalid adjustment type).
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: InventoryTransactions400_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "InvalidRequestParameter",
      "message": "'records[0].adjustments[0].quantity' must be non-zero for UPSERT operations",
      "parameterName": "records[0].adjustments[0].quantity"
    }
    ```
    
    _Example: InventoryTransactionsInvalidType_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "InvalidRequestParameter",
      "message": "'records[0].adjustments[0].type' must be one of [ON_HAND, NOT_FOR_SALE, RETURNED_ITEMS, FLOOR_DEMO, IN_TRANSIT]",
      "parameterName": "records[0].adjustments[0].type"
    }
    ```
    
    _Example: InventoryTransactionsDuplicateKey_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "InvalidRequestParameter",
      "message": "Duplicate adjustment key '(transactionId=pos-sale-78901, sku=SKU001, type=NOT_FOR_SALE)' detected within batch",
      "parameterName": "records"
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: tenantNotProvisioned403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "The client is not correctly configured to access the system."
    }
    ```
    
*   **429** The user has sent too many requests in a given amount of time ("rate limiting")
    
    Headers:
    
    *   `Retry-After` (string)
    
    Media type: `application/problem+json`. Schema: `object`.
    
    *   `title` (_string_) A short, human-readable summary of the problem type. It will not change from occurrence to occurrence of the problem, except for purposes of localization.  
        Example: `You do not have enough credit.`.
    *   `type` (_string_, required) A URI reference \[RFC3986\] that identifies the problem type. This specification encourages that, when dereferenced, it provide human-readable documentation for the problem type (e.g., using HTML \[W3C.REC-html5-20141028\]). When this member is not present, its value is assumed to be "about:blank". It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `https://example.com/probs/out-of-credit`.
    *   `detail` (_string_) A human-readable explanation specific to this occurrence of the problem.  
        Example: `Your current balance is 30, but that costs 50.`.
    *   `instance` (_string_) A URI reference that identifies the specific occurrence of the problem. It may or may not yield further information if dereferenced. It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `/account/12345/msgs/abc`.
    
    _Example_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/too-many-requests",
      "title": "Too Many Requests",
      "detail": "You have performed too many requests in a short period of time."
    }
    ```
    

### GET Retrieve the current location graph.

`GET /organizations/{organizationId}/location-graph`

Operation ID: `getLocationGraph`. Security: AmOAuth2 (sfcc.inventory.availability.rw, sfcc\_inventory\_availability\_rw).

Retrieves a lightweight projection of the tenant's current location graph from a single graph snapshot. The response contains all external location and group identifiers and an opaque, monotonically increasing version. Response collections are ordered ascending by external identifier so an unchanged graph produces a stable payload.

By default, groups contain only their name. Set expand to true to include each nonempty group's member location identifiers.

#### Parameters

*   `organizationId` (path, string, required) An identifier for the organization the request is being made by. For Omnichannel Inventory, this is the Tenant Group ID (a 36-character UUID) that you can retrieve from your Salesforce core org — not the B2C Commerce `f_ecom_...` realm identifier. See [Commerce API Configuration Values](https://developer.salesforce.com/docs/commerce/commerce-api/guide/commerce-api-configuration-values.html).
    
    The Tenant Group ID (UUID) of the Omnichannel Inventory tenant the request is being made against.
    
      
    Minimum length: 1. Maximum length: 36. Example: `2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52`.
    
    _Example_
    
    ```
    2f8b5c3a-1a4d-4e2b-9f77-3c1a9d8e4b52
    ```
    
*   `expand` (query, boolean) When true, each group with members includes its location identifiers in a locations array. When false or omitted, group membership is not returned.  
    Default: `false`. Example: `true`.

#### Responses

*   **200** The current location graph was retrieved successfully.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `LocationGraphResponse`.
    
    _Example: namesOnly_ Current location and group identifiers without group membership.
    
    ```
    {
      "version": 42,
      "locations": [
        "location-a",
        "location-b"
      ],
      "groups": [
        {
          "name": "group-a"
        }
      ]
    }
    ```
    
    _Example: withGroupLocations_ Current location and group identifiers with group membership included.
    
    ```
    {
      "version": 42,
      "locations": [
        "location-a",
        "location-b"
      ],
      "groups": [
        {
          "name": "group-a",
          "locations": [
            "location-a",
            "location-b"
          ]
        }
      ]
    }
    ```
    
    _Example: emptyGraph_ An empty location graph at its current version.
    
    ```
    {
      "version": 42,
      "locations": [],
      "groups": []
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: getLocationGraph403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "The client is not correctly configured to access the system."
    }
    ```
    
*   **429** The user has sent too many requests in a given amount of time ("rate limiting")
    
    Headers:
    
    *   `Retry-After` (string)
    
    Media type: `application/problem+json`. Schema: `object`.
    
    *   `title` (_string_) A short, human-readable summary of the problem type. It will not change from occurrence to occurrence of the problem, except for purposes of localization.  
        Example: `You do not have enough credit.`.
    *   `type` (_string_, required) A URI reference \[RFC3986\] that identifies the problem type. This specification encourages that, when dereferenced, it provide human-readable documentation for the problem type (e.g., using HTML \[W3C.REC-html5-20141028\]). When this member is not present, its value is assumed to be "about:blank". It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `https://example.com/probs/out-of-credit`.
    *   `detail` (_string_) A human-readable explanation specific to this occurrence of the problem.  
        Example: `Your current balance is 30, but that costs 50.`.
    *   `instance` (_string_) A URI reference that identifies the specific occurrence of the problem. It may or may not yield further information if dereferenced. It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
        Example: `/account/12345/msgs/abc`.
    
    _Example_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/too-many-requests",
      "title": "Too Many Requests",
      "detail": "You have performed too many requests in a short period of time."
    }
    ```
    

## Schemas

### CreateNewDeltaTokenBody

Whether this is a location or a group

*   `placeType` (_PlaceType_, required)
*   `places` (_Places_, required)

### CreateNewDeltaTokenResponse

The new Delta Token

*   `deltaToken` (_DeltaToken_, required)

### InventoryResponseErrorSchema

*   `errorCode` (_string_, required)  
    Maximum length: 256. Example: `InvalidRequestParameter`.
*   `message` (_string_, required)  
    Maximum length: 256. Example: `An invalid request parameter was provided.`.
*   `type` (_string_, required)  
    Maximum length: 256. Example: `about:blank`.
*   `parameterName` (_string_) When invalid json is passed to the service, this field will indicate which piece of the supplied json was invalid.  
    Maximum length: 256. Example: `location`.
*   `entity` (_string_) When the error refers to a specific resource that was not found, this field carries the entity-type label (for example "BatchDeletion" or "Result file for BatchDeletion"). Present on EntityNotFound responses; absent otherwise.  
    Maximum length: 256. Example: `BatchDeletion`.
*   `entityId` (_string_) When the error refers to a specific resource that was not found, this field carries the identifier the customer supplied for that resource. Present on EntityNotFound responses; absent otherwise.  
    Maximum length: 256. Example: `d88e54c5-23ed-4e33-a6a9-c31dc810662b`.

### UpdateDeltaTokenBody

*   `deltaToken` (_DeltaToken_, required)
*   `places` (_Places_, required)

### UpdateDeltaTokenResponse

The updated Delta Token

*   `deltaToken` (_DeltaToken_, required)
*   `places` (_Places_)

### BatchInventoryUpdateRequest

*   `records` (_array of BatchInventoryUpdateRequestRecord_, required) List of records to process in a batch update. The maximum number of entries in the array is 100.  
    Maximum items: 100.

### BatchInventoryUpdateErrors

Errors produced during a batch inventory update

*   `errors` (_array of BatchInventoryUpdateSingleError_, required)

### BatchDeletionInitiateRequest

Body of the request to initiate a batch-deletion job. Mirrors the inventory-import initiate body field-for-field so customers integrated with imports can submit a batch-deletion with the same payload shape modulo the verb name.

*   `fileName` (_string_, required) Customer-supplied name of the file the customer intends to upload. Used for diagnostic and result-summary purposes only; the service does not interpret this field.  
    Maximum length: 250. Example: `inventory-batch-deletion.csv`.
*   `fileFormat` (_object_) Format of the file the customer will upload. JSON means newline-delimited JSON (NDJSON), one object per line. If omitted, JSON is assumed.
    
    Includes all fields of `BatchDeletionFileFormat`.
    
*   `fileEncoding` (_string_) Encoding of the uploaded file. Specify GZIP if the file is gzip-compressed. Applies independently of fileFormat — both CSV and NDJSON uploads may be gzipped. The gateway has a 100 MB upload-size limit, enforced on the wire bytes; for larger row counts, gzip the file (typical compression is 10–15× for CSV and 15–20× for NDJSON, accommodating roughly 10 million rows in a single batch). The customer should rely on this field; the legacy gzipped boolean below is preserved for backward compatibility and slated for removal under the Story 6 work item set.  
    Allowed values: `GZIP`. Example: `GZIP`.
*   `gzipped` (_boolean_, deprecated) Optional flag indicating the upload bytes are gzip-compressed. Deprecated — set fileEncoding=GZIP instead. When both fields are supplied, an explicit gzipped value wins, otherwise fileEncoding=GZIP implies gzipped=true. The service does not currently reject inconsistent submissions; this is being tightened under the Story 6 work item set, after which gzipped will be removed from the contract entirely.  
    Example: `true`.
*   `fileHash` (_string_) Hex-encoded digest of the upload bytes (matching fileHashType). Optional — when supplied, the batch job verifies the upload after it lands on the server. A mismatch fails the batch asynchronously with the diagnostic surfaced via the status endpoint. If omitted, integrity verification is skipped (matches inventory-import behavior).  
    Maximum length: 128. Example: `15fba5d9facf494749b9cfabdc2c8fe1c73d974b9579bc67ab293e607f3c92bb`.
*   `fileHashType` (_string_) Algorithm used to compute fileHash. Required only when fileHash is supplied; SHA-256 is assumed when fileHash is supplied without fileHashType.  
    Allowed values: `SHA-256`, `SHA-512`. Example: `SHA-256`.
*   `linkDuration` (_integer_, required) Time-to-live, in minutes, for the returned uploadLink. Must be between 1 and 60 inclusive.  
    Minimum: 1. Maximum: 60. Example: `60`.

### BatchDeletionInitiateResponse

Response returned from a successful batch-deletion initiate request. The customer follows up by POSTing file bytes to uploadLink.

*   `batchId` (_string_, required) Unique identifier for the batch-deletion job. The customer uses this to poll status, download results, and cancel.  
    Maximum length: 128. Example: `d88e54c5-23ed-4e33-a6a9-c31dc810662b`.
*   `uploadLinkId` (_string_, required) Identifier for the upload link, embedded in uploadLink. Single-use.  
    Maximum length: 128. Example: `7e11e6fa-2a4a-4a8b-99f3-2f6e6e4e5a51`.
*   `statusLink` (_string_, required) Absolute path the customer can call to poll for batch status.  
    Maximum length: 1024. Example: `/inventory/availability/v1/organizations/1def0875-f84b-4e19-ac8f-fb8419484299/availability-records/actions/batch-deletions/d88e54c5-23ed-4e33-a6a9-c31dc810662b/status`.
*   `uploadLink` (_string_, required) Absolute path to which the customer must POST the upload bytes within linkDuration minutes.  
    Maximum length: 1024. Example: `/inventory/availability/v1/organizations/1def0875-f84b-4e19-ac8f-fb8419484299/availability-records/actions/batch-deletions/upload/7e11e6fa-2a4a-4a8b-99f3-2f6e6e4e5a51`.
*   `uploadMethod` (_string_, required) HTTP method to use against uploadLink.  
    Allowed values: `POST`. Example: `POST`.
*   `uploadLinkExpirationUTC` (_string (date-time)_, required) ISO-8601 timestamp at which the upload link stops accepting bytes. Computed as initiate-time plus linkDuration minutes.  
    Maximum length: 64. Example: `2026-06-08T15:10:04.357Z`.

### BatchDeletionStatusResponse

Status snapshot for a batch-deletion job. While the job is running, the read and processed counts reflect the latest committed progress and may lag the wall-clock state by a chunk; once the batch reaches a terminal state, the counts are authoritative. The per-outcome breakdown (successful / rejected / failed) is available only by downloading the result file.

*   `batchId` (_string_, required) Identifier of the batch-deletion job being reported on.  
    Maximum length: 128. Example: `d88e54c5-23ed-4e33-a6a9-c31dc810662b`.
*   `status` (_BatchDeletionStatus_, required)
*   `batchDeletion` (_object_) Job execution detail. Populated once the job has begun running; absent prior to launch.
    *   `startTimeUTC` (_string (date-time)_) ISO-8601 time at which the batch began processing rows.  
        Maximum length: 64. Example: `2026-06-08T15:11:00.000Z`.
    *   `endTimeUTC` (_string (date-time)_) ISO-8601 time at which the batch reached a terminal state. Absent while running.  
        Maximum length: 64. Example: `2026-06-08T15:14:23.421Z`.
    *   `recordsReadCount` (_integer (int64)_) Number of rows the reader has parsed from the input file.  
        Minimum: 0. Example: `1000000`.
    *   `recordsProcessedCount` (_integer (int64)_) Number of rows the processor has produced an outcome for. May lag recordsReadCount during execution.  
        Minimum: 0. Example: `999987`.
    *   `fullResults` (_object_) Pointer to the downloadable result file. Present only when status is terminal (COMPLETED, FAILED, STOPPED, or EXPIRED).
        *   `href` (_string_, required) Absolute path the customer can GET to download the result file (gzip-compressed NDJSON).  
            Maximum length: 1024. Example: `/inventory/availability/v1/organizations/1def0875-f84b-4e19-ac8f-fb8419484299/availability-records/actions/batch-deletions/d88e54c5-23ed-4e33-a6a9-c31dc810662b/result`.
        *   `exportResultExpirationUTC` (_string (date-time)_, required) ISO-8601 time at which the result file becomes unavailable. Result files are retained for 24 hours after the batch reaches a terminal state.  
            Maximum length: 64. Example: `2026-06-09T15:14:23.421Z`.

### BinaryFile

Opaque file content as raw bytes. The wire encoding is octet-stream; clients should treat the body as binary and not attempt JSON parsing. The maximum content length is enforced by the gateway (currently 100 MB) and may be further constrained per endpoint.

Type: `string (binary)`.

Example: `<opaque binary file content>`.

### GetAvailabilityDeltasPostBody

*   `deltaToken` (_DeltaToken_, required)

### GetAvailabilityDeltasResponse200

*   `nextDeltaToken` (_DeltaToken_, required)
*   `shouldQueryAgain` (_ShouldQueryAgain_, required)
*   `records` (_array of DeltaRecordType_, required)

### InventoryAvailabilityRequestBody

The body that is sent requesting the item availability by location and/or group

*   `sku` (_object_) Used for retrieving the data for a single item for all locations that have not been assigned to any specific group(s). If a group Id is specified in the request, then the locations to be returned will be the ones assigned to the specified group.
    
    Includes all fields of `SkuId`.
    
*   `group` (_object_) The group ID that should be used in conjunction with the single sku provided in the request. This will retrieve the information for all locations in this group.
    
    Includes all fields of `GroupId`.
    
*   `skus` (_array of SkuId_) It specifies the skus for which the availability requires to be checked. The array of SKUs is limited by the total combinations of SKU per location plus SKU per group to check, the total cannot be more than 100.
*   `locations` (_array of LocationId_) Query the system for availability at this location. This field does not union with the groups field. The array of locations is limited by the total combinations of SKU per location plus SKU per group to check, the total cannot be more than 100.
*   `groups` (_array of GroupId_) Query the system for availability for this group. This field does not union with the locations field. Array is limited to 0-100 items. This field does not union with the groups field. The array of groups is limited by the total combinations of SKU per location plus SKU per group to check, the total cannot be more than 100.
*   `expand` (_array of string_)
    
    Optional list of expansion keys requesting additional fields on each response record. Values must be unique.
    
    *   `adjustmentDetails`: include the per-type `adjustmentDetails` map on each record (typed adjustment bucket breakdown).
    *   `attributeSet.groupEligibilityExclusion`: include the `attributeSet.groupEligibilityExclusion` field on each record.
    
      
    Items: Allowed values: `adjustmentDetails`, `attributeSet.groupEligibilityExclusion`. Example: `adjustmentDetails`. Unique items.
    
    _Example_
    
    ```
    [
      "adjustmentDetails"
    ]
    ```
    

### Response200

Successful request for item information

*   `locations` (_array of ItemLocationInfo_, required)
*   `groups` (_array of ItemGroupInfo_)

### ProductSegmentationAppendRequestBody

*   `groups` (_array of object_, required)
    *   `groupId` (_GroupId_, required)
    *   `mode` (_string_, required)  
        Allowed values: `APPEND`. Example: `APPEND`.
    *   `skus` (_array of SkuId_, required)
        
        _Example_
        
        ```
        [
          "AppendNewSku1",
          "AppendNewSku2"
        ]
        ```
        

### ProductSegmentationDeleteRequestBody

*   `groups` (_array of object_, required)
    *   `groupId` (_GroupId_, required)
    *   `mode` (_string_, required)  
        Allowed values: `DELETE`. Example: `DELETE`.
    *   `skus` (_array of SkuId_, required)
        
        _Example_
        
        ```
        [
          "DeleteSku1",
          "DeleteSku2"
        ]
        ```
        

### Errors

Array of `object`.

*   `error` (_string_, required)  
    Maximum length: 256. Example: `Failed to delete product segmentation for group id WarehouseOne and sku 13`.

### LocationId

The id of the location of the inventory.

Type: `string`.

Minimum length: 2. Maximum length: 128. Pattern: ^\[a-zA-Z0-9-\_\]\*$. Example: `warehouse5`.

### SkuId

The inventory identifier

Type: `string`.

Minimum length: 2. Maximum length: 250. Pattern: ^\[^\\\\<>;%/\\s\]\*$. Example: `sku123`.

### InventoryUpdateRequestBodyPut

The body of the put request for updating sku/location inventory. `inTransit` is optional; all other fields are required.

*   `externalRefId` (_ExternalRefId_)
*   `onHand` (_QOH_)
*   `safetyStockCount` (_SafetyStock_)
*   `inTransit` (_InTransit_)
*   `effectiveDate` (_Date_)
*   `futureStock` (_array of Future_)
*   `attributeSet` (_AttributeSet_)

### InventoryUpdateRequestBodyPatch

The body of the patch request for updating sku/location inventory. All fields are OPTIONAL. If a field is missing or contains a null value then the system doesn't update that field when patching.

*   `externalRefId` (_ExternalRefId_)
*   `onHand` (_QOH_)
*   `safetyStockCount` (_SafetyStock_)
*   `inTransit` (_InTransit_)
*   `effectiveDate` (_Date_)
*   `futureStock` (_array of Future_)
*   `attributeSet` (_AttributeSet_)

### InventoryTransactionsCommand

Batch of inventory transactions for a single location (the location is scoped via the URL path).

Across the request, `(transactionId, sku, type)` must be unique. The batch is applied per generated adjustment item; partial failures are possible and are returned in the `errors` array of a 200 response.

*   `records` (_array of InventoryTransactionRecord_, required)  
    Minimum items: 1. Maximum items: 100.

### InventoryTransactionsErrors

Result body returned with HTTP 200 when one or more individual adjustment items in the batch failed (validation, replay-conflict, or downstream error). Successful batches return 204 No Content with no body.

*   `errors` (_array of InventoryTransactionError_, required)

### LocationGraphResponse

A lightweight projection of the current location graph containing only its version and external location and group identifiers.

*   `version` (_integer (int32)_, required) An opaque, monotonically increasing indicator of location graph state. A newer graph has a greater value than an older graph, but values are not guaranteed to increase by one and the difference between values does not represent a number of changes.  
    Minimum: 0. Example: `42`.
*   `locations` (_array of LocationId_, required) All current external location identifiers, ordered ascending by identifier using lexicographic UTF-8 code-point order.  
    Maximum items: 10000. Unique items.
*   `groups` (_array of LocationGraphGroup_, required) All current groups, ordered ascending by external group identifier using lexicographic UTF-8 code-point order.  
    Unique items.

### PlaceType

The type of place associated to the id

Type: `string`.

Maximum length: 256. Example: `{type: location | group}`.

### Places

The list of places

Array of `object`.

Maximum items: 100.

Includes all fields of `GroupId`, `LocationId`.

_Example_

```
{
  "places": [
    "warehouseOne",
    "warehouseTwo"
  ]
}
```

### DeltaToken

The delta token obtained from a full export or a previous request to this API

Type: `string`.

Maximum length: 256. Example: `e3NoYXJkSWQtMDAwMDAwMDE1NzczOTkxNTc2MDItYmE5MGYxNGE6MDAwMDAwMDAwMDAwMDAwMDAwNDQ0fQ==`.

### BatchInventoryUpdateRequestRecord

Record definition used in a batch inventory update request

*   `externalRefId` (_ExternalRefId_)
*   `futureStock` (_array of Future_)
*   `attributeSet` (_AttributeSet_)
*   `location` (_LocationId_, required)
*   `onHand` (_QOH_)
*   `safetyStockCount` (_SafetyStock_)
*   `inTransit` (_InTransit_)
*   `sku` (_SkuId_, required)
*   `id` (_IdempotenceId_, required)
*   `effectiveDate` (_Date_)

### BatchInventoryUpdateSingleError

Error record information generated during a batch inventory update.

*   `details` (_BatchInventoryUpdateErrorDetail_, required)
*   `message` (_string_, required)  
    Maximum length: 255. Example: `Inventory record update failed`.
*   `errorCode` (_string_, required)  
    Maximum length: 255. Example: `InventoryReset`.

### BatchDeletionFileFormat

File format of the upload. JSON denotes newline-delimited JSON (NDJSON), one object per line. CSV denotes a header row followed by data rows; the header must contain exactly the columns locationId, sku, and requestId in any order, case-insensitively.

Type: `string`.

Allowed values: `JSON`, `CSV`. Example: `CSV`.

### BatchDeletionStatus

Lifecycle state of the batch-deletion job.

Non-terminal values:

*   STAGING : transient state immediately after initiate accepted the request and persisted the job-request record, but before the upload link was issued. Customers normally observe STAGING only briefly (typically sub-second); a request that lingers here past the system's staging timeout (~30s) indicates a transient failure during link issuance and will recover into WAITING (or fail) without customer action.
*   WAITING : the upload link has been issued and the customer can POST file bytes. The request stays in WAITING until either bytes are received (transitions to SUBMITTED) or the upload link's linkDuration window elapses (transitions to EXPIRED).
*   SUBMITTED : file received; the batch-job launcher has not yet picked it up.
*   PENDING : launcher has acknowledged the batch; the underlying step has not yet reported execution status.
*   RUNNING : the deletion job is actively processing rows.

Terminal values:

*   COMPLETED : the job ran to completion. Per-row outcomes (some of which may be REJECTED or FAILED) live in the result file.
*   FAILED : the job aborted before completion (e.g., infrastructure failure or hash-mismatch on validation).
*   STOPPED : the job was halted by infrastructure (e.g., an operator-initiated Spring Batch stop). Customers do not initiate this transition.
*   EXPIRED : the upload link expired before a file was received.

Type: `string`.

Allowed values: `STAGING`, `WAITING`, `SUBMITTED`, `PENDING`, `RUNNING`, `COMPLETED`, `FAILED`, `STOPPED`, `EXPIRED`. Example: `RUNNING`.

### ShouldQueryAgain

Indicates to the consumer if they should immediately call again to retrieve deltas that are potentially waiting in the stream.

Type: `boolean`.

Example: `true`.

### DeltaRecordType

An availability delta record that is returned from the availability delta calls. All fields that are Required will be reported, however if there is not a value for any particular field, it will be 0, empty or null.

*   `sku` (_SkuId_, required)
*   `deltaType` (_string_, required)  
    Allowed values: `Change`, `Delete`. Example: `Change`.
*   `id` (_PlaceId_, required)
*   `effectiveDate` (_object_) The effective date for the info is provided, but the field is NOT required. The date represents when the onHand value was accurate at the location.
    
    Includes all fields of `Date`.
    
*   `sequenceNumber` (_number_, required) A sequence number to allow the caller to determine if records have been returned out of order.  
    Example: `123`.
*   `onHand` (_QOH_, required)
*   `atf` (_ATF_, required)
*   `ato` (_ATO_, required)
*   `reserved` (_QuantityReserved_, required)
*   `safetyStockCount` (_SafetyStock_, required)
*   `futures` (_array of Future_, required)
*   `adjustments` (_Adjustments_)
*   `inTransit` (_InTransit_)

### GroupId

An identifier for a collection of locations.

Type: `string`.

Minimum length: 1. Maximum length: 128. Pattern: ^\[a-zA-Z0-9-\_\]\*$. Example: `UnitedStates`.

### ItemLocationInfo

Location information used for availability by location responses

*   `id` (_LocationId_, required)
*   `records` (_array of object_, required) Records returned for the sku/location combination
    
    Each item: A record contained within the lookup results containing details about the item. Those details include the sku, available to fulfill amount, available to order amount, quantity on hand amount, and the safety stock count value.
    
    *   `sku` (_SkuId_, required)
    *   `atf` (_ATF_, required)
    *   `ato` (_ATO_, required)
    *   `onHand` (_QOH_, required)
    *   `reserved` (_Reserved_, required)
    *   `safetyStockCount` (_SafetyStock_, required)
    *   `effectiveDate` (_Date_)
    *   `futures` (_array of Future_)
    *   `attributeSet` (_AttributeSet_)
    *   `adjustments` (_Adjustments_)
    *   `inTransit` (_InTransit_)
    *   `adjustmentDetails` (_AdjustmentDetails_)
    *   `exists` (_Exists_)

### ItemGroupInfo

The group info, associated with an item and used in the availability responses.

*   `id` (_GroupId_, required)
*   `records` (_array of object_, required) Records returned for a sku/group combination
    
    Each item: A record contained within the lookup results containing details about the item. Those details include the sku, available to fulfill amount, available to order amount, quantity on hand amount, and the safety stock count value.
    
    *   `sku` (_SkuId_, required)
    *   `atf` (_object_, required) The amount available to fulfill at for the group
        
        Includes all fields of `ATF`.
        
    *   `ato` (_object_, required) The amount available to order at within the group
        
        Includes all fields of `ATO`.
        
    *   `onHand` (_object_, required) Quantity on hand within the group.
        
        Includes all fields of `QOH`.
        
    *   `reserved` (_object_, required) The amount reserved within the group
        
        Includes all fields of `Reserved`.
        
    *   `safetyStockCount` (_SafetyStock_, required)
    *   `groupReserved` (_object_) The total group reservations for the group NOT including shared
        
        Includes all fields of `Reserved`.
        
    *   `sharedGroupReserved` (_object_) The amount of the soft\_reserved count that comes from other groups
        
        Includes all fields of `Reserved`.
        
    *   `effectiveDate` (_Date_)
    *   `futures` (_array of FutureGroup_)
    *   `adjustments` (_Adjustments_)
    *   `inTransit` (_InTransit_)
    *   `adjustmentDetails` (_AdjustmentDetails_)
    *   `exists` (_Exists_)

### ExternalRefId

A convenience identifier for the consumer, used for auditing events. This field is NOT used by the service itself, but is intended for the consumer to be able to identify records submitted from their systems that are external to OCI.

Type: `string`.

Maximum length: 250. Example: `7282822-9823-aaa`.

### QOH

Quantity on hand.

Type: `number (double)`.

Minimum: 0. Multiple of: 0.001. Example: `1200.35`.

### SafetyStock

Inventory quantity that a merchant wants to intentionally hold back from availability counts. Precision of the safety stock is four decimal places: 0.001.

Type: `number (double)`.

Minimum: 0. Example: `12.45`.

### InTransit

Quantity in transit to this location. Informational only; does not contribute to ATF/ATO.

Type: `number (double)`.

Minimum: 0. Multiple of: 0.001. Example: `25`.

### Date

The date the future quantity is expected to arrive at the location.

Type: `string (date-time)`.

Example: `2019-07-24T21:13:00Z`.

### Future

The 'future' object contains data that tells us what is expected to arrive for this item in the future, as well as when those amounts of inventory should arrive.

*   `expectedDate` (_Date_, required)
*   `quantity` (_Quantity_, required)

### AttributeSet

A set of attributes that can be applied as attributes in a request.

*   `groupEligibilityExclusion` (_array of GroupEligibilityExclusion_, required)

### InventoryTransactionRecord

A single inventory transaction record. Each record is scoped to one SKU at the URL-scoped location and carries one or more typed adjustments.

*   `sku` (_SkuId_, required)
*   `transactionId` (_TransactionId_, required)
*   `businessReason` (_BusinessReason_)
*   `adjustments` (_array of InventoryAdjustmentDelta_, required) Typed adjustments to apply for this `(transactionId, sku)`. Within a single record, `type` must be unique.  
    Minimum items: 1. Maximum items: 20.

### InventoryTransactionError

A single per-item error generated while processing a transactions batch.

*   `details` (_InventoryTransactionErrorDetails_, required)
*   `errorCode` (_string_, required) Machine-readable error code (e.g., EntityAlreadyExists for replay payload mismatch, InvalidRequestParameter for validation errors).  
    Maximum length: 255. Example: `EntityAlreadyExists`.
*   `message` (_string_, required)  
    Maximum length: 255. Example: `Request replay payload mismatch`.

### LocationGraphGroup

A location group in the current graph. Group membership is included only when explicitly requested and the group has members.

*   `name` (_object_, required) The external identifier of the location group.
    
    Includes all fields of `GroupId`.
    
*   `locations` (_array of LocationId_) External identifiers of locations in this group, ordered ascending by identifier using lexicographic UTF-8 code-point order. Omitted unless group locations were requested and the group has at least one member.  
    Maximum items: 10000. Unique items.

### IdempotenceId

A unique identifier, used in combination with the SKU, so that future requests with the same combination have the same result.

Type: `string`.

Maximum length: 250. Example: `82251928-8863-488e-840b-2aebd10b57ba`.

### BatchInventoryUpdateErrorDetail

Detail information for errors generated during a batch inventory update.

*   `externalRefId` (_ExternalRefId_)
*   `locationId` (_LocationId_, required)
*   `sku` (_SkuId_, required)
*   `id` (_IdempotenceId_, required)

### PlaceId

The id of a group or location where inventory is located.

Type: `string`.

Maximum length: 128.

_Example_

```
{
  "location": "warehouse5",
  "group": "UnitedStates"
}
```

### ATF

The amount available to fulfill at the location

Type: `number (double)`.

Minimum: 0. Multiple of: 0.001. Example: `1137.65`.

### ATO

The amount available to order at the location

Type: `number (double)`.

Minimum: 0. Multiple of: 0.001. Example: `1147.9`.

### QuantityReserved

Actual quantity reserved. This value can be less than the quantity requested.

Type: `number (double)`.

Minimum: 0. Multiple of: 0.001. Example: `50.25`.

### Adjustments

Total adjustment quantity at the location-SKU. Sum of all typed adjustment buckets (NOT\_FOR\_SALE + RETURNED\_ITEMS + FLOOR\_DEMO + ...). Subtracted from availability formulas (ATF/ATO). Excludes IN\_TRANSIT, which is informational and tracked separately in inTransit.

Type: `number (double)`.

Multiple of: 0.001. Example: `35`.

### Reserved

The amount reserved at the location

Type: `number (double)`.

Minimum: 0. Multiple of: 0.001. Example: `12.5`.

### AdjustmentDetails

Per-type breakdown of adjustment bucket quantities for a `(location, sku)`. Keys are the canonical InventoryDeltaType enum values (`NOT_FOR_SALE`, `RETURNED_ITEMS`, `FLOOR_DEMO`, ...). Returned only when the request includes `expand=adjustmentDetails`. Excludes IN\_TRANSIT, which is informational and tracked separately in inTransit.

Additional properties: `number (double)`.

Multiple of: 0.001. Example: `15`.

_Example_

```
{
  "NOT_FOR_SALE": 15,
  "RETURNED_ITEMS": 10,
  "FLOOR_DEMO": 10
}
```

### Exists

Indicates whether a record exists for a SKU. This could be helpful since, the Get Availability API returns records with all zero values when the sku does not exist.

Type: `boolean`.

Example: `true`.

### FutureGroup

The 'future' object contains data that tells us what is expected to arrive for this item in the future, as well as when those amounts of inventory should arrive.

*   `expectedDate` (_DateGroup_, required)
*   `quantity` (_Quantity_, required)

### Quantity

The amount that is expected to arrive at a future date

Type: `number`.

Minimum: 0.001. Multiple of: 0.001. Example: `10.25`.

### GroupEligibilityExclusion

The group eligibility exclusion that can be applied in an Attribute Set as part of an item update.

Type: `string`.

Minimum length: 2. Maximum length: 128.

### TransactionId

Client-supplied transaction identifier. Combined with `sku` and adjustment `type`, this forms the deterministic, order-independent idempotency key `{transactionId}:{sku}:{type}`. Must be unique per business transaction.

Type: `string`.

Minimum length: 1. Maximum length: 250. Example: `pos-sale-78901`.

### BusinessReason

Optional free-form business reason metadata stored on the resulting event for audit/reporting (e.g., POS\_SALE, POS\_RETURN, POS\_DAMAGE).

Type: `string`.

Maximum length: 128. Example: `POS_SALE`.

### InventoryAdjustmentDelta

A single typed adjustment applied to an inventory bucket for the record's `sku` at the URL-scoped `locationId`.

The shape depends on `op`:

*   `UPSERT` (default): `quantity` is required and must be non-zero.
*   `DELETE`: `quantity` must be omitted.

One of: `object`, `object`.

*   _object_
    
    UpsertAdjustment
    
    Apply `quantity` as an additive delta to the adjustment bucket. `op` defaults to `UPSERT` when omitted.
    
    *   `type` (_InventoryDeltaType_, required)
    *   `op` (_string_)  
        Allowed values: `UPSERT`. Default: `UPSERT`. Example: `UPSERT`.
    *   `quantity` (_AdjustmentQuantity_, required)
*   _object_
    
    DeleteAdjustment
    
    Remove the adjustment bucket entirely. `quantity` must be omitted.
    
    *   `type` (_InventoryDeltaType_, required)
    *   `op` (_string_, required)  
        Allowed values: `DELETE`. Example: `DELETE`.

### InventoryTransactionErrorDetails

Identifying information for a failed transaction adjustment item. Echoes back the input fields plus the generated idempotency `id`.

*   `transactionId` (_TransactionId_)
*   `sku` (_SkuId_)
*   `type` (_InventoryDeltaType_)
*   `quantity` (_AdjustmentQuantity_)
*   `id` (_string_) The generated idempotency key for this adjustment item, of the form `{transactionId}:{sku}:{type}`.  
    Maximum length: 750. Example: `pos-sale-78901:SKU001:NOT_FOR_SALE`.

### DateGroup

The date the future quantity is expected to arrive within the group

Includes all fields of `Date`.

Example: `2019-07-24T21:13:00Z`.

### InventoryDeltaType

Target of an inventory delta. Closed enum. `ON_HAND` routes to the on-hand inventory path; all other values map to typed adjustment buckets.

*   `ON_HAND`: additive delta to on-hand inventory (negative=sale, positive=return).
*   `NOT_FOR_SALE`: damaged items, items held for adjustment.
*   `RETURNED_ITEMS`: returned items pending processing.
*   `FLOOR_DEMO`: items set aside for in-store demonstration.
*   `IN_TRANSIT`: items in transit to this location.

Type: `string`.

Allowed values: `ON_HAND`, `NOT_FOR_SALE`, `RETURNED_ITEMS`, `FLOOR_DEMO`, `IN_TRANSIT`. Example: `NOT_FOR_SALE`.

### AdjustmentQuantity

Signed delta applied to the adjustment bucket. Required for `UPSERT`, omitted for `DELETE`.

Sign convention is negative for sale/decrement, positive for return/increment. Must be non-zero. Must not be present when `op` is `DELETE`.

Type: `number (double)`.

Multiple of: 0.001. Example: `-1`.