---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c66346f2025fd88bce53f2e9edc20ec7c4c58e036821c4be0786bee74524005d
title: Inventory Segmentation (OCI)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/commerce-api/references/generated-api-specs/inventory-segmentation.md
canonical_url: https://developer.salesforce.com/docs/commerce/commerce-api/references/inventory-segmentation
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11729e7997a6af8335aeae0174c9695c587bc7aee29711b4708e608a439b4a17
products:
  - B2C Commerce
---
Inventory Segmentation (OCI)

# Inventory Segmentation (OCI)

[Download API specification](https://developer.salesforce.com/static/commercecloud/commerce-api/inventory-segmentation/segmentation-oas-v1-public.yaml)

## API Overview

Dynamic Inventory Segmentation enables merchants to define criteria-driven inventory quotas that allocate a SKU's Available-to-Order across selling channels. By creating segment criteria scoped to `(SKU, location, group)` combinations, merchants can reserve capacity for specific groups, ensuring balanced allocation and preventing any single channel from exhausting shared inventory.

### Key Capabilities

*   **Segment Criteria Management** — Create, retrieve, update, delete, activate, and deactivate quota criteria. Criteria define percentage-based or quantity-max allocations with configurable priority.
*   **Batch Operations** — Submit up to 100 criteria in a single transaction with all-or-nothing atomicity.
*   **Validation** — Dry-run criteria against the segmentation engine to catch conflicts before committing.
*   **Audit Visibility** — Inspect how quotas were allocated for a given SKU across locations and groups, including the criteria that sourced each segment.
*   **Epoch Advancement** — Trigger mint-and-rebalance operations to recalculate quotas based on updated criteria.

### Authentication and Authorization

Inventory Segmentation uses dedicated OAuth2 scopes:

*   Write operations: `sfcc.inventory.segmentation.rw`, `sfcc_inventory_segmentation_rw`
*   Read operations: `sfcc.inventory.segmentation`, `sfcc_inventory_segmentation`

### Response Details

All error responses follow the [RFC 7807](https://datatracker.ietf.org/doc/html/rfc7807) problem detail format. Include a `correlation-id` header in requests to trace errors via the returned `x-correlation-id`.

Inventory Segmentation uses the Tenant Group ID in place of the Organization ID, consistent with other Omnichannel Inventory services. For configuration details, see [Configuration Values](https://developer.salesforce.com/docs/commerce/commerce-api/guide/commerce-api-configuration-values).

**Version:** 1.3.0

## Servers

*   `https://{shortCode}.api.commercecloud.salesforce.com/inventory/segmentation/v1`
    *   `shortCode (default shortCode) An eight-character string assigned to a realm for routing purposes. See [Base URL and Request Formation.](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html)`

## Security

*   `AmOAuth2` (oauth2) AccountManager OAuth 2.0 bearer token Authentication.
    *   OAuth flow clientCredentials (tokenUrl: https://account.demandware.com/dwsso/oauth2/access\_token)
    *   Scope sfcc.inventory.segmentation.rw: Inventory Segmentation scope
    *   Scope sfcc\_inventory\_segmentation\_rw: Inventory Segmentation scope
    *   Scope sfcc.inventory.segmentation: Inventory Segmentation scope READONLY
    *   Scope sfcc\_inventory\_segmentation: Inventory Segmentation scope READONLY

## Operations

### GET List segment criteria with optional filters and pagination.

`GET /organizations/{organizationId}/criteria`

Operation ID: `listSegmentCriteria`. Security: AmOAuth2 (sfcc.inventory.segmentation, sfcc\_inventory\_segmentation, sfcc.inventory.segmentation.rw, sfcc\_inventory\_segmentation\_rw).

Return the segment criteria matching the supplied filters.

#### Parameters

*   `organizationId` (path, string, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by.  
    Minimum length: 1. Maximum length: 36. Example: `7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B`.
    
    _Example_
    
    ```
    7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B
    ```
    
*   `locationId` (query, LocationId) Filter criteria by source location identifier.
*   `groupId` (query, GroupId) Filter criteria by target group identifier.
*   `sku` (query, SkuId) Filter criteria by SKU identifier.
*   `tag` (query, Tag) Filter criteria by tag.
*   `activeOnly` (query, boolean) When true, return only active criteria; when false, return both active and inactive criteria.  
    Default: `false`. Example: `false`.

#### Responses

*   **200** Segment criteria list retrieved successfully.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `SegmentCriteriaListResponse`.
    
    _Example: ListSegmentCriteriaSuccess200_
    
    ```
    {
      "criteria": [
        {
          "segmentCriteriaId": "9f3c0a01-2b4e-4f8d-a1c3-5e6f7a8b9c0d",
          "targetGroupId": "online-store",
          "sourceLocationId": "warehouse5",
          "sku": "sku-abc-123",
          "criteriaType": "percentage",
          "criteriaValue": "0.25",
          "priority": 10,
          "active": true,
          "createdTime": "2026-07-01T16:00:00Z",
          "lastUpdatedTime": "2026-07-01T16:00:00Z"
        },
        {
          "segmentCriteriaId": "2a3b4c5d-6e7f-8a9b-0c1d-2e3f4a5b6c7d",
          "targetGroupId": "retail-store",
          "sku": "sku-xyz-789",
          "criteriaType": "quantity_max",
          "criteriaValue": "200",
          "priority": 15,
          "active": true,
          "createdTime": "2026-07-01T16:01:40Z",
          "lastUpdatedTime": "2026-07-01T16:01:40Z"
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
    
    _Example: InvalidRequestParameter400_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "InvalidRequestParameter",
      "parameterName": "criteriaValue",
      "message": "Percentage must be between 0.0 and 1.0 (inclusive)"
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TenantNotProvisioned403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "Tenant has not been provisioned."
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
    

### POST Create a new segment criteria.

`POST /organizations/{organizationId}/criteria`

Operation ID: `createSegmentCriteria`. Security: AmOAuth2 (sfcc.inventory.segmentation.rw, sfcc\_inventory\_segmentation\_rw).

Persist a segment criteria and return the stored result. The criteria participates in quota allocation once it is active.

#### Parameters

*   `organizationId` (path, string, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by.  
    Minimum length: 1. Maximum length: 36. Example: `7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B`.
    
    _Example_
    
    ```
    7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `SegmentCriteriaCommand`.

_Example: CreateSegmentCriteriaRequest_ Create a percentage-based criteria allocating 25% of a SKU at a location to a target group.

```
{
  "targetGroupId": "online-store",
  "sourceLocationId": "warehouse5",
  "sku": "sku-abc-123",
  "criteriaType": "percentage",
  "criteriaValue": "0.25",
  "priority": 10,
  "active": true
}
```

_Example: CreateSegmentCriteriaEpochWindowRequest_ Create an epoch\_window\_minutes criteria with numeric-string criteriaValue.

```
{
  "criteriaType": "epoch_window_minutes",
  "criteriaValue": "120",
  "priority": 0,
  "active": true
}
```

#### Responses

*   **200** Segment criteria created successfully.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `SegmentCriteriaResponse`.
    
    _Example: CreateSegmentCriteriaSuccess200_
    
    ```
    {
      "segmentCriteriaId": "9f3c0a01-2b4e-4f8d-a1c3-5e6f7a8b9c0d",
      "targetGroupId": "online-store",
      "sourceLocationId": "warehouse5",
      "sku": "sku-abc-123",
      "criteriaType": "percentage",
      "criteriaValue": "0.25",
      "priority": 10,
      "active": true,
      "createdTime": "2026-07-01T16:00:00Z",
      "lastUpdatedTime": "2026-07-01T16:00:00Z"
    }
    ```
    
*   **400** Invalid request.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema | SegmentCriteriaValidationError`.
    
    One of: `InventoryResponseErrorSchema`, `SegmentCriteriaValidationError`.
    
    _Example: CriteriaValidationError400_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "InvalidRequestParameter",
      "message": "Segment criteria validation failed",
      "validationErrors": [
        "criteriaType is required",
        "Percentage must be between 0.0 and 1.0 (inclusive)"
      ]
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TenantNotProvisioned403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "Tenant has not been provisioned."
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
    

### POST Create multiple segment criteria in a single all-or-nothing transaction.

`POST /organizations/{organizationId}/criteria/batch`

Operation ID: `batchCreateSegmentCriteria`. Security: AmOAuth2 (sfcc.inventory.segmentation.rw, sfcc\_inventory\_segmentation\_rw).

Persist up to 100 segment criteria in one transaction, with the server assigning an identifier to each. If any criterion is invalid the whole batch is rejected and nothing is created.

#### Parameters

*   `organizationId` (path, string, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by.  
    Minimum length: 1. Maximum length: 36. Example: `7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B`.
    
    _Example_
    
    ```
    7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `SegmentCriteriaBatchCommand`.

_Example: CreateSegmentCriteriaBatchRequest_ Batch create three criteria in a single transaction.

```
{
  "criteria": [
    {
      "targetGroupId": "online-store",
      "sourceLocationId": "warehouse5",
      "sku": "sku-abc-123",
      "criteriaType": "percentage",
      "criteriaValue": "0.25",
      "priority": 10
    },
    {
      "targetGroupId": "retail-store",
      "sourceLocationId": "warehouse5",
      "sku": "sku-abc-123",
      "criteriaType": "quantity_max",
      "criteriaValue": "100",
      "priority": 20
    },
    {
      "targetGroupId": "wholesale",
      "sku": "sku-xyz-789",
      "criteriaType": "percentage",
      "criteriaValue": "0.5",
      "priority": 5
    }
  ]
}
```

#### Responses

*   **200** Segment criteria batch created successfully.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `SegmentCriteriaListResponse`.
    
    _Example: CreateSegmentCriteriaBatchSuccess200_
    
    ```
    {
      "criteria": [
        {
          "segmentCriteriaId": "9f3c0a01-2b4e-4f8d-a1c3-5e6f7a8b9c0d",
          "targetGroupId": "online-store",
          "sourceLocationId": "warehouse5",
          "sku": "sku-abc-123",
          "criteriaType": "percentage",
          "criteriaValue": "0.25",
          "priority": 10,
          "active": true,
          "createdTime": "2026-07-01T16:00:00Z",
          "lastUpdatedTime": "2026-07-01T16:00:00Z"
        },
        {
          "segmentCriteriaId": "2a3b4c5d-6e7f-8a9b-0c1d-2e3f4a5b6c7d",
          "targetGroupId": "retail-store",
          "sourceLocationId": "warehouse5",
          "sku": "sku-abc-123",
          "criteriaType": "quantity_max",
          "criteriaValue": "100",
          "priority": 20,
          "active": true,
          "createdTime": "2026-07-01T16:00:00Z",
          "lastUpdatedTime": "2026-07-01T16:00:00Z"
        },
        {
          "segmentCriteriaId": "3b4c5d6e-7f8a-9b0c-1d2e-3f4a5b6c7d8e",
          "targetGroupId": "wholesale",
          "sku": "sku-xyz-789",
          "criteriaType": "percentage",
          "criteriaValue": "0.5",
          "priority": 5,
          "active": true,
          "createdTime": "2026-07-01T16:00:00Z",
          "lastUpdatedTime": "2026-07-01T16:00:00Z"
        }
      ]
    }
    ```
    
*   **400** Invalid request.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema | SegmentCriteriaValidationError`.
    
    One of: `InventoryResponseErrorSchema`, `SegmentCriteriaValidationError`.
    
    _Example CriteriaValidationError400: same as POST /organizations/{organizationId}/criteria 400 response._
    
    _Example: CriteriaBatchSizeExceeded400_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "InvalidRequestParameter",
      "message": "Batch size exceeds the maximum of 100 criteria.",
      "parameterName": "criteria"
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TenantNotProvisioned403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "Tenant has not been provisioned."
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
    

### GET Get a specific segment criteria by ID.

`GET /organizations/{organizationId}/criteria/{segmentCriteriaId}`

Operation ID: `getSegmentCriteria`. Security: AmOAuth2 (sfcc.inventory.segmentation, sfcc\_inventory\_segmentation, sfcc.inventory.segmentation.rw, sfcc\_inventory\_segmentation\_rw).

Return a single segment criteria by its identifier, or 404 when no criteria with that identifier exists.

#### Parameters

*   `organizationId` (path, string, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by.  
    Minimum length: 1. Maximum length: 36. Example: `7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B`.
    
    _Example_
    
    ```
    7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B
    ```
    
*   `segmentCriteriaId` (path, SegmentCriteriaId, required) The unique identifier for a segment criteria.

#### Responses

*   **200** Segment criteria retrieved successfully.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `SegmentCriteriaResponse`.
    
    _Example GetSegmentCriteriaSuccess200: same as POST /organizations/{organizationId}/criteria 200 response._
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TenantNotProvisioned403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "Tenant has not been provisioned."
    }
    ```
    
*   **404** Segment criteria not found.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: SegmentCriteriaNotFound404_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "EntityNotFound",
      "entity": "SegmentCriteria",
      "entityId": "9f3c0a01-2b4e-4f8d-a1c3-5e6f7a8b9c0d",
      "message": "SegmentCriteria with id '9f3c0a01-2b4e-4f8d-a1c3-5e6f7a8b9c0d' does not exist"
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
    

### PUT Update an existing segment criteria.

`PUT /organizations/{organizationId}/criteria/{segmentCriteriaId}`

Operation ID: `updateSegmentCriteria`. Security: AmOAuth2 (sfcc.inventory.segmentation.rw, sfcc\_inventory\_segmentation\_rw).

Replace an existing segment criteria with the supplied values. The criteria must already exist; this operation never creates one and returns 404 for an unknown identifier.

#### Parameters

*   `organizationId` (path, string, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by.  
    Minimum length: 1. Maximum length: 36. Example: `7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B`.
    
    _Example_
    
    ```
    7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B
    ```
    
*   `segmentCriteriaId` (path, SegmentCriteriaId, required) The unique identifier for a segment criteria.

#### Request body (required)

Media type: `application/json`. Schema: `SegmentCriteriaCommand`.

_Example: CreateSegmentCriteriaRequest_ Create a percentage-based criteria allocating 25% of a SKU at a location to a target group.

```
{
  "targetGroupId": "online-store",
  "sourceLocationId": "warehouse5",
  "sku": "sku-abc-123",
  "criteriaType": "percentage",
  "criteriaValue": "0.25",
  "priority": 10,
  "active": true
}
```

#### Responses

*   **200** Segment criteria updated successfully.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `SegmentCriteriaResponse`.
    
    _Example: UpdateSegmentCriteriaSuccess200_
    
    ```
    {
      "segmentCriteriaId": "9f3c0a01-2b4e-4f8d-a1c3-5e6f7a8b9c0d",
      "targetGroupId": "online-store",
      "sourceLocationId": "warehouse5",
      "sku": "sku-abc-123",
      "criteriaType": "percentage",
      "criteriaValue": "0.30",
      "priority": 5,
      "active": true,
      "createdTime": "2026-07-01T16:00:00Z",
      "lastUpdatedTime": "2026-07-01T16:10:00Z"
    }
    ```
    
*   **400** Invalid request.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema | SegmentCriteriaValidationError`.
    
    One of: `InventoryResponseErrorSchema`, `SegmentCriteriaValidationError`.
    
    _Example CriteriaValidationError400: same as POST /organizations/{organizationId}/criteria 400 response._
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TenantNotProvisioned403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "Tenant has not been provisioned."
    }
    ```
    
*   **404** Segment criteria not found.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example SegmentCriteriaNotFound404: same as GET /organizations/{organizationId}/criteria/{segmentCriteriaId} 404 response._
    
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
    

### DELETE Delete a segment criteria.

`DELETE /organizations/{organizationId}/criteria/{segmentCriteriaId}`

Operation ID: `deleteSegmentCriteria`. Security: AmOAuth2 (sfcc.inventory.segmentation.rw, sfcc\_inventory\_segmentation\_rw).

Delete a segment criteria. Deletion is asynchronous: the criteria is hidden immediately (a subsequent GET /criteria/{segmentCriteriaId} returns 404), then the segments it sourced are removed and the affected quotas re-minted from the remaining criteria. The 200 response returns a segmentCriteriaDeletionId and a statusLink; poll the statusLink to track progress to completion.

#### Parameters

*   `organizationId` (path, string, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by.  
    Minimum length: 1. Maximum length: 36. Example: `7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B`.
    
    _Example_
    
    ```
    7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B
    ```
    
*   `segmentCriteriaId` (path, SegmentCriteriaId, required) The unique identifier for a segment criteria.

#### Responses

*   **200** Deletion accepted. The criteria is hidden immediately; poll the statusLink to track progress to completion.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `SegmentCriteriaDeletionResponse`.
    
    _Example: DeleteSegmentCriteriaSuccess200_
    
    ```
    {
      "segmentCriteriaDeletionId": "4c8b1d2e-3f5a-6b7c-8d9e-0a1b2c3d4e5f",
      "statusLink": "/inventory/segmentation/v1/organizations/7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B/criteria/4c8b1d2e-3f5a-6b7c-8d9e-0a1b2c3d4e5f/status"
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TenantNotProvisioned403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "Tenant has not been provisioned."
    }
    ```
    
*   **404** Segment criteria not found.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example SegmentCriteriaNotFound404: same as GET /organizations/{organizationId}/criteria/{segmentCriteriaId} 404 response._
    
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
    

### GET Get the status of a segment criteria deletion.

`GET /organizations/{organizationId}/criteria/{segmentCriteriaDeletionId}/status`

Operation ID: `getSegmentCriteriaDeletionStatus`. Security: AmOAuth2 (sfcc.inventory.segmentation, sfcc\_inventory\_segmentation, sfcc.inventory.segmentation.rw, sfcc\_inventory\_segmentation\_rw).

Poll the progress of the asynchronous deletion started by DELETE /criteria/{segmentCriteriaId}, using the segmentCriteriaDeletionId returned by that call. A deletion that has been accepted but not yet started returns 200 with zero-valued counters.

#### Parameters

*   `organizationId` (path, string, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by.  
    Minimum length: 1. Maximum length: 36. Example: `7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B`.
    
    _Example_
    
    ```
    7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B
    ```
    
*   `segmentCriteriaDeletionId` (path, SegmentCriteriaDeletionId, required) The unique identifier for a segment criteria deletion, returned by the delete endpoint.

#### Responses

*   **200** The current status of the segment criteria deletion.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `OperationStatusResponse`.
    
    _Example: GetSegmentCriteriaDeletionStatusSuccess200_
    
    ```
    {
      "status": "COMPLETED",
      "startTimeUTC": "2026-07-01T16:00:00Z",
      "endTimeUTC": "2026-07-01T16:00:02Z",
      "recordsReadCount": 42,
      "recordsProcessedCount": 42,
      "recordsSkippedCount": 0,
      "errors": [],
      "warnings": []
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TenantNotProvisioned403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "Tenant has not been provisioned."
    }
    ```
    
*   **404** Segment criteria deletion not found.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: SegmentCriteriaDeletionNotFound404_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "EntityNotFound",
      "entity": "SegmentCriteriaDeletion",
      "entityId": "4c8b1d2e-3f5a-6b7c-8d9e-0a1b2c3d4e5f",
      "message": "Segment criteria deletion with id '4c8b1d2e-3f5a-6b7c-8d9e-0a1b2c3d4e5f' does not exist"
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
    

### POST Activate a segment criteria.

`POST /organizations/{organizationId}/criteria/{segmentCriteriaId}/activate`

Operation ID: `activateSegmentCriteria`. Security: AmOAuth2 (sfcc.inventory.segmentation.rw, sfcc\_inventory\_segmentation\_rw).

Mark a segment criteria active so that it participates in quota allocation. The activation is validated against the other active criteria in the same scope and is rejected with a 400 if it would conflict — for example, if it would push the total percentage allocation for that scope above 100%.

#### Parameters

*   `organizationId` (path, string, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by.  
    Minimum length: 1. Maximum length: 36. Example: `7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B`.
    
    _Example_
    
    ```
    7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B
    ```
    
*   `segmentCriteriaId` (path, SegmentCriteriaId, required) The unique identifier for a segment criteria.

#### Responses

*   **200** Segment criteria activated successfully.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `SegmentCriteriaResponse`.
    
    _Example GetSegmentCriteriaSuccess200: same as POST /organizations/{organizationId}/criteria 200 response._
    
*   **400** Invalid request.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: InvalidRequestParameter400_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "InvalidRequestParameter",
      "parameterName": "criteriaValue",
      "message": "Percentage must be between 0.0 and 1.0 (inclusive)"
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TenantNotProvisioned403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "Tenant has not been provisioned."
    }
    ```
    
*   **404** Segment criteria not found.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example SegmentCriteriaNotFound404: same as GET /organizations/{organizationId}/criteria/{segmentCriteriaId} 404 response._
    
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
    

### POST Deactivate a segment criteria.

`POST /organizations/{organizationId}/criteria/{segmentCriteriaId}/deactivate`

Operation ID: `deactivateSegmentCriteria`. Security: AmOAuth2 (sfcc.inventory.segmentation.rw, sfcc\_inventory\_segmentation\_rw).

Mark a segment criteria inactive so that it no longer participates in quota allocation. The criteria is retained and can be reactivated later.

#### Parameters

*   `organizationId` (path, string, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by.  
    Minimum length: 1. Maximum length: 36. Example: `7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B`.
    
    _Example_
    
    ```
    7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B
    ```
    
*   `segmentCriteriaId` (path, SegmentCriteriaId, required) The unique identifier for a segment criteria.

#### Responses

*   **200** Segment criteria deactivated successfully.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `SegmentCriteriaResponse`.
    
    _Example: DeactivateSegmentCriteriaSuccess200_
    
    ```
    {
      "segmentCriteriaId": "9f3c0a01-2b4e-4f8d-a1c3-5e6f7a8b9c0d",
      "targetGroupId": "online-store",
      "sourceLocationId": "warehouse5",
      "sku": "sku-abc-123",
      "criteriaType": "percentage",
      "criteriaValue": "0.25",
      "priority": 10,
      "active": false,
      "createdTime": "2026-07-01T16:00:00Z",
      "lastUpdatedTime": "2026-07-01T16:00:00Z"
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TenantNotProvisioned403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "Tenant has not been provisioned."
    }
    ```
    
*   **404** Segment criteria not found.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example SegmentCriteriaNotFound404: same as GET /organizations/{organizationId}/criteria/{segmentCriteriaId} 404 response._
    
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
    

### GET List all tags in the tag catalog.

`GET /organizations/{organizationId}/tags`

Operation ID: `listTags`. Security: AmOAuth2 (sfcc.inventory.segmentation, sfcc\_inventory\_segmentation, sfcc.inventory.segmentation.rw, sfcc\_inventory\_segmentation\_rw).

Return all tags in the tag catalog, including tags that are not assigned to any SKUs.

#### Parameters

*   `organizationId` (path, string, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by.  
    Minimum length: 1. Maximum length: 36. Example: `7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B`.
    
    _Example_
    
    ```
    7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B
    ```
    

#### Responses

*   **200** Tags retrieved successfully.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `TagListResponse`.
    
    _Example: ListTagsSuccess200_
    
    ```
    {
      "tags": [
        "shirts",
        "summer-collection"
      ]
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TenantNotProvisioned403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "Tenant has not been provisioned."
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
    

### POST Create a tag catalog row.

`POST /organizations/{organizationId}/tags`

Operation ID: `createTag`. Security: AmOAuth2 (sfcc.inventory.segmentation.rw, sfcc\_inventory\_segmentation\_rw).

Create a new `Tag` catalog row. Membership writes (`POST /sku-tags/batch-create`) never mint one implicitly — the tag must be created here first.

#### Parameters

*   `organizationId` (path, string, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by.  
    Minimum length: 1. Maximum length: 36. Example: `7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B`.
    
    _Example_
    
    ```
    7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `CreateTagRequest`.

_Example: CreateTagRequestExample_ Create a new tag catalog row.

```
{
  "tag": "shirts"
}
```

#### Responses

*   **200** Tag created successfully.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `TagResponse`.
    
    _Example: CreateTagSuccess200_
    
    ```
    {
      "tag": "shirts"
    }
    ```
    
*   **400** Invalid request.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TagInvalid400_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "InvalidRequestParameter",
      "parameterName": "tag",
      "message": "Invalid tag: summer sale"
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TenantNotProvisioned403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "Tenant has not been provisioned."
    }
    ```
    
*   **409** A tag with this name already exists.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TagAlreadyExists409_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "EntityAlreadyExists",
      "entity": "Tag",
      "entityId": "shirts",
      "message": "Tag with '{id=shirts}' already exists"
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
    

### GET Get the SKUs carrying a tag.

`GET /organizations/{organizationId}/tags/{tag}`

Operation ID: `getSkusByTag`. Security: AmOAuth2 (sfcc.inventory.segmentation, sfcc\_inventory\_segmentation, sfcc.inventory.segmentation.rw, sfcc\_inventory\_segmentation\_rw).

Return a page of SKUs currently carrying the path-identified tag. `nextLink` is present only when more results exist.

#### Parameters

*   `organizationId` (path, string, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by.  
    Minimum length: 1. Maximum length: 36. Example: `7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B`.
    
    _Example_
    
    ```
    7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B
    ```
    
*   `tag` (path, Tag, required) The tag name to look up, rename, or delete.
*   `nextLink` (query, string) Opaque cursor for pagination. Supplied by the previous response to retrieve the next page of results.  
    Maximum length: 1024. Example: `eyJza2lwdG9rZW4iOiJBQWNESncrU25Wa2VRQUJnczRJIn0=`.

#### Responses

*   **200** SKUs retrieved successfully.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `SkusByTagResponse`.
    
    _Example: GetSkusByTagSuccess200_ The SKUs carrying the requested tag. nextLink is omitted here because this is the last (and only) page of results.
    
    ```
    {
      "skus": [
        "sku-abc-123",
        "sku-xyz-789"
      ]
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TenantNotProvisioned403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "Tenant has not been provisioned."
    }
    ```
    
*   **404** Tag not found.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TagNotFound404_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "EntityNotFound",
      "entity": "Tag",
      "entityId": "shirts",
      "message": "Tag with id 'shirts' does not exist"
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
    

### PUT Rename a tag catalog row.

`PUT /organizations/{organizationId}/tags/{tag}`

Operation ID: `updateTag`. Security: AmOAuth2 (sfcc.inventory.segmentation.rw, sfcc\_inventory\_segmentation\_rw).

Rename the path-identified tag to `newTag`. Existing SKU memberships and segment criteria referencing this tag are unaffected by the rename.

#### Parameters

*   `organizationId` (path, string, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by.  
    Minimum length: 1. Maximum length: 36. Example: `7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B`.
    
    _Example_
    
    ```
    7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B
    ```
    
*   `tag` (path, Tag, required) The tag name to look up, rename, or delete.

#### Request body (required)

Media type: `application/json`. Schema: `UpdateTagRequest`.

_Example: UpdateTagRequestExample_ Rename an existing tag catalog row.

```
{
  "newTag": "shirts-2026"
}
```

#### Responses

*   **200** Tag renamed successfully.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `TagResponse`.
    
    _Example: UpdateTagSuccess200_
    
    ```
    {
      "tag": "shirts-2026"
    }
    ```
    
*   **400** Invalid request.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TagInvalid400_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "InvalidRequestParameter",
      "parameterName": "tag",
      "message": "Invalid tag: summer sale"
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TenantNotProvisioned403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "Tenant has not been provisioned."
    }
    ```
    
*   **404** Tag not found.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TagNotFound404_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "EntityNotFound",
      "entity": "Tag",
      "entityId": "shirts",
      "message": "Tag with id 'shirts' does not exist"
    }
    ```
    
*   **409** A different tag with the requested new name already exists.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TagAlreadyExists409_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "EntityAlreadyExists",
      "entity": "Tag",
      "entityId": "shirts",
      "message": "Tag with '{id=shirts}' already exists"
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
    

### DELETE Delete a tag catalog row.

`DELETE /organizations/{organizationId}/tags/{tag}`

Operation ID: `deleteTag`. Security: AmOAuth2 (sfcc.inventory.segmentation.rw, sfcc\_inventory\_segmentation\_rw).

Delete the path-identified `Tag` catalog row. Does not cascade — the tag must have no remaining SKU memberships and no referencing segment criteria, or the delete is rejected.

#### Parameters

*   `organizationId` (path, string, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by.  
    Minimum length: 1. Maximum length: 36. Example: `7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B`.
    
    _Example_
    
    ```
    7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B
    ```
    
*   `tag` (path, Tag, required) The tag name to look up, rename, or delete.

#### Responses

*   **204** Tag deleted successfully.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TenantNotProvisioned403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "Tenant has not been provisioned."
    }
    ```
    
*   **404** Tag not found.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TagNotFound404_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "EntityNotFound",
      "entity": "Tag",
      "entityId": "shirts",
      "message": "Tag with id 'shirts' does not exist"
    }
    ```
    
*   **409** The tag still has SKU memberships or is still referenced by segment criteria.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TagNotEmpty409_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TagNotEmpty",
      "message": "Tag 'shirts' still has SKU memberships and cannot be deleted."
    }
    ```
    
    _Example: TagReferencedByCriteria409_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TagReferencedByCriteria",
      "message": "Tag 'shirts' is still referenced by segment criteria and cannot be deleted."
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
    

### POST Create SKU-tag associations in bulk.

`POST /organizations/{organizationId}/sku-tags/batch-create`

Operation ID: `batchCreateSkuTags`. Security: AmOAuth2 (sfcc.inventory.segmentation.rw, sfcc\_inventory\_segmentation\_rw).

Associate tags with SKUs in bulk, up to a total of 100 (tag, sku) combinations across all records. On full success, returns 204 No Content. On partial success, returns 200 with an errors array; each entry identifies the failing (sku, tag) pair and the reason. Pairs not listed in errors were processed successfully.

#### Parameters

*   `organizationId` (path, string, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by.  
    Minimum length: 1. Maximum length: 36. Example: `7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B`.
    
    _Example_
    
    ```
    7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `SkuTagBatchRequest`.

_Example: BatchCreateSkuTagsRequest_ Associate tags with SKUs in bulk.

```
{
  "records": [
    {
      "tag": "shirts",
      "skus": [
        "sku-abc-123",
        "sku-xyz-789"
      ]
    },
    {
      "tag": "summer-collection",
      "skus": [
        "sku-abc-123"
      ]
    }
  ]
}
```

#### Responses

*   **200** Partial success. Some associations could not be created; see the errors array.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `SkuTagBatchErrors`.
    
    _Example: SkuTagBatchPartialErrors200_ Partial success — one (sku, tag) pair failed; the rest succeeded.
    
    ```
    {
      "errors": [
        {
          "details": {
            "tag": "shirts",
            "sku": "sku-abc-123"
          },
          "message": "SKU 'sku-abc-123' would exceed the 20-tag limit",
          "errorCode": "MaxTagsPerSkuExceeded"
        }
      ]
    }
    ```
    
*   **204** All SKU-tag associations created successfully.
    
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
    
    _Example: SkuTagBatchSizeExceeded400_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "InvalidRequestParameter",
      "parameterName": "records",
      "message": "The total number of tag-sku combinations exceeds the limit of 100."
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TenantNotProvisioned403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "Tenant has not been provisioned."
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
    

### POST Delete SKU-tag associations in bulk.

`POST /organizations/{organizationId}/sku-tags/batch-delete`

Operation ID: `batchDeleteSkuTags`. Security: AmOAuth2 (sfcc.inventory.segmentation.rw, sfcc\_inventory\_segmentation\_rw).

Disassociate tags from SKUs in bulk, up to a total of 100 (tag, sku) combinations across all records. On full success, returns 204 No Content. On partial success, returns 200 with an errors array; each entry identifies the failing (sku, tag) pair and the reason. Pairs not listed in errors were processed successfully. Idempotent — deleting a non-existent association is a success.

#### Parameters

*   `organizationId` (path, string, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by.  
    Minimum length: 1. Maximum length: 36. Example: `7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B`.
    
    _Example_
    
    ```
    7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `SkuTagBatchRequest`.

_Example BatchDeleteSkuTagsRequest: same as POST /organizations/{organizationId}/sku-tags/batch-create request._ Disassociate tags from SKUs in bulk.

_Example: BatchDeleteSkuTagsRequest_ Disassociate tags from SKUs in bulk.

#### Responses

*   **200** Partial success. Some associations could not be deleted; see the errors array.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `SkuTagBatchErrors`.
    
    _Example SkuTagBatchPartialErrors200: same as POST /organizations/{organizationId}/sku-tags/batch-create 200 response._ Partial success — one (sku, tag) pair failed; the rest succeeded.
    
    _Example: SkuTagBatchPartialErrors200_ Partial success — one (sku, tag) pair failed; the rest succeeded.
    
*   **204** All SKU-tag associations deleted successfully.
    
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
    
    _Example: SkuTagBatchSizeExceeded400_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "InvalidRequestParameter",
      "parameterName": "records",
      "message": "The total number of tag-sku combinations exceeds the limit of 100."
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TenantNotProvisioned403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "Tenant has not been provisioned."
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
    

### POST Initiate an export of all SkuTag associations.

`POST /organizations/{organizationId}/sku-tags/exports`

Operation ID: `initiateSkuTagExport`. Security: AmOAuth2 (sfcc.inventory.segmentation.rw, sfcc\_inventory\_segmentation\_rw).

Initiate an asynchronous export of all SKU-tag associations in the tenant. Returns 200 with an exportId and exportStatusLink to poll for progress. Only one SkuTag export may be in progress per tenant at a time.

#### Parameters

*   `organizationId` (path, string, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by.  
    Minimum length: 1. Maximum length: 36. Example: `7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B`.
    
    _Example_
    
    ```
    7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B
    ```
    

#### Responses

*   **200** SkuTag export initiated successfully.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `InitiateSkuTagExportResponse`.
    
    _Example: InitiateSkuTagExportSuccess200_
    
    ```
    {
      "exportId": "7d2e3f4a-5b6c-7d8e-9f0a-1b2c3d4e5f6a",
      "exportStatusLink": "/inventory/segmentation/v1/organizations/7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B/sku-tags/exports/7d2e3f4a-5b6c-7d8e-9f0a-1b2c3d4e5f6a/status"
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TenantNotProvisioned403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "Tenant has not been provisioned."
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
    

### GET Retrieve the status and result of a SkuTag export operation.

`GET /organizations/{organizationId}/sku-tags/exports/{exportId}/status`

Operation ID: `getSkuTagExportStatus`. Security: AmOAuth2 (sfcc.inventory.segmentation, sfcc\_inventory\_segmentation, sfcc.inventory.segmentation.rw, sfcc\_inventory\_segmentation\_rw).

Retrieve the status and result of a previously initiated SkuTag export operation.

#### Parameters

*   `organizationId` (path, string, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by.  
    Minimum length: 1. Maximum length: 36. Example: `7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B`.
    
    _Example_
    
    ```
    7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B
    ```
    
*   `exportId` (path, string, required) Server-generated identifier for a SkuTag export job.  
    Maximum length: 128. Example: `7d2e3f4a-5b6c-7d8e-9f0a-1b2c3d4e5f6a`.

#### Responses

*   **200** SkuTag export status retrieved successfully.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `SkuTagExportStatusResponse`.
    
    _Example: GetSkuTagExportStatusSuccess200_
    
    ```
    {
      "id": "7d2e3f4a-5b6c-7d8e-9f0a-1b2c3d4e5f6a",
      "status": "COMPLETED",
      "export": {
        "startTimeUTC": "2026-07-01T16:00:00Z",
        "endTimeUTC": "2026-07-01T16:00:05Z",
        "recordsProcessedCount": 3200,
        "recordsExportedCount": 3200
      },
      "download": {
        "downloadLink": "/inventory/segmentation/v1/organizations/7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B/sku-tags/exports/7d2e3f4a-5b6c-7d8e-9f0a-1b2c3d4e5f6a/file-content",
        "downloadLinkExpirationUTC": "2026-07-08T16:00:05Z"
      },
      "validation": {
        "fileHash": "15fba5d9facf494749b9cfabdc2c8fe1c73d974b9579bc67ab293e607f3c92bb",
        "fileHashType": "SHA-256",
        "fileSize": 5231942
      }
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TenantNotProvisioned403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "Tenant has not been provisioned."
    }
    ```
    
*   **404** SkuTag export not found.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: SkuTagExportNotFound404_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "EntityNotFound",
      "entity": "SkuTagExport",
      "entityId": "7d2e3f4a-5b6c-7d8e-9f0a-1b2c3d4e5f6a",
      "message": "SkuTag export with id '7d2e3f4a-5b6c-7d8e-9f0a-1b2c3d4e5f6a' does not exist"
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
    

### GET Download the generated SkuTag export file.

`GET /organizations/{organizationId}/sku-tags/exports/{exportId}/file-content`

Operation ID: `getSkuTagExportFile`. Security: AmOAuth2 (sfcc.inventory.segmentation, sfcc\_inventory\_segmentation, sfcc.inventory.segmentation.rw, sfcc\_inventory\_segmentation\_rw).

Download the generated SkuTag export file. Available once the export status is COMPLETED.

#### Parameters

*   `organizationId` (path, string, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by.  
    Minimum length: 1. Maximum length: 36. Example: `7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B`.
    
    _Example_
    
    ```
    7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B
    ```
    
*   `exportId` (path, string, required) Server-generated identifier for a SkuTag export job.  
    Maximum length: 128. Example: `7d2e3f4a-5b6c-7d8e-9f0a-1b2c3d4e5f6a`.

#### Responses

*   **200** SkuTag export file downloaded successfully.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/octet-stream`. Schema: `string (binary)`.
    
    Type: `string (binary)`.
    
    _Example: DownloadSkuTagExportFile_
    
    ```
    sku,tag
    sku-abc-123,shirts
    sku-xyz-789,summer-collection
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TenantNotProvisioned403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "Tenant has not been provisioned."
    }
    ```
    
*   **404** SkuTag export not found.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example SkuTagExportNotFound404: same as GET /organizations/{organizationId}/sku-tags/exports/{exportId}/status 404 response._
    
*   **409** The SkuTag export has not finished processing yet.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: SkuTagExportStillPending409_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "SkuTagExportInProgress",
      "message": "The SkuTag export has not finished processing yet. Poll the status endpoint to track its progress."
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
    

### DELETE Delete a SkuTag export.

`DELETE /organizations/{organizationId}/sku-tags/exports/{exportId}`

Operation ID: `deleteSkuTagExport`. Security: AmOAuth2 (sfcc.inventory.segmentation.rw, sfcc\_inventory\_segmentation\_rw).

Delete a completed SkuTag export and its generated file.

#### Parameters

*   `organizationId` (path, string, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by.  
    Minimum length: 1. Maximum length: 36. Example: `7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B`.
    
    _Example_
    
    ```
    7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B
    ```
    
*   `exportId` (path, string, required) Server-generated identifier for a SkuTag export job.  
    Maximum length: 128. Example: `7d2e3f4a-5b6c-7d8e-9f0a-1b2c3d4e5f6a`.

#### Responses

*   **204** SkuTag export deleted successfully.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TenantNotProvisioned403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "Tenant has not been provisioned."
    }
    ```
    
*   **404** SkuTag export not found.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example SkuTagExportNotFound404: same as GET /organizations/{organizationId}/sku-tags/exports/{exportId}/status 404 response._
    
*   **409** The SkuTag export has not finished processing yet.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: SkuTagExportStillPending409_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "SkuTagExportInProgress",
      "message": "The SkuTag export has not finished processing yet. Poll the status endpoint to track its progress."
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
    

### POST Retrieve audit information showing how quotas were allocated for a SKU.

`POST /organizations/{organizationId}/segments`

Operation ID: `getSegmentsAudit`. Security: AmOAuth2 (sfcc.inventory.segmentation, sfcc\_inventory\_segmentation, sfcc.inventory.segmentation.rw, sfcc\_inventory\_segmentation\_rw).

Return how a SKU's quota is currently allocated across its target group and source locations, including per-location sync status and aggregate diagnostics.

#### Parameters

*   `organizationId` (path, string, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by.  
    Minimum length: 1. Maximum length: 36. Example: `7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B`.
    
    _Example_
    
    ```
    7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `SegmentAuditRequest`.

_Example: SegmentAuditRequestExample_ Audit request for a SKU in a specific group.

```
{
  "sku": "sku-abc-123",
  "groupId": "online-store"
}
```

#### Responses

*   **200** Segment audit information retrieved successfully.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `SegmentAuditResponse`.
    
    _Example: GetSegmentsAuditSuccess200_
    
    ```
    {
      "groupId": "online-store",
      "sku": "sku-abc-123",
      "group": {
        "onHand": 275,
        "ato": 235,
        "atf": 225,
        "reserved": 40,
        "safetyStockCount": 10,
        "effectiveDate": "2026-06-08T15:10:00Z",
        "exists": true
      },
      "locations": [
        {
          "locationId": "warehouse5",
          "groupId": "online-store",
          "location": {
            "onHand": 500,
            "ato": 475,
            "atf": 470,
            "reserved": 25,
            "safetyStockCount": 5,
            "futureQuantity": 100,
            "targetInventory": 600
          },
          "groupAllocation": {
            "quota": 125
          },
          "segment": {
            "totalQuotaMinted": 125,
            "sourceCriteriaIds": [
              "9f3c0a01-2b4e-4f8d-a1c3-5e6f7a8b9c0d"
            ],
            "contributingTags": [
              "shirts"
            ],
            "allocationEpoch": "2026-07-01T16:00:00Z",
            "createdTime": "2026-07-01T16:00:00Z"
          },
          "quotaSyncStatus": "SEGMENTED"
        },
        {
          "locationId": "warehouse-east",
          "groupId": "online-store",
          "location": {
            "onHand": 300,
            "ato": 285,
            "atf": 280,
            "reserved": 15,
            "safetyStockCount": 5,
            "futureQuantity": 50,
            "targetInventory": 350
          },
          "groupAllocation": {
            "quota": 150
          },
          "quotaSyncStatus": "MISSING_SEGMENT"
        }
      ],
      "diagnostics": {
        "totalEntries": 2,
        "entriesSegmented": 1,
        "entriesUnsegmented": 0,
        "entriesMissingQuota": 0,
        "entriesMissingSegment": 1
      }
    }
    ```
    
*   **400** Invalid request.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: SegmentAuditInvalidRequest400_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "InvalidRequestParameter",
      "message": "At least one of groupId or locationId must be non-null for a meaningful audit.",
      "parameterName": "groupId"
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TenantNotProvisioned403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "Tenant has not been provisioned."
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
    

### POST Trigger an epoch advance operation to recalculate quotas based on updated criteria.

`POST /organizations/{organizationId}/epochs/advance`

Operation ID: `advanceEpoch`. Security: AmOAuth2 (sfcc.inventory.segmentation.rw, sfcc\_inventory\_segmentation\_rw).

Recalculate quotas based on the current active criteria and mint new segments. Returns 200 OK with a statusLink to poll for completion.

#### Parameters

*   `organizationId` (path, string, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by.  
    Minimum length: 1. Maximum length: 36. Example: `7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B`.
    
    _Example_
    
    ```
    7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B
    ```
    

#### Request body

Media type: `application/json`. Schema: `AdvanceEpochRequest`.

_Example: AdvanceEpochRequestTenantWide_ Tenant-wide epoch advance (groupId omitted).

```
{}
```

_Example: AdvanceEpochRequestTargeted_ Targeted epoch advance for a specific group.

```
{
  "groupId": "online-store"
}
```

#### Responses

*   **200** Epoch advance operation accepted. Poll the statusLink to track progress.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `AdvanceEpochResponse`.
    
    _Example: AdvanceEpochSuccess200_
    
    ```
    {
      "epochAdvanceId": "7d2e3f4a-5b6c-7d8e-9f0a-1b2c3d4e5f6a",
      "statusLink": "/inventory/segmentation/v1/organizations/7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B/epochs/advance/7d2e3f4a-5b6c-7d8e-9f0a-1b2c3d4e5f6a/status"
    }
    ```
    
*   **400** Invalid request.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: AdvanceEpochInvalidGroupId400_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "InvalidRequestParameter",
      "parameterName": "groupId",
      "message": "groupId is malformed."
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TenantNotProvisioned403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "Tenant has not been provisioned."
    }
    ```
    
*   **404** Group not found.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: AdvanceEpochGroupNotFound404_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "EntityNotFound",
      "entity": "Group",
      "entityId": "online-store",
      "message": "Group with id 'online-store' does not exist"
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
    

### GET Retrieve the status and result of an epoch advance operation.

`GET /organizations/{organizationId}/epochs/advance/{epochAdvanceId}/status`

Operation ID: `getEpochAdvanceStatus`. Security: AmOAuth2 (sfcc.inventory.segmentation, sfcc\_inventory\_segmentation, sfcc.inventory.segmentation.rw, sfcc\_inventory\_segmentation\_rw).

Retrieve the status and result of a previously triggered epoch advance operation.

#### Parameters

*   `organizationId` (path, string, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by.  
    Minimum length: 1. Maximum length: 36. Example: `7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B`.
    
    _Example_
    
    ```
    7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B
    ```
    
*   `epochAdvanceId` (path, EpochAdvanceId, required) The unique identifier for an epoch advance operation, returned by the advance endpoint.

#### Responses

*   **200** Epoch advance status retrieved successfully.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/json`. Schema: `OperationStatusResponse`.
    
    _Example: GetEpochAdvanceStatusSuccess200_
    
    ```
    {
      "status": "COMPLETED",
      "startTimeUTC": "2026-07-01T16:00:00Z",
      "endTimeUTC": "2026-07-01T16:01:16Z",
      "recordsReadCount": 12500,
      "recordsProcessedCount": 3200,
      "recordsSkippedCount": 40,
      "criteriaProcessed": 150,
      "mintsSkippedDueToConflict": 5,
      "errors": [],
      "warnings": [
        "Quota over-allocation detected for SKU sku-xyz-789 at location warehouse5"
      ]
    }
    ```
    
*   **403** Organization not authorized.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: TenantNotProvisioned403_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "TenantNotProvisioned",
      "message": "Tenant has not been provisioned."
    }
    ```
    
*   **404** Epoch advance operation not found.
    
    Headers:
    
    *   `X-RateLimit-Limit` (string) The maximum number of requests permitted per minute.
    *   `X-RateLimit-Remaining` (string) The number of requests remaining in the current rate limit window.
    *   `X-RateLimit-Reset` (string) The time at which the current rate limit window resets in UTC epoch seconds.
    
    Media type: `application/problem+json`. Schema: `InventoryResponseErrorSchema`.
    
    _Example: EpochAdvanceNotFound404_
    
    ```
    {
      "type": "about:blank",
      "errorCode": "EntityNotFound",
      "entity": "EpochAdvance",
      "entityId": "7d2e3f4a-5b6c-7d8e-9f0a-1b2c3d4e5f6a",
      "message": "Epoch advance operation with id '7d2e3f4a-5b6c-7d8e-9f0a-1b2c3d4e5f6a' does not exist"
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

### LocationId

The location identifier.

Type: `string`.

Minimum length: 2. Maximum length: 128. Pattern: ^\[a-zA-Z0-9-\_\]\*$. Example: `warehouse5`.

### GroupId

An identifier for a collection of locations.

Type: `string`.

Minimum length: 2. Maximum length: 128. Pattern: ^\[a-zA-Z0-9-\_\]\*$. Example: `warehouse-group-west`.

### SkuId

The inventory identifier

Type: `string`.

Minimum length: 2. Maximum length: 250. Pattern: ^\[^\\\\<>;%/\\s\]\*$. Example: `sku-abc-123`.

### Tag

A customer-defined tag label applied to a SKU. Restricted to letters, digits, underscore, and hyphen because the tag name is placed directly in a URL path segment.

Type: `string`.

Minimum length: 1. Maximum length: 100. Pattern: ^\[A-Za-z0-9\_-\]+$. Example: `shirts`.

### SegmentCriteriaListResponse

Paginated list of segment criteria. Returned by GET /criteria and POST /criteria/batch.

*   `criteria` (_array of SegmentCriteriaResponse_, required)

### InventoryResponseErrorSchema

*   `errorCode` (_string_, required)  
    Maximum length: 256. Example: `InvalidRequestParameter`.
*   `message` (_string_, required)  
    Maximum length: 256. Example: `An invalid request parameter was provided.`.
*   `type` (_string_, required)  
    Maximum length: 256. Example: `about:blank`.
*   `parameterName` (_string_) When invalid json is passed to the service, this field will indicate which piece of the supplied json was invalid.  
    Maximum length: 256. Example: `location`.
*   `entity` (_string_) When the error refers to a specific resource that was not found, this field carries the entity-type label (for example "SegmentCriteria" or "EpochAdvance"). Present on EntityNotFound responses; absent otherwise.  
    Maximum length: 256. Example: `SegmentCriteria`.
*   `entityId` (_string_) When the error refers to a specific resource that was not found, this field carries the identifier the customer supplied for that resource. Present on EntityNotFound responses; absent otherwise.  
    Maximum length: 256. Example: `d88e54c5-23ed-4e33-a6a9-c31dc810662b`.

### SegmentCriteriaCommand

Command body for creating, updating, or previewing a segment criteria. At least one of targetGroupId, sourceLocationId, sku, or tag must be non-null — except for criteriaType epoch\_window\_minutes, which permits all of them being null (a single all-wildcards criterion configures a tenant-wide default window). The service enforces this constraint and returns 400 when it is violated. Additionally, sku and tag are mutually exclusive; supplying both returns 400.

*   `targetGroupId` (_object_) The group to which this quota applies. Optional; at least one of targetGroupId, sourceLocationId, sku, or tag must be non-null.
    
    Includes all fields of `GroupId`.
    
*   `sourceLocationId` (_object_) The location from which inventory is sourced. Optional; at least one of targetGroupId, sourceLocationId, sku, or tag must be non-null.
    
    Includes all fields of `LocationId`.
    
*   `sku` (_object_) The SKU identifier. Optional; at least one of targetGroupId, sourceLocationId, sku, or tag must be non-null.
    
    Includes all fields of `SkuId`.
    
*   `tag` (_object_) Optional tag scope for this criteria. sku and tag are mutually exclusive; supplying both returns 400. At least one of targetGroupId, sourceLocationId, sku, or tag must be non-null.
    
    Includes all fields of `Tag`.
    
*   `criteriaType` (_CriteriaType_, required)
*   `criteriaValue` (_CriteriaValue_, required)
*   `priority` (_integer_) Priority for conflict resolution. Lower values have higher priority.  
    Default: `0`. Minimum: 0. Maximum: 1000. Example: `10`.
*   `active` (_boolean_) Whether this criteria is active. Only active criteria participate in quota allocation.  
    Default: `true`. Example: `true`.

### SegmentCriteriaResponse

A segment criteria as returned by the service. Optional fields are omitted from the response when they have no value.

*   `segmentCriteriaId` (_SegmentCriteriaId_, required)
*   `sourceLocationId` (_LocationId_)
*   `targetGroupId` (_GroupId_)
*   `sku` (_SkuId_)
*   `tag` (_Tag_)
*   `criteriaType` (_CriteriaType_, required)
*   `criteriaValue` (_CriteriaValue_, required)
*   `priority` (_integer_, required)  
    Example: `10`.
*   `active` (_boolean_, required)  
    Example: `true`.
*   `createdTime` (_string (date-time)_, required) The ISO 8601 UTC timestamp when this criteria was created.  
    Example: `2026-07-01T16:00:00Z`.
*   `lastUpdatedTime` (_string (date-time)_, required) The ISO 8601 UTC timestamp when this criteria was last updated.  
    Example: `2026-07-01T16:10:00Z`.
*   `lastMintedTime` (_string (date-time)_) The ISO 8601 UTC timestamp when this criteria last minted a quota. Absent if it has never minted one.  
    Example: `2026-07-01T16:00:00Z`.

### SegmentCriteriaValidationError

Error response body for POST /criteria, PUT /criteria/{segmentCriteriaId}, and POST /criteria/batch when the request is malformed (400). Extends the base error response (type, errorCode, message) with a validationErrors array detailing each validation failure.

Includes all fields of `InventoryResponseErrorSchema`.

*   `validationErrors` (_array of string_, required) Per-field validation error messages.  
    Items: Maximum length: 256. Example: `criteriaType is required`.

### SegmentCriteriaBatchCommand

Command to create multiple segment criteria in a single all-or-nothing transaction. Minimum 1, maximum 100 criteria. Server generates IDs for all criteria; segmentCriteriaId must not be supplied in any element.

*   `criteria` (_array of SegmentCriteriaCommand_, required)  
    Minimum items: 1. Maximum items: 100.

### SegmentCriteriaId

Unique identifier for a segment criteria. Server-generated.

Type: `string`.

Maximum length: 128. Example: `9f3c0a01-2b4e-4f8d-a1c3-5e6f7a8b9c0d`.

### SegmentCriteriaDeletionResponse

Response from DELETE /criteria/{segmentCriteriaId} (200 OK). Deletion is asynchronous; this body returns the deletion identifier and a statusLink. Poll statusLink to track progress to completion.

*   `segmentCriteriaDeletionId` (_SegmentCriteriaDeletionId_, required)
*   `statusLink` (_string_, required) Absolute path the customer can call to poll for segment criteria deletion status.  
    Maximum length: 1024. Example: `/inventory/segmentation/v1/organizations/7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B/criteria/4c8b1d2e-3f5a-6b7c-8d9e-0a1b2c3d4e5f/status`.

### SegmentCriteriaDeletionId

Unique identifier for a segment criteria deletion. Server-generated.

Type: `string`.

Maximum length: 128. Example: `4c8b1d2e-3f5a-6b7c-8d9e-0a1b2c3d4e5f`.

### OperationStatusResponse

Status and result details for an asynchronous operation. Returned by the epoch-advance status and segment-criteria-deletion status endpoints. Counter fields are populated as processing progresses; an operation that has been accepted but not yet started returns zero-valued counters rather than an error.

*   `status` (_OperationStatus_, required)
*   `startTimeUTC` (_string (date-time)_) The ISO 8601 UTC timestamp when processing started. Absent until the operation starts.  
    Example: `2026-07-01T16:00:00Z`.
*   `endTimeUTC` (_string (date-time)_) The ISO 8601 UTC timestamp when the operation reached a terminal state. Absent while it is non-terminal.  
    Example: `2026-07-01T16:00:05Z`.
*   `recordsReadCount` (_integer (int64)_) Number of records read (e.g. scopes read).  
    Minimum: 0. Example: `3200`.
*   `recordsProcessedCount` (_integer (int64)_) Number of records processed (e.g. segments actually minted).  
    Minimum: 0. Example: `3200`.
*   `recordsSkippedCount` (_integer (int64)_) Number of records skipped.  
    Minimum: 0. Example: `0`.
*   `criteriaProcessed` (_integer (int64)_) Number of active segment criteria evaluated. Populated for epoch-advance operations; omitted otherwise.  
    Example: `150`.
*   `mintsSkippedDueToConflict` (_integer (int64)_) Number of mint operations skipped. Populated for epoch-advance operations; omitted otherwise.  
    Example: `5`.
*   `segmentsRemoved` (_integer (int64)_) Number of segments removed. Populated for both epoch-advance and segment-criteria-deletion operations.  
    Minimum: 0. Example: `3`.
*   `errors` (_array of string_) Error messages describing why the operation failed. Present only when status is FAILED.  
    Items: Maximum length: 256. Example: `Unable to process group online-store; the operation did not complete.`.
*   `warnings` (_array of string_) Non-blocking warning messages.  
    Items: Maximum length: 256. Example: `Quota over-allocation detected for SKU sku-xyz-789 at location warehouse5`.

### TagListResponse

Response body for GET /tags. All tags in the tag catalog, including tags that are not assigned to any SKUs. Not paginated.

*   `tags` (_array of string_, required)  
    Items: Minimum length: 1. Maximum length: 100. Example: `shirts`.

### CreateTagRequest

Request body for POST /tags.

*   `tag` (_Tag_, required)

### TagResponse

Response body for POST /tags and PUT /tags/{tag}.

*   `tag` (_Tag_, required)

### SkusByTagResponse

Response body for GET /tags/{tag}. The SKUs carrying the requested tag, returned one page at a time. nextLink is present only when more SKUs carry the tag and additional pages remain; it is omitted once the last page is returned.

*   `skus` (_array of SkuId_, required)
*   `nextLink` (_string_) Opaque cursor for the next page of results. Present only when more results remain; omitted on the last page.  
    Maximum length: 1024. Example: `eyJza2lwdG9rZW4iOiJBQWNESncrU25Wa2VRQUJnczRJIn0=`.

### UpdateTagRequest

Request body for PUT /tags/{tag}. Renames the path-identified tag to newTag; existing SKU memberships and segment criteria referencing this tag are unaffected by the rename.

*   `newTag` (_Tag_, required)

### SkuTagBatchRequest

Request body for POST /sku-tags/batch-create and POST /sku-tags/batch-delete. Carries 1 to 100 assignment records, each associating one tag with one or more SKUs. The total number of (tag, sku) combinations across all records must not exceed 100.

*   `records` (_array of SkuTagAssignment_, required)  
    Minimum items: 1. Maximum items: 100.

### SkuTagBatchErrors

Partial-failure body (200) for the batch endpoints. Returned only when some (sku, tag) pairs could not be processed; a fully successful request returns 204 No Content with no body. Each entry identifies the failing pair.

*   `errors` (_array of SkuTagBatchError_, required)

### InitiateSkuTagExportResponse

Response from POST /sku-tags/exports (200 OK).

*   `exportId` (_SkuTagExportId_, required)
*   `exportStatusLink` (_string_, required) Absolute path the customer can call to poll for the export status.  
    Maximum length: 1024. Example: `/inventory/segmentation/v1/organizations/7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B/sku-tags/exports/7d2e3f4a-5b6c-7d8e-9f0a-1b2c3d4e5f6a/status`.

### SkuTagExportStatusResponse

Status and result details for a SkuTag export. Returned by GET /sku-tags/exports/{exportId}/status.

*   `id` (_SkuTagExportId_, required)
*   `status` (_OperationStatus_, required)
*   `export` (_object_) Present once processing has started.
    *   `startTimeUTC` (_string (date-time)_, required) The ISO 8601 UTC timestamp when processing started.  
        Example: `2026-07-01T16:00:00Z`.
    *   `endTimeUTC` (_string (date-time)_) The ISO 8601 UTC timestamp when the export reached a terminal state. Absent while it is non-terminal.  
        Example: `2026-07-01T16:00:05Z`.
    *   `recordsProcessedCount` (_integer (int64)_, required) Number of SKU-tag records processed.  
        Minimum: 0. Example: `3200`.
    *   `recordsExportedCount` (_integer (int64)_, required) Number of SKU-tag records written to the export file.  
        Minimum: 0. Example: `3200`.
*   `download` (_object_) Present once the export file is available for download.
    *   `downloadLink` (_string_, required) Absolute path the customer can call to download the export file.  
        Maximum length: 1024. Example: `/inventory/segmentation/v1/organizations/7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B/sku-tags/exports/7d2e3f4a-5b6c-7d8e-9f0a-1b2c3d4e5f6a/file-content`.
    *   `downloadLinkExpirationUTC` (_string (date-time)_, required) The ISO 8601 UTC timestamp when the download link expires.  
        Example: `2026-07-08T16:00:05Z`.
*   `validation` (_object_) Present once the export file has been generated.
    *   `fileHash` (_string_, required) SHA-256 digest of the export file.  
        Maximum length: 64. Example: `15fba5d9facf494749b9cfabdc2c8fe1c73d974b9579bc67ab293e607f3c92bb`.
    *   `fileHashType` (_string_, required)  
        Allowed values: `SHA-256`. Example: `SHA-256`.
    *   `fileSize` (_integer (int64)_, required) File size in bytes.  
        Minimum: 0. Example: `5231942`.

### SegmentAuditRequest

Request body for the segments audit endpoint. The sku field is required; at least one of groupId or locationId should be supplied for meaningful results (the service enforces this constraint via validation and returns 400 if both are null).

*   `sku` (_SkuId_, required)
*   `groupId` (_object_) Target group identifier. Optional; at least one of groupId or locationId should be non-null.
    
    Includes all fields of `GroupId`.
    
*   `locationId` (_object_) Source location identifier. Optional; at least one of groupId or locationId should be non-null.
    
    Includes all fields of `LocationId`.
    

### SegmentAuditResponse

Audit response showing group-level and per-location segment allocation details for a SKU.

*   `groupId` (_GroupId_)
*   `locationId` (_LocationId_)
*   `sku` (_SkuId_)
*   `group` (_GroupSnapshot_)
*   `locations` (_array of LocationAuditEntry_)
*   `diagnostics` (_AuditDiagnostics_)

### AdvanceEpochRequest

Request body for POST /epochs/advance. The optional groupId targets a specific group; when omitted, the operation is tenant-wide.

*   `groupId` (_object_) Optional target group for the advance operation. When omitted, the operation is tenant-wide.
    
    Includes all fields of `GroupId`.
    

### AdvanceEpochResponse

Response from POST /epochs/advance (200 OK).

*   `epochAdvanceId` (_EpochAdvanceId_, required)
*   `statusLink` (_string_, required) Absolute path the customer can call to poll for epoch advance status.  
    Maximum length: 1024. Example: `/inventory/segmentation/v1/organizations/7446C4D3-13CE-4332-AC88-5A8F6FAB7E8B/epochs/advance/7d2e3f4a-5b6c-7d8e-9f0a-1b2c3d4e5f6a/status`.

### EpochAdvanceId

Unique identifier for an epoch advance operation. Server-generated.

Type: `string`.

Maximum length: 128. Example: `7d2e3f4a-5b6c-7d8e-9f0a-1b2c3d4e5f6a`.

### CriteriaType

The type of a segment criteria. Quota-minting types (percentage, quantity\_max) set the allocated quota. Import-basis types (in\_epoch\_import\_basis, out\_of\_epoch\_import\_basis) configure how an import re-mints a quota. The epoch-phase type (epoch\_window\_minutes) configures the in-epoch window duration.

Type: `string`.

Allowed values: `percentage`, `quantity_max`, `in_epoch_import_basis`, `out_of_epoch_import_basis`, `epoch_window_minutes`. Example: `percentage`.

### CriteriaValue

Interpreted according to the sibling `criteriaType` field, always encoded as a string:

*   `percentage`: a numeric string decimal between 0.0 and 1.0 (e.g. `"0.25"` = 25%).
*   `quantity_max`: a numeric string representing a non-negative quantity; fractional values are allowed.
*   `epoch_window_minutes`: a numeric string, positive integer number of minutes.
*   `in_epoch_import_basis` / `out_of_epoch_import_basis`: either `"whole_value"` or `"delta_only"`.

Type: `string`.

Maximum length: 32. Example: `0.25`.

### OperationStatus

Lifecycle state of an asynchronous operation.

Non-terminal values:

*   STAGING : the request has been accepted and persisted, but processing has not yet been enqueued. Normally observed only briefly.
*   WAITING : processing is waiting on a precondition before it can be enqueued (e.g. a required input).
*   SUBMITTED : the operation has been enqueued but processing has not yet begun.
*   PENDING : processing has been acknowledged but has not yet reported execution status.
*   RUNNING : the operation is actively processing records.

Terminal values:

*   COMPLETED : the operation ran to completion.
*   FAILED : the operation aborted before completion (e.g. an infrastructure failure). Details are surfaced in errors.
*   STOPPED : the operation was halted by the service before completion. Customers do not initiate this transition.
*   EXPIRED : the operation's waiting precondition elapsed before it could run.

Type: `string`.

Allowed values: `STAGING`, `WAITING`, `EXPIRED`, `SUBMITTED`, `PENDING`, `RUNNING`, `COMPLETED`, `FAILED`, `STOPPED`. Example: `RUNNING`.

### SkuTagAssignment

One tag paired with the SKUs to associate with (or disassociate from) it.

*   `tag` (_Tag_, required)
*   `skus` (_array of SkuId_, required)  
    Minimum items: 1. Maximum items: 100.

### SkuTagBatchError

A single per-item failure within a batch operation.

*   `details` (_SkuTagErrorDetail_, required)
*   `message` (_string_, required) Human-readable description of the failure.  
    Maximum length: 255. Example: `SKU 'sku-abc-123' would exceed the 20-tag limit`.
*   `errorCode` (_string_, required) Machine-readable error code for the failure.  
    Maximum length: 255. Example: `MaxTagsPerSkuExceeded`.

### SkuTagExportId

Unique identifier for a SkuTag export job. Server-generated.

Type: `string`.

Maximum length: 128. Example: `7d2e3f4a-5b6c-7d8e-9f0a-1b2c3d4e5f6a`.

### GroupSnapshot

Snapshot of group-level inventory quantities.

*   `onHand` (_number_)  
    Example: `1000`.
*   `ato` (_number_)  
    Example: `950`.
*   `atf` (_number_)  
    Example: `940`.
*   `reserved` (_number_)  
    Example: `50`.
*   `safetyStockCount` (_number_)  
    Example: `10`.
*   `effectiveDate` (_string (date-time)_) ISO-8601 timestamp of the snapshot.  
    Example: `2026-06-08T15:10:00Z`.
*   `exists` (_boolean_) Whether the group exists in the system.  
    Example: `true`.

### LocationAuditEntry

Per-location audit entry with location, group-allocation, segment, and sync-status details.

*   `locationId` (_LocationId_)
*   `groupId` (_GroupId_)
*   `location` (_LocationSnapshot_)
*   `groupAllocation` (_GroupAllocationSnapshot_)
*   `segment` (_SegmentSnapshot_)
*   `quotaSyncStatus` (_QuotaSyncStatus_)

### AuditDiagnostics

Aggregate counters summarizing the audit results.

*   `totalEntries` (_integer_, required)  
    Example: `10`.
*   `entriesSegmented` (_integer_, required)  
    Example: `8`.
*   `entriesUnsegmented` (_integer_, required)  
    Example: `1`.
*   `entriesMissingQuota` (_integer_, required)  
    Example: `1`.
*   `entriesMissingSegment` (_integer_, required)  
    Example: `0`.

### SkuTagErrorDetail

The (sku, tag) pair that failed, echoed from the request.

*   `tag` (_Tag_, required)
*   `sku` (_SkuId_, required)

### LocationSnapshot

Snapshot of location-level inventory quantities.

*   `onHand` (_number_)  
    Example: `500`.
*   `ato` (_number_)  
    Example: `475`.
*   `atf` (_number_)  
    Example: `470`.
*   `reserved` (_number_)  
    Example: `25`.
*   `safetyStockCount` (_number_)  
    Example: `5`.
*   `futureQuantity` (_number_)  
    Example: `100`.
*   `targetInventory` (_number_)  
    Example: `600`.

### GroupAllocationSnapshot

Group allocation (quota) snapshot.

*   `quota` (_number_)  
    Example: `250`.

### SegmentSnapshot

Segment mint snapshot including the epoch and source criteria.

*   `totalQuotaMinted` (_number_)  
    Example: `250`.
*   `sourceCriteriaIds` (_array of SegmentCriteriaId_) Array of segment criteria IDs that sourced this allocation.
    
    _Example_
    
    ```
    [
      "9f3c0a01-2b4e-4f8d-a1c3-5e6f7a8b9c0d",
      "2a3b4c5d-6e7f-8a9b-0c1d-2e3f4a5b6c7d"
    ]
    ```
    
*   `contributingTags` (_array of Tag_) Tag names from the source criteria that contributed to this allocation.
    
    _Example_
    
    ```
    [
      "shirts",
      "summer-collection"
    ]
    ```
    
*   `allocationEpoch` (_string (date-time)_) The ISO 8601 UTC timestamp when this segment was minted.  
    Example: `2026-07-01T16:00:00Z`.
*   `createdTime` (_string (date-time)_) The ISO 8601 UTC timestamp when this segment was created.  
    Example: `2026-07-01T16:00:00Z`.

### QuotaSyncStatus

Status indicating the synchronization state of a location's quota and segment.

Type: `string`.

Allowed values: `SEGMENTED`, `UNSEGMENTED`, `MISSING_QUOTA`, `MISSING_SEGMENT`. Example: `SEGMENTED`.