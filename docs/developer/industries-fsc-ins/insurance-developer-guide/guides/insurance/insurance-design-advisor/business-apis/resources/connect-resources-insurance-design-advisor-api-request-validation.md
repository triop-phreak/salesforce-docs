---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68a21012e6af959739682a893c80835d6ffae68794b26159e24eccaf865b8631
title: Validate API Request (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/resources/connect-resources-insurance-design-advisor-api-request-validation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-design-advisor-api-request-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bce34a6c5c67aa65bb4b235568b93df0523227ee56105cca5ee94aec2a50fa50
products:
  - Insurance
---

# Validate API Request (POST)

Validate a JSON request body for the Insurance Quote or Insurance Product Rating API by checking product codes, attributes, instance keys, and required fields against the configured product model.

Use this resource at design time to pre-validate an Insurance Connect API request body before submission. Provide an API path such as `insurance/quotes` or `insurance/product-rating`, and a serialized JSON request body. The API verifies product references, hierarchy relationships, instance keys, attribute definitions, and JSON structure, and returns actionable findings for any detected issues.

Validation includes these checks:

-   Product code existence and active status
-   Parent-child hierarchy structure in `quoteLineItems` / `salesTransactionItems` and nested `childProducts`
-   Non-empty `instanceKey` arrays in `instanceKeys` entries
-   Attribute code existence and active status against registered `AttributeDefinition` records
-   JSON parse validation for the request body string

For unsupported API paths, the API returns a valid result with an informational message rather than an error. Supported paths are `insurance/quotes` and `insurance/product-rating`.

When validation succeeds, `isValid` is `true` and `results` is empty or contains only informational findings. When validation finds issues, `isValid` is `false` and `results` lists the findings. When required input is missing, `errors` can include request-level failures such as:

-   `SF-INS-DSAV-00041` — the request payload is required. Provide a valid JSON payload and API path. Returned with HTTP status 400 when `apiPath` or `requestBody` is missing.

## Resource


```nolang
/connect/insurance/design-advisor/api-request-validation
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/design-advisor/api-request-validation
```

## Available Version

68.0

## HTTP Methods

POST

## Request Body for POST


[Insurance Request Validation Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-ins-request-validation-input.md)

## Response Body for POST

[Insurance Request Validation Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-ins-request-validation.md)

