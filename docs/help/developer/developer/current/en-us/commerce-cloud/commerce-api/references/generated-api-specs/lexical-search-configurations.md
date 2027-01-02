---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef6ddc9b776e610f89a8632a13f114db6560a8fb21d445c5f0f33d106536b8b4
title: Lexical Search Configurations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/commerce-api/references/generated-api-specs/lexical-search-configurations.md
canonical_url: https://developer.salesforce.com/docs/commerce/commerce-api/references/lexical-search-configurations
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8656739106fea61417fb6dcf8bbf81129aa733bcb636e37f75c715cf10660033
products:
  - B2C Commerce
---
Lexical Search Configurations

# Lexical Search Configurations

[Download API specification](https://developer.salesforce.com/static/commercecloud/commerce-api/lexical-search-configurations/lexical-search-configurations-oas-v1-public.yaml)

Lexical Search Configurations provides SCAPI Admin API access to the Lexical search configuration layer of B2C Commerce Cloud, enabling merchant administrators, search specialists, and system integrators to manage boost/bury rules and search text mappings (synonyms, stopwords, and other dictionary types). This API is scoped to the Lexical configuration surface; a separate API will cover the Cimulate-based search configuration surface added in a later phase, versioned independently.

Prior to this API, these configurations were accessible only through Business Manager and the legacy BM/WAPI YAML APIs, which require BM session OAuth and are outside the modern SCAPI surface. This API promotes search configuration to a first-class SCAPI Admin API secured with `AmOAuth2` org-tier credentials, enabling automated provisioning from external tooling (PIM/MDM/search-relevancy SaaS), headless-storefront management, and full audit trail.

All endpoints operate within the context of an organization and, where applicable, a specific site.

**Version:** 1.0.0

## Servers

*   `https://{shortCode}.api.commercecloud.salesforce.com/search/lexical-search-configurations/v1`
    *   `shortCode (default shortCode) An eight-character string assigned to a realm for routing purposes. See [Base URL and Request Formation](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html).`

## Security

*   `AmOAuth2` (oauth2) OAuth 2.0 security scheme for Admin API access using Salesforce Account Manager. All Lexical Search Configurations endpoints require org-tier AM credentials. No shopper token flow is supported.
    *   OAuth flow clientCredentials (tokenUrl: https://account.demandware.com/dwsso/oauth2/access\_token)
    *   Scope sfcc.lexical-search-configurations.boost-bury-rules: Read access to boost/bury rules and preview actions.
    *   Scope sfcc.lexical-search-configurations.boost-bury-rules.rw: Read and write access to boost/bury rules.
    *   Scope sfcc.lexical-search-configurations.boostable-attributes: Read access to boostable attribute registrations.
    *   Scope sfcc.lexical-search-configurations.boostable-attributes.rw: Read and write access to boostable attribute registrations.
    *   Scope sfcc.lexical-search-configurations.text-mappings: Read access to search text mappings and metadata.
    *   Scope sfcc.lexical-search-configurations.text-mappings.rw: Read and write access to search text mappings.
    *   OAuth flow authorizationCode (authorizationUrl: https://account.demandware.com/dwsso/oauth2/authorize, tokenUrl: https://account.demandware.com/dwsso/oauth2/access\_token, refreshUrl: https://account.demandware.com/dwsso/oauth2/access\_token)

## Operations

### GET Get Boost/Bury Rules

`GET /organizations/{organizationId}/boost-bury-rules`

Operation ID: `getBoostBuryRules`. Security: AmOAuth2 (sfcc.lexical-search-configurations.boost-bury-rules, sfcc.lexical-search-configurations.boost-bury-rules.rw).

Returns a paginated list of boost/bury rules for the site. Requires the boost/bury feature to be enabled. Filterable by qualifier type/value, active status, rule ID (partial match), target attribute, target attribute value, and creation date.

#### Parameters

*   `organizationId` (path, OrganizationId, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).
    
    _Example_
    
    ```
    f_ecom_zzxy_prd
    ```
    
*   `siteId` (query, SiteId, required) The identifier of the site that a request is being made in the context of. Attributes might have site specific values, and some objects may only be assigned to specific sites.
    
    _Example: SiteId_
    
    ```
    RefArch
    ```
    
*   `select` (query, Select)
    
    _Example: select_
    
    ```
    (**)
    ```
    
*   `filterType` (query, string) Filter boost/bury rules by qualifier type. One of `category`, `search_term`, `global`.  
    Allowed values: `category`, `search_term`, `global`. Example: `search_term`.
*   `filterValue` (query, string) Filter boost/bury rules by qualifier value (e.g. category ID or search term). Case-insensitive. Ignored unless `filterType` is `category` or `search_term`; a blank value matches all rules of that qualifier type.  
    Maximum length: 256. Example: `sneakers`.
*   `active` (query, boolean) Filter resources by active status.  
    Example: `true`.
*   `ruleId` (query, string) Filter boost/bury rules by partial, case-insensitive rule ID match.  
    Maximum length: 256. Example: `boost-sneakers`.
*   `targetAttribute` (query, string) Filter boost/bury rules by target attribute name. Case-insensitive.  
    Maximum length: 256. Example: `color`.
*   `attributeValue` (query, string) Filter boost/bury rules by target attribute value. Case-insensitive. Ignored unless `targetAttribute` is also given.  
    Maximum length: 256. Example: `red`.
*   `createdAfter` (query, string (date-time)) Filter boost/bury rules created on or after this ISO 8601 datetime (inclusive). Rules without a recorded creation date are excluded from the result.  
    Example: `2024-01-01T00:00:00Z`.
*   `orderBy` (query, array of string, style: form, explode: false) A single attribute to order boost/bury rules by. Append `:asc` or `:desc` to set the direction; when omitted, `:asc` is assumed. Replaces BM's separate `sort` (field) and `sort_order` (direction) query parameters with the standardized single-parameter form. When omitted, results are returned in the server's default order.  
    Items: Allowed values: `rule_id`, `rule_id:asc`, `rule_id:desc`, `created_date`, `created_date:asc`, `created_date:desc`, `last_modified_date`, `last_modified_date:asc`, `last_modified_date:desc`, `boost_factor`, `boost_factor:asc`, `boost_factor:desc`. Example: `created_date:desc`. Maximum items: 1.
    
    _Example_
    
    ```
    [
      "created_date:desc"
    ]
    ```
    
*   `limit` (query, integer (int32)) Number of records to retrieve per request. Must be between 1 (minimum) and 100 (maximum). Defaults to 25.  
    Default: `25`. Minimum: 1. Maximum: 100.
*   `offset` (query, integer (int32)) Used to retrieve the results based on a particular resource offset.  
    Default: `0`. Minimum: 0.

#### Responses

*   **200** A paginated list of boost/bury rules.
    
    Media type: `application/json`. Schema: `BoostBuryRules`.
    
    _Example: boostBuryRules_ A page of boost/bury rules
    
    ```
    {
      "limit": 25,
      "offset": 0,
      "total": 1,
      "data": [
        {
          "ruleId": "boost-sneakers-summer",
          "description": "Boost sneakers during summer campaign",
          "active": true,
          "boostFactor": 75,
          "targetLogicalOperator": "and",
          "qualifiers": [
            {
              "qualifierType": "search_term",
              "qualifierValue": "sneakers"
            }
          ],
          "targets": [
            {
              "attributeName": "color",
              "operator": "equals",
              "attributeValue": "red"
            }
          ],
          "startDateTime": "2024-06-01T00:00:00",
          "endDateTime": "2024-08-31T23:59:59",
          "effectiveStatus": "active",
          "creationDate": "2024-01-15T10:30:00Z",
          "lastModifiedDate": "2024-06-01T08:00:00Z"
        }
      ]
    }
    ```
    
*   **400** Bad Request. One or more query parameters are invalid. A value that violates the parameter's schema (wrong type, unknown enum value, or outside minimum/maximum) is rejected with `bad-request` before the operation runs.
    
    Media type: `application/problem+json`. Schema: `InvalidQueryParameterErrorResponse | BadRequestErrorResponse`.
    
    One of: `InvalidQueryParameterErrorResponse`, `BadRequestErrorResponse`.
    
    _Example: invalidQueryParameter_ Malformed or out-of-range query parameter
    
    ```
    {
      "title": "Invalid Query Parameter",
      "type": "https://api.commercecloud.salesforce.com/search/lexical-search-configurations/v1/problem/invalid-query-parameter",
      "detail": "One or more query parameters are invalid.",
      "status": 400
    }
    ```
    
    _Example: badRequest_ Query parameter violates its schema constraint
    
    ```
    {
      "title": "Bad Request",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/bad-request",
      "detail": "The value constraint 'limit' was violated. The expected value is between '(1..100)'.",
      "status": 400
    }
    ```
    
    _Example: InvalidQueryParameterErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-query-parameter",
      "detail": "One or more query parameters are invalid.",
      "title": "Invalid Query Parameter"
    }
    ```
    
    _Example: BadRequestErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/bad-request",
      "detail": "The request is invalid.",
      "title": "Bad Request"
    }
    ```
    
*   **401** Your access token is invalid or expired and can’t be used to identify a user.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: UnauthorizedExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "title": "Unauthorized",
      "detail": "Unauthorized request"
    }
    ```
    
*   **403** Forbidden. The boost/bury feature is not enabled for this site. (SearchFeatureToggles.isBoostAndBuryEnabled = false)
    
    Media type: `application/problem+json`. Schema: `FeatureNotEnabledErrorResponse`.
    
    _Example: featureNotEnabled_ Boost/bury feature disabled for the site
    
    ```
    {
      "title": "Feature Not Enabled",
      "type": "https://api.commercecloud.salesforce.com/search/lexical-search-configurations/v1/problem/feature-not-enabled",
      "detail": "The requested feature is not enabled for this site.",
      "status": 403
    }
    ```
    
    _Example: FeatureNotEnabledErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/feature-not-enabled",
      "detail": "The requested feature is not enabled for this site.",
      "title": "Feature Not Enabled"
    }
    ```
    

### POST Create Boost/Bury Rule

`POST /organizations/{organizationId}/boost-bury-rules`

Operation ID: `createBoostBuryRule`. Security: AmOAuth2 (sfcc.lexical-search-configurations.boost-bury-rules.rw).

Creates a new boost/bury rule for the site. Duplicate `ruleId` returns 409. The `active` field is optional and defaults to `true` on create.

#### Parameters

*   `organizationId` (path, OrganizationId, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).
    
    _Example_
    
    ```
    f_ecom_zzxy_prd
    ```
    
*   `siteId` (query, SiteId, required) The identifier of the site that a request is being made in the context of. Attributes might have site specific values, and some objects may only be assigned to specific sites.
    
    _Example: SiteId_
    
    ```
    RefArch
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `BoostBuryRule`.

_Example: createBoostBuryRule_ Create a boost rule for sneakers

```
{
  "ruleId": "boost-sneakers-summer",
  "description": "Boost sneakers during summer campaign",
  "active": true,
  "boostFactor": 75,
  "targetLogicalOperator": "and",
  "qualifiers": [
    {
      "qualifierType": "search_term",
      "qualifierValue": "sneakers"
    }
  ],
  "targets": [
    {
      "attributeName": "color",
      "operator": "equals",
      "attributeValue": "red"
    },
    {
      "attributeName": "intrinsic.productType",
      "operator": "equals",
      "attributeValue": "standalone"
    }
  ]
}
```

#### Responses

*   **201** The boost/bury rule was successfully created.
    
    Media type: `application/json`. Schema: `BoostBuryRule`.
    
    _Example: boostBuryRule_ The created boost/bury rule
    
    ```
    {
      "ruleId": "boost-sneakers-summer",
      "description": "Boost sneakers during summer campaign",
      "active": true,
      "boostFactor": 75,
      "targetLogicalOperator": "and",
      "qualifiers": [
        {
          "qualifierType": "search_term",
          "qualifierValue": "sneakers"
        }
      ],
      "targets": [
        {
          "attributeName": "color",
          "operator": "equals",
          "attributeValue": "red"
        },
        {
          "attributeName": "intrinsic.productType",
          "operator": "equals",
          "attributeValue": "standalone"
        }
      ],
      "affectedProductCount": 0,
      "startDateTime": "2024-06-01T00:00:00",
      "endDateTime": "2024-08-31T23:59:59",
      "effectiveStatus": "scheduled",
      "creationDate": "2024-01-15T10:30:00Z",
      "lastModifiedDate": "2024-01-15T10:30:00Z"
    }
    ```
    
*   **400** Bad Request. One of: the request body is invalid or contains malformed data; the boost factor is zero or outside the \[-100, 100\] range; the operation would exceed a per-site or per-rule quota (rule count, target limit, or qualifier limit); a target attribute is invalid (not found, not boostable, unsupported type, invalid operator for its type, invalid value for the operator, invalid value type, or an invalid target attribute name/value); or a qualifier is invalid (invalid qualifier value, or referenced category not found). A body value that violates the request schema (wrong type, or outside minimum/maximum, e.g. a boost factor beyond 100) is rejected with `bad-request` before the operation runs.
    
    Media type: `application/problem+json`. Schema: `InvalidRequestBodyErrorResponse | BoostFactorOutOfRangeErrorResponse | QuotaExceededErrorResponse | InvalidTargetAttributeErrorResponse | InvalidQualifierErrorResponse | BadRequestErrorResponse`.
    
    One of: `InvalidRequestBodyErrorResponse`, `BoostFactorOutOfRangeErrorResponse`, `QuotaExceededErrorResponse`, `InvalidTargetAttributeErrorResponse`, `InvalidQualifierErrorResponse`, `BadRequestErrorResponse`.
    
    _Example: invalidRequestBody_ Malformed or schema-invalid request body
    
    ```
    {
      "title": "Invalid Request Body",
      "type": "https://api.commercecloud.salesforce.com/search/lexical-search-configurations/v1/problem/invalid-request-body",
      "detail": "The request body is invalid or contains malformed data.",
      "status": 400
    }
    ```
    
    _Example: boostFactorOutOfRange_ Boost factor is zero or outside the allowed range
    
    ```
    {
      "title": "Boost Factor Out Of Range",
      "type": "https://api.commercecloud.salesforce.com/search/lexical-search-configurations/v1/problem/boost-factor-out-of-range",
      "detail": "The boost factor must be a non-zero value between -100 and 100.",
      "status": 400
    }
    ```
    
    _Example: quotaExceeded_ Per-site rule count, target limit, or qualifier limit exceeded
    
    ```
    {
      "title": "Quota Exceeded",
      "type": "https://api.commercecloud.salesforce.com/search/lexical-search-configurations/v1/problem/quota-exceeded",
      "detail": "The operation would exceed the quota for this resource type.",
      "status": 400
    }
    ```
    
    _Example: invalidTargetAttribute_ Target attribute is not boostable
    
    ```
    {
      "title": "Invalid Target Attribute",
      "type": "https://api.commercecloud.salesforce.com/search/lexical-search-configurations/v1/problem/invalid-target-attribute",
      "detail": "The specified target attribute is not boostable or has an incompatible type.",
      "status": 400
    }
    ```
    
    _Example: invalidQualifier_ Qualifier value is invalid, or the referenced category does not exist
    
    ```
    {
      "title": "Invalid Qualifier",
      "type": "https://api.commercecloud.salesforce.com/search/lexical-search-configurations/v1/problem/invalid-qualifier",
      "detail": "The specified qualifier is invalid.",
      "status": 400
    }
    ```
    
    _Example: badRequest_ Request body value violates its schema constraint
    
    ```
    {
      "title": "Bad Request",
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/bad-request",
      "detail": "An error occurred while decoding the request. There's a value constraint violation of property 'boostFactor' in document 'boostburyrule'.",
      "status": 400
    }
    ```
    
    _Example: InvalidRequestBodyErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-request-body",
      "detail": "The request body is invalid or contains malformed data.",
      "title": "Invalid Request Body"
    }
    ```
    
    _Example: BoostFactorOutOfRangeErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/boost-factor-out-of-range",
      "detail": "The boost factor must be a non-zero value between -100 and 100.",
      "title": "Boost Factor Out Of Range"
    }
    ```
    
    _Example: QuotaExceededErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/quota-exceeded",
      "detail": "The operation would exceed the quota for this resource type.",
      "title": "Quota Exceeded"
    }
    ```
    
    _Example: InvalidTargetAttributeErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-target-attribute",
      "detail": "The specified target attribute is not boostable or has an incompatible type.",
      "title": "Invalid Target Attribute"
    }
    ```
    
    _Example: InvalidQualifierErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-qualifier",
      "detail": "The specified qualifier is invalid.",
      "title": "Invalid Qualifier"
    }
    ```
    
    _Example: BadRequestErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/bad-request",
      "detail": "The request is invalid.",
      "title": "Bad Request"
    }
    ```
    
*   **401** Your access token is invalid or expired and can’t be used to identify a user.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: UnauthorizedExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "title": "Unauthorized",
      "detail": "Unauthorized request"
    }
    ```
    
*   **403** Forbidden. The boost/bury feature is not enabled for this site. (SearchFeatureToggles.isBoostAndBuryEnabled = false)
    
    Media type: `application/problem+json`. Schema: `FeatureNotEnabledErrorResponse`.
    
    _Example featureNotEnabled: same as GET /organizations/{organizationId}/boost-bury-rules 403 response._ Boost/bury feature disabled for the site
    
    _Example FeatureNotEnabledErrorResponseExample: same as GET /organizations/{organizationId}/boost-bury-rules 403 response._
    
    _Example: featureNotEnabled_ Boost/bury feature disabled for the site
    
*   **409** A boost/bury rule with this ID already exists for the site.
    
    Media type: `application/problem+json`. Schema: `BoostBuryRuleConflictErrorResponse`.
    
    _Example: boostBuryRuleDuplicate_ Duplicate ruleId on create
    
    ```
    {
      "title": "Boost/Bury Rule Conflict",
      "type": "https://api.commercecloud.salesforce.com/search/lexical-search-configurations/v1/problem/boost-bury-rule-conflict",
      "detail": "A boost/bury rule with ID 'boost-sneakers-summer' already exists for this site.",
      "status": 409,
      "ruleId": "boost-sneakers-summer"
    }
    ```
    
    _Example: BoostBuryRuleConflictErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/boost-bury-rule-conflict",
      "detail": "A boost/bury rule with ID 'boost-sneakers-summer' already exists for this site.",
      "title": "Boost Bury Rule Conflict"
    }
    ```
    

### GET Get Boost/Bury Rule

`GET /organizations/{organizationId}/boost-bury-rules/{ruleId}`

Operation ID: `getBoostBuryRule`. Security: AmOAuth2 (sfcc.lexical-search-configurations.boost-bury-rules, sfcc.lexical-search-configurations.boost-bury-rules.rw).

Returns a single boost/bury rule by its ID.

#### Parameters

*   `organizationId` (path, OrganizationId, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).
    
    _Example_
    
    ```
    f_ecom_zzxy_prd
    ```
    
*   `siteId` (query, SiteId, required) The identifier of the site that a request is being made in the context of. Attributes might have site specific values, and some objects may only be assigned to specific sites.
    
    _Example: SiteId_
    
    ```
    RefArch
    ```
    
*   `ruleId` (path, string, required) The ID of the boost/bury rule. Client-assigned, per-site unique, immutable after creation.  
    Minimum length: 1. Maximum length: 256. Example: `boost-sneakers-summer`.
*   `select` (query, Select)
    
    _Example: select_
    
    ```
    (**)
    ```
    

#### Responses

*   **200** The boost/bury rule.
    
    Media type: `application/json`. Schema: `BoostBuryRule`.
    
    _Example: boostBuryRule_ An existing boost/bury rule
    
    ```
    {
      "ruleId": "boost-sneakers-summer",
      "description": "Boost sneakers during summer campaign",
      "active": true,
      "boostFactor": 75,
      "targetLogicalOperator": "and",
      "qualifiers": [
        {
          "qualifierType": "search_term",
          "qualifierValue": "sneakers"
        }
      ],
      "targets": [
        {
          "attributeName": "color",
          "operator": "equals",
          "attributeValue": "red"
        }
      ],
      "startDateTime": "2024-06-01T00:00:00",
      "endDateTime": "2024-08-31T23:59:59",
      "effectiveStatus": "active",
      "creationDate": "2024-01-15T10:30:00Z",
      "lastModifiedDate": "2024-06-01T08:00:00Z"
    }
    ```
    
*   **400** Bad Request. One or more query parameters are invalid. A value that violates the parameter's schema (wrong type, unknown enum value, or outside minimum/maximum) is rejected with `bad-request` before the operation runs.
    
    Media type: `application/problem+json`. Schema: `InvalidQueryParameterErrorResponse | BadRequestErrorResponse`.
    
    One of: `InvalidQueryParameterErrorResponse`, `BadRequestErrorResponse`.
    
    _Example invalidQueryParameter: same as GET /organizations/{organizationId}/boost-bury-rules 400 response._ Malformed or out-of-range query parameter
    
    _Example badRequest: same as GET /organizations/{organizationId}/boost-bury-rules 400 response._ Query parameter violates its schema constraint
    
    _Example InvalidQueryParameterErrorResponseExample: same as GET /organizations/{organizationId}/boost-bury-rules 400 response._
    
    _Example: invalidQueryParameter_ Malformed or out-of-range query parameter
    
    _Example: badRequest_ Query parameter violates its schema constraint
    
    _Example: BadRequestErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/bad-request",
      "detail": "The request is invalid.",
      "title": "Bad Request"
    }
    ```
    
*   **401** Your access token is invalid or expired and can’t be used to identify a user.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: UnauthorizedExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "title": "Unauthorized",
      "detail": "Unauthorized request"
    }
    ```
    
*   **403** Forbidden. The boost/bury feature is not enabled for this site. (SearchFeatureToggles.isBoostAndBuryEnabled = false)
    
    Media type: `application/problem+json`. Schema: `FeatureNotEnabledErrorResponse`.
    
    _Example featureNotEnabled: same as GET /organizations/{organizationId}/boost-bury-rules 403 response._ Boost/bury feature disabled for the site
    
    _Example FeatureNotEnabledErrorResponseExample: same as GET /organizations/{organizationId}/boost-bury-rules 403 response._
    
    _Example: featureNotEnabled_ Boost/bury feature disabled for the site
    
*   **404** The specified boost/bury rule was not found.
    
    Media type: `application/problem+json`. Schema: `BoostBuryRuleNotFoundErrorResponse`.
    
    _Example: boostBuryRuleNotFound_ Boost/bury rule does not exist
    
    ```
    {
      "title": "Boost/Bury Rule Not Found",
      "type": "https://api.commercecloud.salesforce.com/search/lexical-search-configurations/v1/problem/boost-bury-rule-not-found",
      "detail": "Boost/bury rule with ID 'boost-sneakers-summer' was not found.",
      "status": 404,
      "ruleId": "boost-sneakers-summer"
    }
    ```
    
    _Example: BoostBuryRuleNotFoundErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/boost-bury-rule-not-found",
      "detail": "Boost/bury rule with ID 'boost-sneakers-summer' was not found.",
      "title": "Boost Bury Rule Not Found"
    }
    ```
    

### PUT Update Boost/Bury Rule

`PUT /organizations/{organizationId}/boost-bury-rules/{ruleId}`

Operation ID: `updateBoostBuryRule`. Security: AmOAuth2 (sfcc.lexical-search-configurations.boost-bury-rules.rw).

Fully replaces an existing boost/bury rule (BM precedent — PUT semantics). Only replaces; unlike BoostableAttribute, boost/bury rules have a separate create operation, so this returns 404 rather than creating when the rule doesn't exist. The `active` field is required on update — no server default (unlike create, which defaults `active` to `true`). The request body's `ruleId` is required and must equal the `{ruleId}` path parameter, otherwise the request is rejected with 400. A blank or omitted `description` leaves the stored value unchanged (PUT cannot clear it); an omitted `targetLogicalOperator` similarly leaves the stored value unchanged rather than resetting to the create-time default of `and`. When scheduled boost/bury is enabled for the site, omitting `startDateTime` or `endDateTime` clears the corresponding stored value. Request body validation (schema, boost factor range, target/qualifier correctness) occurs before the rule-existence check, so a request with both an invalid body and a nonexistent `ruleId` returns 400, not 404.

#### Parameters

*   `organizationId` (path, OrganizationId, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).
    
    _Example_
    
    ```
    f_ecom_zzxy_prd
    ```
    
*   `siteId` (query, SiteId, required) The identifier of the site that a request is being made in the context of. Attributes might have site specific values, and some objects may only be assigned to specific sites.
    
    _Example: SiteId_
    
    ```
    RefArch
    ```
    
*   `ruleId` (path, string, required) The ID of the boost/bury rule. Client-assigned, per-site unique, immutable after creation.  
    Minimum length: 1. Maximum length: 256. Example: `boost-sneakers-summer`.

#### Request body (required)

Media type: `application/json`. Schema: `BoostBuryRule`.

_Example: updateBoostBuryRule_ Replace an existing boost/bury rule

```
{
  "ruleId": "boost-sneakers-summer",
  "description": "Boost sneakers during summer campaign",
  "active": true,
  "boostFactor": 60,
  "targetLogicalOperator": "and",
  "qualifiers": [
    {
      "qualifierType": "search_term",
      "qualifierValue": "sneakers"
    }
  ],
  "targets": [
    {
      "attributeName": "color",
      "operator": "equals",
      "attributeValue": "red"
    }
  ]
}
```

#### Responses

*   **200** The boost/bury rule was successfully updated (replaced).
    
    Media type: `application/json`. Schema: `BoostBuryRule`.
    
    _Example: boostBuryRule_ The updated boost/bury rule
    
    ```
    {
      "ruleId": "boost-sneakers-summer",
      "description": "Boost sneakers during summer campaign",
      "active": true,
      "boostFactor": 60,
      "targetLogicalOperator": "and",
      "qualifiers": [
        {
          "qualifierType": "search_term",
          "qualifierValue": "sneakers"
        }
      ],
      "targets": [
        {
          "attributeName": "color",
          "operator": "equals",
          "attributeValue": "red"
        }
      ],
      "affectedProductCount": 37,
      "startDateTime": "2024-06-01T00:00:00",
      "endDateTime": "2024-08-31T23:59:59",
      "effectiveStatus": "active",
      "creationDate": "2024-01-15T10:30:00Z",
      "lastModifiedDate": "2024-06-15T09:15:00Z"
    }
    ```
    
*   **400** Bad Request. One of: the request body is invalid or contains malformed data; the boost factor is zero or outside the \[-100, 100\] range; the operation would exceed a per-site or per-rule quota (rule count, target limit, or qualifier limit); a target attribute is invalid (not found, not boostable, unsupported type, invalid operator for its type, invalid value for the operator, invalid value type, or an invalid target attribute name/value); or a qualifier is invalid (invalid qualifier value, or referenced category not found). A body value that violates the request schema (wrong type, or outside minimum/maximum, e.g. a boost factor beyond 100) is rejected with `bad-request` before the operation runs.
    
    Media type: `application/problem+json`. Schema: `InvalidRequestBodyErrorResponse | BoostFactorOutOfRangeErrorResponse | QuotaExceededErrorResponse | InvalidTargetAttributeErrorResponse | InvalidQualifierErrorResponse | BadRequestErrorResponse`.
    
    One of: `InvalidRequestBodyErrorResponse`, `BoostFactorOutOfRangeErrorResponse`, `QuotaExceededErrorResponse`, `InvalidTargetAttributeErrorResponse`, `InvalidQualifierErrorResponse`, `BadRequestErrorResponse`.
    
    _Example invalidRequestBody: same as POST /organizations/{organizationId}/boost-bury-rules 400 response._ Malformed or schema-invalid request body
    
    _Example boostFactorOutOfRange: same as POST /organizations/{organizationId}/boost-bury-rules 400 response._ Boost factor is zero or outside the allowed range
    
    _Example quotaExceeded: same as POST /organizations/{organizationId}/boost-bury-rules 400 response._ Per-site rule count, target limit, or qualifier limit exceeded
    
    _Example invalidTargetAttribute: same as POST /organizations/{organizationId}/boost-bury-rules 400 response._ Target attribute is not boostable
    
    _Example invalidQualifier: same as POST /organizations/{organizationId}/boost-bury-rules 400 response._ Qualifier value is invalid, or the referenced category does not exist
    
    _Example badRequest: same as POST /organizations/{organizationId}/boost-bury-rules 400 response._ Request body value violates its schema constraint
    
    _Example InvalidRequestBodyErrorResponseExample: same as POST /organizations/{organizationId}/boost-bury-rules 400 response._
    
    _Example BoostFactorOutOfRangeErrorResponseExample: same as POST /organizations/{organizationId}/boost-bury-rules 400 response._
    
    _Example QuotaExceededErrorResponseExample: same as POST /organizations/{organizationId}/boost-bury-rules 400 response._
    
    _Example InvalidTargetAttributeErrorResponseExample: same as POST /organizations/{organizationId}/boost-bury-rules 400 response._
    
    _Example: invalidRequestBody_ Malformed or schema-invalid request body
    
    _Example: boostFactorOutOfRange_ Boost factor is zero or outside the allowed range
    
    _Example: quotaExceeded_ Per-site rule count, target limit, or qualifier limit exceeded
    
    _Example: invalidTargetAttribute_ Target attribute is not boostable
    
    _Example: invalidQualifier_ Qualifier value is invalid, or the referenced category does not exist
    
    _Example: badRequest_ Request body value violates its schema constraint
    
    _Example: InvalidQualifierErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-qualifier",
      "detail": "The specified qualifier is invalid.",
      "title": "Invalid Qualifier"
    }
    ```
    
    _Example: BadRequestErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/bad-request",
      "detail": "The request is invalid.",
      "title": "Bad Request"
    }
    ```
    
*   **401** Your access token is invalid or expired and can’t be used to identify a user.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: UnauthorizedExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "title": "Unauthorized",
      "detail": "Unauthorized request"
    }
    ```
    
*   **403** Forbidden. The boost/bury feature is not enabled for this site. (SearchFeatureToggles.isBoostAndBuryEnabled = false)
    
    Media type: `application/problem+json`. Schema: `FeatureNotEnabledErrorResponse`.
    
    _Example featureNotEnabled: same as GET /organizations/{organizationId}/boost-bury-rules 403 response._ Boost/bury feature disabled for the site
    
    _Example FeatureNotEnabledErrorResponseExample: same as GET /organizations/{organizationId}/boost-bury-rules 403 response._
    
    _Example: featureNotEnabled_ Boost/bury feature disabled for the site
    
*   **404** The specified boost/bury rule was not found.
    
    Media type: `application/problem+json`. Schema: `BoostBuryRuleNotFoundErrorResponse`.
    
    _Example boostBuryRuleNotFound: same as GET /organizations/{organizationId}/boost-bury-rules/{ruleId} 404 response._ Boost/bury rule does not exist
    
    _Example BoostBuryRuleNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/boost-bury-rules/{ruleId} 404 response._
    
    _Example: boostBuryRuleNotFound_ Boost/bury rule does not exist
    

### DELETE Delete Boost/Bury Rule

`DELETE /organizations/{organizationId}/boost-bury-rules/{ruleId}`

Operation ID: `deleteBoostBuryRule`. Security: AmOAuth2 (sfcc.lexical-search-configurations.boost-bury-rules.rw).

Permanently deletes a boost/bury rule by its ID.

#### Parameters

*   `organizationId` (path, OrganizationId, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).
    
    _Example_
    
    ```
    f_ecom_zzxy_prd
    ```
    
*   `siteId` (query, SiteId, required) The identifier of the site that a request is being made in the context of. Attributes might have site specific values, and some objects may only be assigned to specific sites.
    
    _Example: SiteId_
    
    ```
    RefArch
    ```
    
*   `ruleId` (path, string, required) The ID of the boost/bury rule. Client-assigned, per-site unique, immutable after creation.  
    Minimum length: 1. Maximum length: 256. Example: `boost-sneakers-summer`.

#### Responses

*   **204** The boost/bury rule was successfully deleted.
*   **401** Your access token is invalid or expired and can’t be used to identify a user.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: UnauthorizedExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "title": "Unauthorized",
      "detail": "Unauthorized request"
    }
    ```
    
*   **403** Forbidden. The boost/bury feature is not enabled for this site. (SearchFeatureToggles.isBoostAndBuryEnabled = false)
    
    Media type: `application/problem+json`. Schema: `FeatureNotEnabledErrorResponse`.
    
    _Example featureNotEnabled: same as GET /organizations/{organizationId}/boost-bury-rules 403 response._ Boost/bury feature disabled for the site
    
    _Example FeatureNotEnabledErrorResponseExample: same as GET /organizations/{organizationId}/boost-bury-rules 403 response._
    
    _Example: featureNotEnabled_ Boost/bury feature disabled for the site
    
*   **404** The specified boost/bury rule was not found.
    
    Media type: `application/problem+json`. Schema: `BoostBuryRuleNotFoundErrorResponse`.
    
    _Example boostBuryRuleNotFound: same as GET /organizations/{organizationId}/boost-bury-rules/{ruleId} 404 response._ Boost/bury rule does not exist
    
    _Example BoostBuryRuleNotFoundErrorResponseExample: same as GET /organizations/{organizationId}/boost-bury-rules/{ruleId} 404 response._
    
    _Example: boostBuryRuleNotFound_ Boost/bury rule does not exist
    

### GET Get Boostable Attributes

`GET /organizations/{organizationId}/boostable-attributes`

Operation ID: `getBoostableAttributes`. Security: AmOAuth2 (sfcc.lexical-search-configurations.boostable-attributes, sfcc.lexical-search-configurations.boostable-attributes.rw).

Returns the boostable attribute registrations for the site. Product attributes are returned in `data`; registered ProductActiveData attributes are returned separately in `activeDataAttributes` (when `activeDataEnabled` is `true`). The response envelope also carries `productTypeEnabled`/`productTypeValues`. The per-site quota caps registrations at 100, so the default page size returns every registered attribute in a single response, matching BM, which returns the full list unpaginated. Requires the boost/bury feature to be enabled.

#### Parameters

*   `organizationId` (path, OrganizationId, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).
    
    _Example_
    
    ```
    f_ecom_zzxy_prd
    ```
    
*   `siteId` (query, SiteId, required) The identifier of the site that a request is being made in the context of. Attributes might have site specific values, and some objects may only be assigned to specific sites.
    
    _Example: SiteId_
    
    ```
    RefArch
    ```
    
*   `select` (query, Select)
    
    _Example: select_
    
    ```
    (**)
    ```
    
*   `limit` (query, integer (int32)) Number of records to retrieve per request. Must be between 1 (minimum) and 100 (maximum). Defaults to 100.  
    Default: `100`. Minimum: 1. Maximum: 100.
*   `offset` (query, integer (int32)) Used to retrieve the results based on a particular resource offset.  
    Default: `0`. Minimum: 0.

#### Responses

*   **200** A paginated list of boostable attribute registrations.
    
    Media type: `application/json`. Schema: `BoostableAttributes`.
    
    _Example: boostableAttributes_ The boostable attribute registrations of a site
    
    ```
    {
      "limit": 100,
      "offset": 0,
      "total": 2,
      "data": [
        {
          "attributeId": "product:system:brand",
          "objectType": "product",
          "name": "brand",
          "displayName": {
            "default": "Brand",
            "de-DE": "Marke"
          },
          "valueType": "string",
          "isSystem": true,
          "uuid": "7cc66cef30c644af460a7e81f8"
        },
        {
          "attributeId": "product:custom:color",
          "objectType": "product",
          "name": "color",
          "displayName": {
            "default": "Color",
            "de-DE": "Farbe"
          },
          "valueType": "enum_of_string",
          "isSystem": false,
          "uuid": "4f1e2d3c5b6a79880a1b2c3d4e"
        }
      ],
      "activeDataAttributes": [
        {
          "name": "impressionsWeek",
          "displayName": {
            "default": "Impressions (7 Days)"
          },
          "isSystem": true,
          "valueType": "int"
        },
        {
          "name": "viewsYear",
          "displayName": {
            "default": "Views (365 Days)"
          },
          "isSystem": true,
          "valueType": "int"
        }
      ],
      "activeDataEnabled": true,
      "productTypeEnabled": true,
      "productTypeValues": [
        {
          "id": "standalone",
          "displayName": "Product"
        },
        {
          "id": "master",
          "displayName": "Variation Base Product"
        },
        {
          "id": "set",
          "displayName": "Product Set"
        },
        {
          "id": "bundle",
          "displayName": "Product Bundle"
        }
      ]
    }
    ```
    
*   **400** Bad Request. One or more query parameters are invalid. A value that violates the parameter's schema (wrong type, unknown enum value, or outside minimum/maximum) is rejected with `bad-request` before the operation runs.
    
    Media type: `application/problem+json`. Schema: `InvalidQueryParameterErrorResponse | BadRequestErrorResponse`.
    
    One of: `InvalidQueryParameterErrorResponse`, `BadRequestErrorResponse`.
    
    _Example invalidQueryParameter: same as GET /organizations/{organizationId}/boost-bury-rules 400 response._ Malformed or out-of-range query parameter
    
    _Example badRequest: same as GET /organizations/{organizationId}/boost-bury-rules 400 response._ Query parameter violates its schema constraint
    
    _Example InvalidQueryParameterErrorResponseExample: same as GET /organizations/{organizationId}/boost-bury-rules 400 response._
    
    _Example: invalidQueryParameter_ Malformed or out-of-range query parameter
    
    _Example: badRequest_ Query parameter violates its schema constraint
    
    _Example: BadRequestErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/bad-request",
      "detail": "The request is invalid.",
      "title": "Bad Request"
    }
    ```
    
*   **401** Your access token is invalid or expired and can’t be used to identify a user.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: UnauthorizedExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "title": "Unauthorized",
      "detail": "Unauthorized request"
    }
    ```
    
*   **403** Forbidden. The boost/bury feature is not enabled for this site. (SearchFeatureToggles.isBoostAndBuryEnabled = false)
    
    Media type: `application/problem+json`. Schema: `FeatureNotEnabledErrorResponse`.
    
    _Example featureNotEnabled: same as GET /organizations/{organizationId}/boost-bury-rules 403 response._ Boost/bury feature disabled for the site
    
    _Example FeatureNotEnabledErrorResponseExample: same as GET /organizations/{organizationId}/boost-bury-rules 403 response._
    
    _Example: featureNotEnabled_ Boost/bury feature disabled for the site
    

### PUT Register Boostable Attribute

`PUT /organizations/{organizationId}/boostable-attributes/{attributeId}`

Operation ID: `updateBoostableAttribute`. Security: AmOAuth2 (sfcc.lexical-search-configurations.boostable-attributes.rw).

Registers the object attribute identified by `{attributeId}` (a URL-encoded `objectType:attributeType:name` composite, collapsing BM's 3-segment path) as boostable, or is a no-op if already registered (mirrors BM's upsert-via-PUT semantics — there is no separate create operation). Takes no request body and returns no content, mirroring BM's `SearchBoostableAttributesIDAPI_v1` PUT exactly — BM derives the registration purely from the URL and never echoes the entity back; fetch it via the list endpoint (`GET /boostable-attributes`) instead. Per-site quota applies (`attributesPerSite`). Returns 409 if `{attributeId}`'s `name` is already registered as boostable under a different `objectType`. Feature-gated; returns 403 when boost/bury is disabled.

#### Parameters

*   `organizationId` (path, OrganizationId, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).
    
    _Example_
    
    ```
    f_ecom_zzxy_prd
    ```
    
*   `siteId` (query, SiteId, required) The identifier of the site that a request is being made in the context of. Attributes might have site specific values, and some objects may only be assigned to specific sites.
    
    _Example: SiteId_
    
    ```
    RefArch
    ```
    
*   `attributeId` (path, string, required) The composite attribute ID in the format `{objectType}:{type}:{name}` (URL-encoded). `objectType` is `product` or `product_active_data`; `type` is `system` or `custom` (matching `isSystem`); `name` is the attribute name. For example: `product:custom:color` encoded as `product%3Acustom%3Acolor`. A malformed composite (wrong segment count, unknown `objectType`, or unknown `type` segment) returns 400.  
    Minimum length: 1. Maximum length: 256. Example: `product%3Acustom%3Acolor`.

#### Responses

*   **204** The boostable attribute was successfully registered.
*   **400** Bad Request. The referenced attribute has an unsupported type, is not eligible to be a boostable attribute, or (on PUT) the site's boostable attribute quota would be exceeded.
    
    Media type: `application/problem+json`. Schema: `InvalidBoostableAttributeErrorResponse`.
    
    _Example: invalidBoostableAttribute_ Attribute is not eligible to be boostable
    
    ```
    {
      "title": "Invalid Boostable Attribute",
      "type": "https://api.commercecloud.salesforce.com/search/lexical-search-configurations/v1/problem/invalid-boostable-attribute",
      "detail": "The referenced attribute has an unsupported type, is not eligible to be a boostable attribute, or the site's boostable attribute quota would be exceeded.",
      "status": 400
    }
    ```
    
    _Example: InvalidBoostableAttributeErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/invalid-boostable-attribute",
      "detail": "The referenced attribute has an unsupported type, is not eligible to be a boostable attribute, or the site's boostable attribute quota would be exceeded.",
      "title": "Invalid Boostable Attribute"
    }
    ```
    
*   **401** Your access token is invalid or expired and can’t be used to identify a user.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: UnauthorizedExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "title": "Unauthorized",
      "detail": "Unauthorized request"
    }
    ```
    
*   **403** Forbidden. The boost/bury feature is not enabled for this site. (SearchFeatureToggles.isBoostAndBuryEnabled = false)
    
    Media type: `application/problem+json`. Schema: `FeatureNotEnabledErrorResponse`.
    
    _Example featureNotEnabled: same as GET /organizations/{organizationId}/boost-bury-rules 403 response._ Boost/bury feature disabled for the site
    
    _Example FeatureNotEnabledErrorResponseExample: same as GET /organizations/{organizationId}/boost-bury-rules 403 response._
    
    _Example: featureNotEnabled_ Boost/bury feature disabled for the site
    
*   **404** The object attribute definition referenced by attributeId does not exist.
    
    Media type: `application/problem+json`. Schema: `BoostableAttributeNotFoundErrorResponse`.
    
    _Example: boostableAttributeNotFound_ Boostable attribute registration does not exist
    
    ```
    {
      "title": "Boostable Attribute Not Found",
      "type": "https://api.commercecloud.salesforce.com/search/lexical-search-configurations/v1/problem/boostable-attribute-not-found",
      "detail": "Boostable attribute with ID 'product:custom:color' was not found.",
      "status": 404,
      "attributeId": "product:custom:color"
    }
    ```
    
    _Example: BoostableAttributeNotFoundErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/boostable-attribute-not-found",
      "detail": "Boostable attribute with ID 'product:custom:color' was not found.",
      "title": "Boostable Attribute Not Found"
    }
    ```
    
*   **409** An attribute with this name is already registered as boostable under a different object type.
    
    Media type: `application/problem+json`. Schema: `BoostableAttributeIdConflictErrorResponse`.
    
    _Example: boostableAttributeIdConflict_ Attribute name already registered under a different objectType
    
    ```
    {
      "title": "Boostable Attribute ID Conflict",
      "type": "https://api.commercecloud.salesforce.com/search/lexical-search-configurations/v1/problem/boostable-attribute-id-conflict",
      "detail": "An attribute named 'color' is already registered as boostable under a different object type.",
      "status": 409,
      "attributeId": "product:custom:color"
    }
    ```
    
    _Example: BoostableAttributeIdConflictErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/boostable-attribute-id-conflict",
      "detail": "An attribute named 'product:custom:color' is already registered as boostable under a different object type.",
      "title": "Boostable Attribute Id Conflict"
    }
    ```
    

### DELETE Unregister Boostable Attribute

`DELETE /organizations/{organizationId}/boostable-attributes/{attributeId}`

Operation ID: `deleteBoostableAttribute`. Security: AmOAuth2 (sfcc.lexical-search-configurations.boostable-attributes.rw).

Removes a boostable attribute registration. Returns 409 if the attribute is still referenced by one or more active boost/bury rules.

#### Parameters

*   `organizationId` (path, OrganizationId, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).
    
    _Example_
    
    ```
    f_ecom_zzxy_prd
    ```
    
*   `siteId` (query, SiteId, required) The identifier of the site that a request is being made in the context of. Attributes might have site specific values, and some objects may only be assigned to specific sites.
    
    _Example: SiteId_
    
    ```
    RefArch
    ```
    
*   `attributeId` (path, string, required) The composite attribute ID in the format `{objectType}:{type}:{name}` (URL-encoded). `objectType` is `product` or `product_active_data`; `type` is `system` or `custom` (matching `isSystem`); `name` is the attribute name. For example: `product:custom:color` encoded as `product%3Acustom%3Acolor`. A malformed composite (wrong segment count, unknown `objectType`, or unknown `type` segment) returns 400.  
    Minimum length: 1. Maximum length: 256. Example: `product%3Acustom%3Acolor`.

#### Responses

*   **204** The boostable attribute registration was successfully deleted.
*   **400** Bad Request. The referenced attribute has an unsupported type, is not eligible to be a boostable attribute, or (on PUT) the site's boostable attribute quota would be exceeded.
    
    Media type: `application/problem+json`. Schema: `InvalidBoostableAttributeErrorResponse`.
    
    _Example invalidBoostableAttribute: same as PUT /organizations/{organizationId}/boostable-attributes/{attributeId} 400 response._ Attribute is not eligible to be boostable
    
    _Example InvalidBoostableAttributeErrorResponseExample: same as PUT /organizations/{organizationId}/boostable-attributes/{attributeId} 400 response._
    
    _Example: invalidBoostableAttribute_ Attribute is not eligible to be boostable
    
*   **401** Your access token is invalid or expired and can’t be used to identify a user.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: UnauthorizedExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "title": "Unauthorized",
      "detail": "Unauthorized request"
    }
    ```
    
*   **403** Forbidden. The boost/bury feature is not enabled for this site. (SearchFeatureToggles.isBoostAndBuryEnabled = false)
    
    Media type: `application/problem+json`. Schema: `FeatureNotEnabledErrorResponse`.
    
    _Example featureNotEnabled: same as GET /organizations/{organizationId}/boost-bury-rules 403 response._ Boost/bury feature disabled for the site
    
    _Example FeatureNotEnabledErrorResponseExample: same as GET /organizations/{organizationId}/boost-bury-rules 403 response._
    
    _Example: featureNotEnabled_ Boost/bury feature disabled for the site
    
*   **404** The object attribute definition referenced by attributeId does not exist.
    
    Media type: `application/problem+json`. Schema: `BoostableAttributeNotFoundErrorResponse`.
    
    _Example boostableAttributeNotFound: same as PUT /organizations/{organizationId}/boostable-attributes/{attributeId} 404 response._ Boostable attribute registration does not exist
    
    _Example BoostableAttributeNotFoundErrorResponseExample: same as PUT /organizations/{organizationId}/boostable-attributes/{attributeId} 404 response._
    
    _Example: boostableAttributeNotFound_ Boostable attribute registration does not exist
    
*   **409** The boostable attribute is still referenced by one or more active boost/bury rules.
    
    Media type: `application/problem+json`. Schema: `BoostableAttributeInUseErrorResponse`.
    
    _Example: boostableAttributeInUse_ Attribute still referenced by an active rule
    
    ```
    {
      "title": "Boostable Attribute In Use",
      "type": "https://api.commercecloud.salesforce.com/search/lexical-search-configurations/v1/problem/boostable-attribute-in-use",
      "detail": "Boostable attribute 'product:custom:color' is still referenced by one or more active boost/bury rules.",
      "status": 409,
      "attributeId": "product:custom:color"
    }
    ```
    
    _Example: BoostableAttributeInUseErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/boostable-attribute-in-use",
      "detail": "Boostable attribute 'product:custom:color' is still referenced by one or more active boost/bury rules.",
      "title": "Boostable Attribute In Use"
    }
    ```
    

### GET Get Search Text Mappings

`GET /organizations/{organizationId}/text-mappings`

Operation ID: `getSearchTextMappings`. Security: AmOAuth2 (sfcc.lexical-search-configurations.text-mappings, sfcc.lexical-search-configurations.text-mappings.rw).

Returns a paginated list of search text mappings for the site and locale. Supports filtering by type and locale, free-text search, and sorting.

#### Parameters

*   `organizationId` (path, OrganizationId, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).
    
    _Example_
    
    ```
    f_ecom_zzxy_prd
    ```
    
*   `siteId` (query, SiteId, required) The identifier of the site that a request is being made in the context of. Attributes might have site specific values, and some objects may only be assigned to specific sites.
    
    _Example: SiteId_
    
    ```
    RefArch
    ```
    
*   `select` (query, Select)
    
    _Example: select_
    
    ```
    (**)
    ```
    
*   `types` (query, array of string, style: form, explode: false) Filter search text mappings by one or more type values. Provide as a comma-separated list.  
    Items: Minimum length: 1. Maximum length: 256. Example: `synonym`.
*   `locales` (query, array of string, style: form, explode: false) Filter search text mappings by one or more locale IDs. Provide as a comma-separated list.  
    Items: Minimum length: 1. Maximum length: 256. Example: `en-US`.
*   `q` (query, string) Free-text search query for filtering search text mappings.  
    Minimum length: 1. Maximum length: 256. Example: `sneakers`.
*   `orderBy` (query, array of string, style: form, explode: false) Attributes to order search text mappings by, in priority order, applied left to right. Append `:asc` or `:desc` to set the direction; when omitted, `:asc` is assumed. Replaces BM's separate `sort_by` (field) and `sort` (direction) query parameters with the standardized single-parameter form. BM additionally accepts case-variant direction values (`ASC`, `Asc`, `DESC`, `Desc`); this API normalizes to the lower-case `:asc`/`:desc` suffix only.  
    Items: Allowed values: `value`, `value:asc`, `value:desc`, `type`, `type:asc`, `type:desc`, `locale`, `locale:asc`, `locale:desc`, `date`, `date:asc`, `date:desc`, `semantic_id`, `semantic_id:asc`, `semantic_id:desc`. Example: `value`. Maximum items: 5.
    
    _Example_
    
    ```
    [
      "value"
    ]
    ```
    
*   `limit` (query, integer (int32)) Number of records to retrieve per request. Must be between 1 (minimum) and 200 (maximum). Defaults to 25.  
    Default: `25`. Minimum: 1. Maximum: 200.
*   `offset` (query, integer (int32)) Used to retrieve the results based on a particular resource offset.  
    Default: `0`. Minimum: 0.

#### Responses

*   **200** A paginated list of search text mappings.
    
    Media type: `application/json`. Schema: `SearchTextMappings`.
    
    _Example: searchTextMappings_ A page of search text mappings
    
    ```
    {
      "limit": 25,
      "offset": 0,
      "total": 1,
      "data": [
        {
          "id": "aAaAaAaAaAaAaAaAaAaAaAaAaA",
          "semanticId": "summer-synonyms",
          "type": {
            "id": "synonym",
            "displayName": {
              "default": "Synonym",
              "en-US": "Synonym"
            }
          },
          "localeId": "en-US",
          "keywords": [
            "sneakers"
          ],
          "values": [
            "shoes"
          ],
          "lastModifiedDate": "2024-06-01T08:00:00Z"
        }
      ]
    }
    ```
    
*   **400** Bad Request. One or more query parameters are invalid.
    
    Media type: `application/problem+json`. Schema: `InvalidQueryParameterErrorResponse`.
    
    _Example invalidQueryParameter: same as GET /organizations/{organizationId}/boost-bury-rules 400 response._ Malformed or out-of-range query parameter
    
    _Example InvalidQueryParameterErrorResponseExample: same as GET /organizations/{organizationId}/boost-bury-rules 400 response._
    
    _Example: invalidQueryParameter_ Malformed or out-of-range query parameter
    
*   **401** Your access token is invalid or expired and can’t be used to identify a user.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: UnauthorizedExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "title": "Unauthorized",
      "detail": "Unauthorized request"
    }
    ```
    
*   **403** Forbidden. The specified locale is not accessible with your credentials.
    
    Media type: `application/problem+json`. Schema: `LocaleNotAccessibleErrorResponse`.
    
    _Example: localeNotAccessible_ Locale not accessible with the current credentials
    
    ```
    {
      "title": "Locale Not Accessible",
      "type": "https://api.commercecloud.salesforce.com/search/lexical-search-configurations/v1/problem/locale-not-accessible",
      "detail": "The specified locale is not accessible with your credentials.",
      "status": 403
    }
    ```
    
    _Example: LocaleNotAccessibleErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/locale-not-accessible",
      "detail": "The specified locale is not accessible with your credentials.",
      "title": "Locale Not Accessible"
    }
    ```
    
*   **404** The `types` filter references a mapping type unknown to the API.
    
    Media type: `application/problem+json`. Schema: `SearchTextMappingTypeNotFoundErrorResponse`.
    
    _Example: searchTextMappingTypeNotFound_ Unknown mapping type filter value
    
    ```
    {
      "title": "Search Text Mapping Type Not Found",
      "type": "https://api.commercecloud.salesforce.com/search/lexical-search-configurations/v1/problem/search-text-mapping-type-not-found",
      "detail": "Search text mapping type 'synonym' is not known to this API.",
      "status": 404,
      "mappingType": "synonym"
    }
    ```
    
    _Example: SearchTextMappingTypeNotFoundErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/search-text-mapping-type-not-found",
      "detail": "Search text mapping type 'synonym' is not known to this API.",
      "title": "Search Text Mapping Type Not Found"
    }
    ```
    

### POST Create Search Text Mapping

`POST /organizations/{organizationId}/text-mappings`

Operation ID: `createSearchTextMapping`. Security: AmOAuth2 (sfcc.lexical-search-configurations.text-mappings.rw).

Creates a new search text mapping. Server assigns a UUID as `id`. Per-type quotas apply.

#### Parameters

*   `organizationId` (path, OrganizationId, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).
    
    _Example_
    
    ```
    f_ecom_zzxy_prd
    ```
    
*   `siteId` (query, SiteId, required) The identifier of the site that a request is being made in the context of. Attributes might have site specific values, and some objects may only be assigned to specific sites.
    
    _Example: SiteId_
    
    ```
    RefArch
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `SearchTextMapping`.

_Example: createSearchTextMapping_ Create a synonym mapping

```
{
  "semanticId": "summer-synonyms",
  "type": {
    "id": "synonym"
  },
  "localeId": "en-US",
  "keywords": [
    "sneakers"
  ],
  "values": [
    "shoes"
  ]
}
```

#### Responses

*   **201** The search text mapping was successfully created.
    
    Media type: `application/json`. Schema: `SearchTextMapping`.
    
    _Example: searchTextMapping_ The created search text mapping
    
    ```
    {
      "id": "aAaAaAaAaAaAaAaAaAaAaAaAaA",
      "semanticId": "summer-synonyms",
      "type": {
        "id": "synonym",
        "displayName": {
          "default": "Synonym",
          "en-US": "Synonym"
        }
      },
      "localeId": "en-US",
      "keywords": [
        "sneakers"
      ],
      "values": [
        "shoes"
      ],
      "lastModifiedDate": "2024-06-01T08:00:00Z"
    }
    ```
    
*   **400** Bad Request. Either the request body is invalid or contains malformed data, or the operation would exceed the quota for this resource type.
    
    Media type: `application/problem+json`. Schema: `InvalidRequestBodyErrorResponse | QuotaExceededErrorResponse`.
    
    One of: `InvalidRequestBodyErrorResponse`, `QuotaExceededErrorResponse`.
    
    _Example invalidRequestBody: same as POST /organizations/{organizationId}/boost-bury-rules 400 response._ Malformed or schema-invalid request body
    
    _Example quotaExceeded: same as POST /organizations/{organizationId}/boost-bury-rules 400 response._ Per-resource quota exceeded
    
    _Example InvalidRequestBodyErrorResponseExample: same as POST /organizations/{organizationId}/boost-bury-rules 400 response._
    
    _Example QuotaExceededErrorResponseExample: same as POST /organizations/{organizationId}/boost-bury-rules 400 response._
    
    _Example: invalidRequestBody_ Malformed or schema-invalid request body
    
    _Example: quotaExceeded_ Per-resource quota exceeded
    
*   **401** Your access token is invalid or expired and can’t be used to identify a user.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: UnauthorizedExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "title": "Unauthorized",
      "detail": "Unauthorized request"
    }
    ```
    
*   **409** A KEYWORD\_GROUP search text mapping with this semanticId already exists for the locale.
    
    Media type: `application/problem+json`. Schema: `SearchTextMappingDuplicateSemanticIdErrorResponse`.
    
    _Example: searchTextMappingDuplicateSemanticId_ Duplicate semanticId on create or update
    
    ```
    {
      "title": "Search Text Mapping Conflict",
      "type": "https://api.commercecloud.salesforce.com/search/lexical-search-configurations/v1/problem/search-text-mapping-duplicate-semantic-id",
      "detail": "A KEYWORD_GROUP search text mapping with semanticId 'shoe' already exists for this locale.",
      "status": 409,
      "semanticId": "shoe"
    }
    ```
    
    _Example: SearchTextMappingDuplicateSemanticIdErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/search-text-mapping-duplicate-semantic-id",
      "detail": "A KEYWORD_GROUP search text mapping with semanticId 'shoe' already exists for this locale.",
      "title": "Search Text Mapping Duplicate Semantic Id"
    }
    ```
    

### DELETE Delete Search Text Mapping

`DELETE /organizations/{organizationId}/text-mappings/{mappingId}`

Operation ID: `deleteSearchTextMapping`. Security: AmOAuth2 (sfcc.lexical-search-configurations.text-mappings.rw).

Permanently deletes a search text mapping. Deleting a `keyword_group` type mapping cascades to referencing sorting rule assignments managed in BM.

#### Parameters

*   `organizationId` (path, OrganizationId, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).
    
    _Example_
    
    ```
    f_ecom_zzxy_prd
    ```
    
*   `siteId` (query, SiteId, required) The identifier of the site that a request is being made in the context of. Attributes might have site specific values, and some objects may only be assigned to specific sites.
    
    _Example: SiteId_
    
    ```
    RefArch
    ```
    
*   `mappingId` (path, string, required) The server-assigned UUID of the search text mapping.  
    Minimum length: 26. Maximum length: 256. Example: `aAaAaAaAaAaAaAaAaAaAaAaAaA`.

#### Responses

*   **204** The search text mapping was successfully deleted.
*   **401** Your access token is invalid or expired and can’t be used to identify a user.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: UnauthorizedExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "title": "Unauthorized",
      "detail": "Unauthorized request"
    }
    ```
    
*   **403** Forbidden. Your access token is valid, but you don’t have the required permissions to access the resource.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: ForbiddenExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "title": "Forbidden",
      "detail": "Access to requested resource forbidden"
    }
    ```
    
*   **404** The specified search text mapping was not found.
    
    Media type: `application/problem+json`. Schema: `SearchTextMappingNotFoundErrorResponse`.
    
    _Example: searchTextMappingNotFound_ Search text mapping does not exist
    
    ```
    {
      "title": "Search Text Mapping Not Found",
      "type": "https://api.commercecloud.salesforce.com/search/lexical-search-configurations/v1/problem/search-text-mapping-not-found",
      "detail": "Search text mapping with ID 'aAaAaAaAaAaAaAaAaAaAaAaAaA' was not found.",
      "status": 404,
      "mappingId": "aAaAaAaAaAaAaAaAaAaAaAaAaA"
    }
    ```
    
    _Example: SearchTextMappingNotFoundErrorResponseExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/search-text-mapping-not-found",
      "detail": "Search text mapping with ID 'aAaAaAaAaAaAaAaAaAaAaAaAaA' was not found.",
      "title": "Search Text Mapping Not Found"
    }
    ```
    

### PATCH Update Search Text Mapping

`PATCH /organizations/{organizationId}/text-mappings/{mappingId}`

Operation ID: `updateSearchTextMapping`. Security: AmOAuth2 (sfcc.lexical-search-configurations.text-mappings.rw).

Partially updates a search text mapping. The `keywords` and `values` arrays are wholesale replacements — they are NOT merged with existing values.

#### Parameters

*   `organizationId` (path, OrganizationId, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).
    
    _Example_
    
    ```
    f_ecom_zzxy_prd
    ```
    
*   `siteId` (query, SiteId, required) The identifier of the site that a request is being made in the context of. Attributes might have site specific values, and some objects may only be assigned to specific sites.
    
    _Example: SiteId_
    
    ```
    RefArch
    ```
    
*   `mappingId` (path, string, required) The server-assigned UUID of the search text mapping.  
    Minimum length: 26. Maximum length: 256. Example: `aAaAaAaAaAaAaAaAaAaAaAaAaA`.

#### Request body (required)

Media type: `application/json`. Schema: `SearchTextMappingUpdate`.

_Example: updateSearchTextMapping_ Replace the keywords of an existing mapping

```
{
  "keywords": [
    "sneakers",
    "trainers"
  ],
  "values": [
    "shoes"
  ]
}
```

#### Responses

*   **200** The updated search text mapping.
    
    Media type: `application/json`. Schema: `SearchTextMapping`.
    
    _Example: searchTextMapping_ The updated search text mapping
    
    ```
    {
      "id": "aAaAaAaAaAaAaAaAaAaAaAaAaA",
      "semanticId": "summer-synonyms",
      "type": {
        "id": "synonym",
        "displayName": {
          "default": "Synonym",
          "en-US": "Synonym"
        }
      },
      "localeId": "en-US",
      "keywords": [
        "sneakers",
        "trainers"
      ],
      "values": [
        "shoes"
      ],
      "lastModifiedDate": "2024-06-15T09:15:00Z"
    }
    ```
    
*   **400** Bad Request. Either the request body is invalid or contains malformed data, or the operation would exceed the quota for this resource type.
    
    Media type: `application/problem+json`. Schema: `InvalidRequestBodyErrorResponse | QuotaExceededErrorResponse`.
    
    One of: `InvalidRequestBodyErrorResponse`, `QuotaExceededErrorResponse`.
    
    _Example invalidRequestBody: same as POST /organizations/{organizationId}/boost-bury-rules 400 response._ Malformed or schema-invalid request body
    
    _Example quotaExceeded: same as POST /organizations/{organizationId}/boost-bury-rules 400 response._ Per-resource quota exceeded
    
    _Example InvalidRequestBodyErrorResponseExample: same as POST /organizations/{organizationId}/boost-bury-rules 400 response._
    
    _Example QuotaExceededErrorResponseExample: same as POST /organizations/{organizationId}/boost-bury-rules 400 response._
    
    _Example: invalidRequestBody_ Malformed or schema-invalid request body
    
    _Example: quotaExceeded_ Per-resource quota exceeded
    
*   **401** Your access token is invalid or expired and can’t be used to identify a user.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: UnauthorizedExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "title": "Unauthorized",
      "detail": "Unauthorized request"
    }
    ```
    
*   **403** Forbidden. Your access token is valid, but you don’t have the required permissions to access the resource.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: ForbiddenExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "title": "Forbidden",
      "detail": "Access to requested resource forbidden"
    }
    ```
    
*   **404** The specified search text mapping was not found.
    
    Media type: `application/problem+json`. Schema: `SearchTextMappingNotFoundErrorResponse`.
    
    _Example searchTextMappingNotFound: same as DELETE /organizations/{organizationId}/text-mappings/{mappingId} 404 response._ Search text mapping does not exist
    
    _Example SearchTextMappingNotFoundErrorResponseExample: same as DELETE /organizations/{organizationId}/text-mappings/{mappingId} 404 response._
    
    _Example: searchTextMappingNotFound_ Search text mapping does not exist
    
*   **409** A KEYWORD\_GROUP search text mapping with this semanticId already exists for the locale.
    
    Media type: `application/problem+json`. Schema: `SearchTextMappingDuplicateSemanticIdErrorResponse`.
    
    _Example searchTextMappingDuplicateSemanticId: same as POST /organizations/{organizationId}/text-mappings 409 response._ Duplicate semanticId on create or update
    
    _Example SearchTextMappingDuplicateSemanticIdErrorResponseExample: same as POST /organizations/{organizationId}/text-mappings 409 response._
    
    _Example: searchTextMappingDuplicateSemanticId_ Duplicate semanticId on create or update
    

### POST Bulk Delete Search Text Mappings

`POST /organizations/{organizationId}/text-mappings/actions/bulk-delete`

Operation ID: `bulkDeleteSearchTextMappings`. Security: AmOAuth2 (sfcc.lexical-search-configurations.text-mappings.rw).

Bulk deletes the specified search text mappings by ID.

#### Parameters

*   `organizationId` (path, OrganizationId, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).
    
    _Example_
    
    ```
    f_ecom_zzxy_prd
    ```
    
*   `siteId` (query, SiteId, required) The identifier of the site that a request is being made in the context of. Attributes might have site specific values, and some objects may only be assigned to specific sites.
    
    _Example: SiteId_
    
    ```
    RefArch
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `BulkDeleteRequest`.

_Example: bulkDeleteSearchTextMappings_ Delete two mappings by ID

```
{
  "ids": [
    "aAaAaAaAaAaAaAaAaAaAaAaAaA",
    "bBbBbBbBbBbBbBbBbBbBbBbBbB"
  ]
}
```

#### Responses

*   **204** All specified search text mappings were successfully deleted.
*   **400** Bad Request. The request body is invalid or contains malformed data.
    
    Media type: `application/problem+json`. Schema: `InvalidRequestBodyErrorResponse`.
    
    _Example invalidRequestBody: same as POST /organizations/{organizationId}/boost-bury-rules 400 response._ Malformed or schema-invalid request body
    
    _Example InvalidRequestBodyErrorResponseExample: same as POST /organizations/{organizationId}/boost-bury-rules 400 response._
    
    _Example: invalidRequestBody_ Malformed or schema-invalid request body
    
*   **401** Your access token is invalid or expired and can’t be used to identify a user.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: UnauthorizedExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "title": "Unauthorized",
      "detail": "Unauthorized request"
    }
    ```
    
*   **403** Forbidden. Your access token is valid, but you don’t have the required permissions to access the resource.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: ForbiddenExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "title": "Forbidden",
      "detail": "Access to requested resource forbidden"
    }
    ```
    
*   **404** The specified search text mapping was not found.
    
    Media type: `application/problem+json`. Schema: `SearchTextMappingNotFoundErrorResponse`.
    
    _Example searchTextMappingNotFound: same as DELETE /organizations/{organizationId}/text-mappings/{mappingId} 404 response._ Search text mapping does not exist
    
    _Example SearchTextMappingNotFoundErrorResponseExample: same as DELETE /organizations/{organizationId}/text-mappings/{mappingId} 404 response._
    
    _Example: searchTextMappingNotFound_ Search text mapping does not exist
    

### POST Stem Search Terms

`POST /organizations/{organizationId}/text-mappings/actions/stem`

Operation ID: `stemSearchTerms`. Security: AmOAuth2 (sfcc.lexical-search-configurations.text-mappings, sfcc.lexical-search-configurations.text-mappings.rw).

Computes the stemmed form of the given query text for a locale. Stateless — does not read or write any persisted search text mapping. Mirrors BM's `search/text_mappings/stemming` lookup.

#### Parameters

*   `organizationId` (path, OrganizationId, required) An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).
    
    _Example_
    
    ```
    f_ecom_zzxy_prd
    ```
    
*   `siteId` (query, SiteId, required) The identifier of the site that a request is being made in the context of. Attributes might have site specific values, and some objects may only be assigned to specific sites.
    
    _Example: SiteId_
    
    ```
    RefArch
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `StemmingRequest`.

_Example: stemSearchTerms_ Stem a query for en-US

```
{
  "q": "running shoes",
  "localeId": "en-US"
}
```

#### Responses

*   **200** The stemmed form of the given query text.
    
    Media type: `application/json`. Schema: `StemmingResult`.
    
    _Example: stemmingResult_ The stemmed terms for the query
    
    ```
    {
      "stemmingRequest": "running shoes",
      "stemmingResult": [
        "run shoe"
      ],
      "localeId": "en-US"
    }
    ```
    
*   **400** Bad Request. The request body is invalid or contains malformed data.
    
    Media type: `application/problem+json`. Schema: `InvalidRequestBodyErrorResponse`.
    
    _Example invalidRequestBody: same as POST /organizations/{organizationId}/boost-bury-rules 400 response._ Malformed or schema-invalid request body
    
    _Example InvalidRequestBodyErrorResponseExample: same as POST /organizations/{organizationId}/boost-bury-rules 400 response._
    
    _Example: invalidRequestBody_ Malformed or schema-invalid request body
    
*   **401** Your access token is invalid or expired and can’t be used to identify a user.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: UnauthorizedExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/unauthorized",
      "title": "Unauthorized",
      "detail": "Unauthorized request"
    }
    ```
    
*   **403** Forbidden. Your access token is valid, but you don’t have the required permissions to access the resource.
    
    Media type: `application/problem+json`. Schema: `ErrorResponse`.
    
    _Example: ForbiddenExample_
    
    ```
    {
      "type": "https://api.commercecloud.salesforce.com/documentation/error/v1/errors/forbidden",
      "title": "Forbidden",
      "detail": "Access to requested resource forbidden"
    }
    ```
    

## Schemas

### OrganizationId

An identifier for the Salesforce Commerce Cloud organization the request is being made by. It consists of a prefix 'f\_ecom\_' followed by a 4-character [realm identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#realm-id) and a 3-character [instance type identifier](https://developer.salesforce.com/docs/commerce/commerce-api/guide/base-url.html#instance-id).

Type: `string`.

Pattern: ^f\_ecom\_\[a-z\]{4}\_(prd|stg|dev|s\[0-9\]{2}|\[0-9\]{3})$. Example: `f_ecom_zzxy_prd`.

### SiteId

The identifier of the site that a request is being made in the context of. Attributes might have site specific values, and some objects may only be assigned to specific sites

Type: `string`.

Minimum length: 1. Maximum length: 32. Example: `RefArch`.

### Select

The property selector declaring which fields are included into the response payload. You can specify a single field name, a comma-separated list of names or work with wildcards. You can also specify array operations and filter expressions. The actual selector value must be enclosed within parentheses. For more information, please read the documentation about property selectors [here](https://developer.salesforce.com/docs/commerce/commerce-api/guide/scapi-property-selection.html).

Type: `string`.

Minimum length: 1. Pattern: ^\[(\].\*\[)\]$. Example: `(name,id,variationAttributes.(**))`.

### BoostBuryRules

Paginated list of boost/bury rules.

Includes all fields of `PaginatedResultBase`.

*   `data` (_array of BoostBuryRule_)

### InvalidQueryParameterErrorResponse

Returned when a query parameter value is malformed or out of range.

Includes all fields of `ErrorResponse`.

### BadRequestErrorResponse

Returned by the API framework before the operation runs when a query parameter or request body value violates a schema constraint (type, enum, minimum, or maximum).

Includes all fields of `ErrorResponse`.

### ErrorResponse

*   `title` (_string_, required) A short, human-readable summary of the problem type. It will not change from occurrence to occurrence of the problem, except for purposes of localization  
    Maximum length: 256. Example: `You do not have enough credit`.
*   `type` (_string_, required) A URI reference \[RFC3986\] that identifies the problem type. This specification encourages that, when dereferenced, it provide human-readable documentation for the problem type (e.g., using HTML \[W3C.REC-html5-20141028\]). When this member is not present, its value is assumed to be "about:blank". It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
    Maximum length: 2048. Example: `NotEnoughMoney`.
*   `detail` (_string_, required) A human-readable explanation specific to this occurrence of the problem.  
    Example: `Your current balance is 30, but that costs 50`.
*   `instance` (_string_) A URI reference that identifies the specific occurrence of the problem. It may or may not yield further information if dereferenced. It accepts relative URIs; this means that they must be resolved relative to the document's base URI, as per \[RFC3986\], Section 5.  
    Maximum length: 2048. Example: `/account/12345/msgs/abc`.

### FeatureNotEnabledErrorResponse

Returned when the boost/bury feature toggle (SearchFeatureToggles.isBoostAndBuryEnabled) is disabled for the site. Applies to all boost-bury and boostable-attribute operations.

Includes all fields of `ErrorResponse`.

### BoostBuryRule

A per-site rule that boosts or buries products in relevancy-ranked search results when qualifier conditions match. Requires `qualifiers` (an empty array denotes a global rule) and at least one target. The boost factor must be non-zero and in the range \[-100, 100\].

*   `ruleId` (_string_, required) Client-assigned ID. Per-site unique and immutable after creation. Also serves as the merchandiser-facing display label. On PUT, the request body's `ruleId` is required and must equal the `{ruleId}` path parameter, otherwise the request is rejected with 400.  
    Minimum length: 1. Maximum length: 256. Example: `boost-sneakers-summer`.
*   `description` (_string_) Optional free-form description of the rule. On PUT, a blank or omitted `description` leaves the stored value unchanged — PUT cannot clear a previously set description.  
    Maximum length: 4000. Example: `Boost sneakers during summer campaign`.
*   `active` (_boolean_) Whether the rule is active. Defaults to `true` when omitted on create. Required (400 if omitted) on update — mirrors BM, where `BoostBuryRuleActiveRequiredException` only fires on update, not create.  
    Default: `true`. Example: `true`.
*   `boostFactor` (_integer (int32)_, required) Numeric weight applied to matching products. Non-zero; positive values boost (move up), negative values bury (move down). Range \[-100, 100\], excluding 0.  
    Minimum: -100. Maximum: 100. Example: `75`.
*   `targetLogicalOperator` (_string_) Logical operator applied across multiple targets. The `and` default applies only on create; on PUT, an omitted `targetLogicalOperator` leaves the stored value unchanged rather than resetting it to `and`.  
    Allowed values: `and`, `or`. Default: `and`. Example: `and`.
*   `qualifiers` (_array of BoostBuryQualifier_, required) Conditions that trigger the rule. Required (non-null) on both create and update — BM's `BoostBuryRuleQualifiersRequiredException` fires when omitted. An empty array is valid and denotes a global rule (applies to all searches). BM enforces a per-rule qualifier limit server-side (`BoostBuryRuleQualifierLimitExceededException`).
*   `targets` (_array of BoostBuryTarget_, required) Product attribute conditions that determine which products are boosted or buried. At least one target is required; BM enforces a per-rule target limit server-side (`BoostBuryRuleTargetLimitExceededException`).  
    Minimum items: 1.
*   `affectedProductCount` (_integer (int32)_, read-only) Read-only count of products currently affected by this rule. Returned on create (POST) and update (PUT) responses only, when it can be computed; never returned on GET.  
    Example: `42`.
*   `startDateTime` (_string_) Optional start date and time for the rule, as an offset-free local datetime in the format `yyyy-MM-ddTHH:mm:ss`, interpreted in the site's configured timezone (no trailing `Z` or numeric offset). The rule becomes active at this instant. Ignored when scheduled boost/bury is disabled for the site. On PUT, when scheduled boost/bury is enabled, omitting `startDateTime` clears any previously stored value. Omitted from responses when not set.  
    Pattern: ^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}$. Example: `2024-06-01T00:00:00`.
*   `endDateTime` (_string_) Optional end date and time for the rule, as an offset-free local datetime in the format `yyyy-MM-ddTHH:mm:ss`, interpreted in the site's configured timezone (no trailing `Z` or numeric offset). Must be after `startDateTime` if both are provided. The rule becomes expired after this instant. Ignored when scheduled boost/bury is disabled for the site. On PUT, when scheduled boost/bury is enabled, omitting `endDateTime` clears any previously stored value. Omitted from responses when not set.  
    Pattern: ^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}$. Example: `2024-08-31T23:59:59`.
*   `effectiveStatus` (_string_, read-only) Server-computed status derived from `startDateTime`/`endDateTime` and the current time: `scheduled` before `startDateTime`, `active` between `startDateTime` and `endDateTime` (or when neither is set), `expired` after `endDateTime`. Always `active` when scheduled boost/bury is disabled for the site.  
    Allowed values: `scheduled`, `active`, `expired`. Example: `active`.
*   `creationDate` (_string (date-time)_, read-only) ISO 8601 timestamp of when the rule was created.  
    Example: `2024-01-15T10:30:00Z`.
*   `lastModifiedDate` (_string (date-time)_, read-only) ISO 8601 timestamp of the last modification.  
    Example: `2024-06-01T08:00:00Z`.

### InvalidRequestBodyErrorResponse

Returned when the request body fails schema validation.

Includes all fields of `ErrorResponse`.

### BoostFactorOutOfRangeErrorResponse

Returned when the boostFactor is zero or outside the \[-100, 100\] range.

Includes all fields of `ErrorResponse`.

### QuotaExceededErrorResponse

Returned when a write would exceed a per-resource quota limit. For boost/bury rules, this covers the per-site rule-count quota as well as BM's per-rule target-limit and qualifier-limit exceptions.

Includes all fields of `ErrorResponse`.

### InvalidTargetAttributeErrorResponse

Returned when a boost/bury target attribute is invalid. Causes include: the attribute is not found, the attribute is not registered as boostable, the attribute has an unsupported type, the target's `operator` is invalid for the attribute's type, the target's `attributeValue` is invalid for the given `operator`, `attributeValue` has an invalid value type for the attribute, or `attributeName` is missing/invalid.

Includes all fields of `ErrorResponse`.

### InvalidQualifierErrorResponse

Returned when a boost/bury rule qualifier is invalid: the `qualifierValue` is invalid for the given `qualifierType`, or (for `qualifierType: category`) the referenced category does not exist.

Includes all fields of `ErrorResponse`.

### BoostBuryRuleConflictErrorResponse

Returned when a POST attempts to create a rule with a duplicate ruleId.

Includes all fields of `ErrorResponse`.

*   `ruleId` (_string_) The duplicate ruleId that caused the conflict.  
    Minimum length: 1. Maximum length: 256. Example: `boost-sneakers-summer`.

### BoostBuryRuleNotFoundErrorResponse

Returned when the referenced boost/bury rule does not exist.

Includes all fields of `ErrorResponse`.

*   `ruleId` (_string_) The ID of the boost/bury rule that was not found.  
    Minimum length: 1. Maximum length: 256. Example: `boost-sneakers-summer`.

### BoostableAttributes

List of boostable attribute registrations for the site. Product attributes are returned in `data`; ProductActiveData attributes are returned separately in `activeDataAttributes`. The number of registrations is bounded by the per-site quota (at most 100), so a single page at the default size always contains every registered product attribute. `activeDataAttributes` and `productTypeValues` are always returned in full and are not paginated.

Includes all fields of `PaginatedResultBase`.

*   `data` (_array of BoostableAttribute_)
*   `activeDataAttributes` (_array of ActiveDataAttribute_, read-only) Registered ProductActiveData boostable attributes. Present only when `activeDataEnabled` is `true`; omitted otherwise.
*   `activeDataEnabled` (_boolean_, read-only) Whether the ProductActiveData feature toggle is enabled for this site.  
    Example: `true`.
*   `productTypeEnabled` (_boolean_, read-only) Whether the ProductTypeBoostAndBury feature toggle is enabled for this site.  
    Example: `true`.
*   `productTypeValues` (_array of ProductTypeValue_, read-only) Selectable values for the intrinsic product type boost/bury dimension. Use an entry's `id` as the `attributeValue` of a rule target whose `attributeName` is `intrinsic.productType`. Present only when `productTypeEnabled` is `true`; omitted otherwise.

### InvalidBoostableAttributeErrorResponse

Returned when the `{attributeId}` path parameter is a malformed composite (wrong segment count, or an unrecognized `objectType`/`type` segment), or the object attribute definition it identifies has an unsupported type — supported types are `string`, `enum_of_string`, `int`, `double`, `date`, `datetime`, and `boolean` — is not a valid boostable attribute, or — on PUT only — registering it would exceed the site's boostable attribute quota. Mirrors BM's single bundled 400 for this operation (`SearchBoostableAttributesIDAPI_v1`), which does not distinguish these causes by a named exception.

Includes all fields of `ErrorResponse`.

### BoostableAttributeNotFoundErrorResponse

Returned when the object attribute definition referenced by `{attributeId}` does not exist (not when a registration is merely absent — see `DELETE` semantics on the boostable-attributes operation, where removing an attribute that exists but isn't registered is a no-op returning 204).

Includes all fields of `ErrorResponse`.

*   `attributeId` (_string_) The composite attribute ID that was not found.  
    Minimum length: 1. Maximum length: 256. Example: `product:custom:color`.

### BoostableAttributeIdConflictErrorResponse

Returned on PUT when the composite `attributeId` collides with an attribute of the same `name` already registered as boostable under a different `objectType`.

Includes all fields of `ErrorResponse`.

*   `attributeId` (_string_) The composite attribute ID that caused the conflict.  
    Minimum length: 1. Maximum length: 256. Example: `product:custom:color`.

### BoostableAttributeInUseErrorResponse

Returned when attempting to unregister a boostable attribute that is still in use.

Includes all fields of `ErrorResponse`.

*   `attributeId` (_string_) The composite attribute ID that is still in use.  
    Minimum length: 1. Maximum length: 256. Example: `product:custom:color`.

### SearchTextMappings

Paginated list of search text mappings.

Includes all fields of `PaginatedResultBase`.

*   `data` (_array of SearchTextMapping_)

### LocaleNotAccessibleErrorResponse

Returned when the AM client does not have access to the target locale.

Includes all fields of `ErrorResponse`.

### SearchTextMappingTypeNotFoundErrorResponse

Returned when the `types` filter references a mapping type unknown to the API. Mirrors BM's `SearchTextMappingTypeNotFoundException`.

Includes all fields of `ErrorResponse`.

*   `mappingType` (_string_) The unknown type value that was filtered on.  
    Minimum length: 1. Maximum length: 256. Example: `synonym`.

### SearchTextMapping

A per-site, per-locale dictionary entry that rewrites or filters terms in shopper search input. Supports up to 11 type values. The `keywords` and `values` arrays are wholesale replacements on PATCH (not merge). Server-assigns a UUID as `id`.

*   `id` (_string_, read-only) Server-assigned UUID. Immutable after creation.  
    Minimum length: 26. Maximum length: 256. Example: `aAaAaAaAaAaAaAaAaAaAaAaAaA`.
*   `semanticId` (_string_) Stable identifier for `keyword_group` type mappings. Supports cascading rename across sorting rule assignments. Optional for other types.  
    Maximum length: 256. Example: `summer-synonyms`.
*   `type` (_object_, required) The mapping type, including its localized display name. Mirrors BM's `search_text_mapping.type`, which is itself a `{id, display_name}` object rather than a bare enum.
    
    Includes all fields of `SearchTextMappingTypeInfo`.
    
*   `localeId` (_string_, required) The locale this mapping applies to (e.g. `en-US`).  
    Minimum length: 1. Maximum length: 256. Example: `en-US`.
*   `matchMode` (_object_) Required when `type` is `common_phrase`. Ignored for other types. Includes the localized display name, mirroring BM's `search_text_mapping.match_mode`.
    
    Includes all fields of `MatchModeInfo`.
    
*   `keywords` (_array of string_) Primary keyword array. Wholesale replacement on PATCH — not merged. Semantics depend on `type` (e.g. source terms for synonyms, terms to exclude for stopwords).  
    Items: Minimum length: 1. Maximum length: 256. Example: `sneakers`.
*   `values` (_array of string_) Secondary values array. Wholesale replacement on PATCH — not merged. Used for hypernym/hyponym pairings and other type-specific value lists.  
    Items: Minimum length: 1. Maximum length: 256. Example: `shoes`.
*   `lastModifiedDate` (_string (date-time)_, read-only) ISO 8601 timestamp of last modification.  
    Example: `2024-06-01T08:00:00Z`.

### SearchTextMappingDuplicateSemanticIdErrorResponse

Returned when a KEYWORD\_GROUP search text mapping is created or updated with a semanticId that already belongs to another KEYWORD\_GROUP mapping in the same locale. Mirrors BM's SearchTextMappingDuplicateSemanticIDException.

Includes all fields of `ErrorResponse`.

*   `semanticId` (_string_) The duplicate semanticId that caused the conflict.  
    Minimum length: 1. Maximum length: 256. Example: `shoe`.

### SearchTextMappingNotFoundErrorResponse

Returned when the referenced search text mapping does not exist.

Includes all fields of `ErrorResponse`.

*   `mappingId` (_string_) The UUID of the search text mapping that was not found.  
    Minimum length: 26. Maximum length: 256. Example: `aAaAaAaAaAaAaAaAaAaAaAaAaA`.

### SearchTextMappingUpdate

Request body for partially updating a search text mapping. All fields are optional; omitted fields are left unchanged. The `keywords` and `values` arrays are wholesale replacements when provided — they are NOT merged with existing values.

*   `semanticId` (_string_) Stable identifier for `keyword_group` type mappings. Supports cascading rename across sorting rule assignments. Optional for other types.  
    Maximum length: 256. Example: `summer-synonyms`.
*   `type` (_string_) The mapping type. This is an open-set enum on the response side — additional values may be added in future MINOR releases. Note `suggestinclude`, `suggestexclude`, and `compoundword` have no underscore, matching BM's literal wire values (unlike the other type values, which are underscored).  
    Allowed values: `stopword`, `synonym`, `hypernym`, `suggestinclude`, `suggestexclude`, `compoundword`, `category_exclusion`, `common_phrase`, `stemming_exception`, `keyword_group`, `japanese_user_dictionary`. Example: `synonym`.
*   `localeId` (_string_) The locale this mapping applies to (e.g. `en-US`).  
    Minimum length: 1. Maximum length: 256. Example: `en-US`.
*   `matchMode` (_string_) Required when `type` is `common_phrase`. Ignored for other types.  
    Allowed values: `exact_match`, `last_word_match`. Example: `exact_match`.
*   `keywords` (_array of string_) Primary keyword array. Wholesale replacement when provided — not merged. Semantics depend on `type` (e.g. source terms for synonyms, terms to exclude for stopwords).  
    Items: Minimum length: 1. Maximum length: 256. Example: `sneakers`.
*   `values` (_array of string_) Secondary values array. Wholesale replacement when provided — not merged. Used for hypernym/hyponym pairings and other type-specific value lists.  
    Items: Minimum length: 1. Maximum length: 256. Example: `shoes`.

### BulkDeleteRequest

Request body for bulk-deleting search text mappings.

*   `ids` (_array of string_, required) List of mapping IDs to delete.  
    Items: Minimum length: 26. Maximum length: 256. Example: `aAaAaAaAaAaAaAaAaAaAaAaAaA`. Minimum items: 1.

### StemmingRequest

Request body for computing the stemmed form of a query for a locale.

*   `q` (_string_, required) The query text to stem.  
    Minimum length: 1. Maximum length: 256. Example: `running shoes`.
*   `localeId` (_string_, required) The locale whose stemmer should be applied.  
    Minimum length: 1. Maximum length: 256. Example: `en-US`.

### StemmingResult

The stemmed form of a query for a locale.

*   `stemmingRequest` (_string_) The original query text that was stemmed.  
    Minimum length: 1. Maximum length: 256. Example: `running shoes`.
*   `stemmingResult` (_array of string_) The stemmed terms.  
    Items: Minimum length: 1. Maximum length: 256. Example: `run shoe`.
*   `localeId` (_string_) The locale whose stemmer was applied.  
    Minimum length: 1. Maximum length: 256. Example: `en-US`.

### PaginatedResultBase

Schema defining generic pageable result. Each response schema of a resource requiring pagination should extend this schema. If you use this extend this schema directly, it needs to be defined what data is returned. Allowed names for the data field is `data`.

Includes all fields of `ResultBase`.

*   `offset` (_Offset_, required)

### BoostBuryQualifier

A condition that triggers the boost/bury rule. Specifies the qualifier type and optional value.

*   `qualifierType` (_string_, required) The type of qualifier. `global` applies to all searches; `category` and `search_term` require a `qualifierValue`.  
    Allowed values: `category`, `search_term`, `global`. Example: `search_term`.
*   `qualifierValue` (_string_) The qualifier value (category ID or search term). Required and non-blank when `qualifierType` is `category` or `search_term` (otherwise rejected with 400); omitted/absent when `qualifierType` is `global`. A rule created with `qualifiers: []` is returned by GET as a single `[{qualifierType: global}]` entry with no `qualifierValue`. If a request includes a `global` qualifier entry alongside `category` or `search_term` entries, the `global` entry is ignored.  
    Maximum length: 256. Example: `sneakers`.

### BoostBuryTarget

A product attribute condition that identifies which products to boost or bury.

*   `attributeName` (_string_, required) The name of the product attribute to match against. Must be a registered boostable attribute (see the boostable-attributes resource): a product attribute from `data`, or a ProductActiveData attribute from `activeDataAttributes` (for example `impressionsWeek`), which requires the ProductActiveData feature toggle to be enabled for the site. To target the intrinsic product type, use the literal attribute name `intrinsic.productType` with an `attributeValue` taken from `productTypeValues[].id` on `GET /boostable-attributes` (for example `set`); this requires the ProductTypeBoostAndBury feature toggle to be enabled for the site.  
    Minimum length: 1. Maximum length: 256. Example: `color`.
*   `operator` (_string_) Comparison operator applied to the target attribute.  
    Allowed values: `equals`, `not_equals`, `contains`, `starts_with`, `greater_than`, `less_than`, `is_defined`, `is_not_defined`. Default: `equals`. Example: `equals`.
*   `attributeValue` (_string_) The value to compare against. Not required for `is_defined` and `is_not_defined` operators.  
    Maximum length: 256. Example: `red`.

### BoostableAttribute

A product attribute registered per-site as eligible to be a boost/bury rule target. Registration is feature-gated and subject to a per-site quota. The composite `attributeId` collapses the BM three-segment key `(objectType, attributeType, name)` into a single URL-encodable identifier.

*   `attributeId` (_string_, required, read-only) Composite identifier in the format `{objectType}:{attributeType}:{name}` (URL-encoded when used as a path segment). Derived from the other identity fields, using this API's normalized (lower snake\_case) `objectType` value. The `attributeType` segment is `system` or `custom`, matching `isSystem`.  
    Minimum length: 1. Maximum length: 256. Example: `product:custom:color`.
*   `objectType` (_string_, required) The object type that owns the attribute. Always `product` for entries in `data`; registered ProductActiveData attributes are returned in `activeDataAttributes` instead. BM additionally accepts the case-variant value `Product`; this API normalizes to lower snake\_case only.  
    Allowed values: `product`. Example: `product`.
*   `name` (_string_, required) The attribute name.  
    Minimum length: 1. Maximum length: 256. Example: `color`.
*   `displayName` (_LocalizedDisplayName_)
*   `valueType` (_object_, read-only) The value type of the product attribute definition, using the Commerce Cloud standard `ValueType` values (BM `data_type`; BM `enum-of-string` is `enum_of_string`).  
    Example: `string`.
    
    Includes all fields of `ValueType`.
    
    Example: `string`.
    
*   `isSystem` (_boolean_, read-only) Whether this is a system attribute (read-only derived field).  
    Example: `false`.
*   `uuid` (_string_, read-only) Internal UUID of the ObjectAttributeDefinition. Read-only.  
    Minimum length: 1. Maximum length: 256. Example: `dabb523ad21e004313b7568d1e`.

### ActiveDataAttribute

A ProductActiveData attribute registered per-site as eligible to be a boost/bury rule target. Unlike product boostable attributes, entries carry no `uuid` or `objectType`. To unregister one, use the `attributeId` `product_active_data:{system|custom}:{name}` (with `system` when `isSystem` is `true`).

*   `name` (_string_, required, read-only) The ProductActiveData attribute name, used as a rule target `attributeName`.  
    Minimum length: 1. Maximum length: 256. Example: `impressionsWeek`.
*   `displayName` (_LocalizedDisplayName_)
*   `isSystem` (_boolean_, read-only) Whether this is a system attribute (read-only derived field).  
    Example: `true`.
*   `valueType` (_string_, read-only) The value type of the ProductActiveData attribute definition (BM `data_type`). A subset of the Commerce Cloud standard `ValueType` values supported for active data.  
    Allowed values: `int`, `double`, `string`, `boolean`, `date`, `datetime`, `enum_of_int`, `enum_of_string`, `set_of_int`, `set_of_double`, `set_of_string`. Example: `int`.

### ProductTypeValue

A selectable intrinsic product type value for boost/bury rule targets.

*   `id` (_string_, read-only) The value used as `attributeValue` in `intrinsic.productType` rule targets.  
    Allowed values: `standalone`, `master`, `set`, `bundle`. Example: `master`.
*   `displayName` (_string_, read-only) The human-readable label (not localized).  
    Maximum length: 256. Example: `Variation Base Product`.

### SearchTextMappingTypeInfo

A search text mapping type with its localized display name.

*   `id` (_string_) The mapping type. Note `suggestinclude`, `suggestexclude`, and `compoundword` have no underscore, matching BM's literal wire values.  
    Allowed values: `stopword`, `synonym`, `hypernym`, `suggestinclude`, `suggestexclude`, `compoundword`, `category_exclusion`, `common_phrase`, `stemming_exception`, `keyword_group`, `japanese_user_dictionary`. Example: `synonym`.
*   `displayName` (_object_) The localized display name for this mapping type, returned as a locale-keyed map. B2C Commerce API - Localization doc: [https://developer.salesforce.com/docs/commerce/commerce-api/guide/b2c-localization.html](https://developer.salesforce.com/docs/commerce/commerce-api/guide/b2c-localization.html)
    
    Additional properties: `string`.
    
    Localized string
    
    Minimum length: 1. Maximum length: 256. Example: `Localized value`.
    
    _Example_
    
    ```
    {
      "default": "Synonym",
      "en-US": "Synonym",
      "de-DE": "Synonym"
    }
    ```
    

### MatchModeInfo

A common-phrase match mode with its localized display name.

*   `id` (_string_)  
    Allowed values: `exact_match`, `last_word_match`. Example: `exact_match`.
*   `displayName` (_object_) The localized display name for this match mode, returned as a locale-keyed map. B2C Commerce API - Localization doc: [https://developer.salesforce.com/docs/commerce/commerce-api/guide/b2c-localization.html](https://developer.salesforce.com/docs/commerce/commerce-api/guide/b2c-localization.html)
    
    Additional properties: `string`.
    
    Localized string
    
    Minimum length: 1. Maximum length: 256. Example: `Localized value`.
    
    _Example_
    
    ```
    {
      "default": "Exact Match",
      "en-US": "Exact Match",
      "de-DE": "Exakte Übereinstimmung"
    }
    ```
    

### ResultBase

Schema defining generic list result. Each response schema of a resource requiring a list response should extend this schema. Additionally it needs to be defined what data is returned.

*   `limit` (_integer (int32)_, required) Maximum records to retrieve per request. The limit with its constraints (minimum, maximum, default) is defined by the request parameter `limit` of the endpoint returning this schema.  
    Example: `10`.
*   `total` (_Total_, required)

### Offset

The zero-based index of the first hit/data to include in the result.

Type: `integer (int32)`.

Default: `0`. Minimum: 0. Example: `0`.

### LocalizedDisplayName

Human-readable display name sourced from the ObjectAttributeDefinition, returned as a locale-keyed map. When no display name is defined, the attribute name is used. B2C Commerce API - Localization doc: [https://developer.salesforce.com/docs/commerce/commerce-api/guide/b2c-localization.html](https://developer.salesforce.com/docs/commerce/commerce-api/guide/b2c-localization.html)

Additional properties: `string`.

Localized string

Maximum length: 256. Example: `Localized value`.

_Example_

```
{
  "default": "Color",
  "en-US": "Color",
  "de-DE": "Farbe"
}
```

### ValueType

The type of an attribute value

Type: `string`.

Allowed values: `string`, `int`, `double`, `text`, `html`, `date`, `image`, `boolean`, `money`, `quantity`, `datetime`, `email`, `password`, `set_of_string`, `set_of_int`, `set_of_double`, `enum_of_string`, `enum_of_int`. Example: `string`.

### Total

The total number of hits that match the search's criteria. This can be greater than the number of results returned as search results are pagenated.

Type: `integer (int32)`.

Default: `0`. Minimum: 0. Example: `10`.