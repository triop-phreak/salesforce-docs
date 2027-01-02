---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b070c2b535cb0451eb70508f46a2da1987ac57d2e56ce13dce92e19a218e650d
title: Get Rating Input (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/resources/connect-resources-insurance-design-advisor-get-rating-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-design-advisor-get-rating-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24e8983d181ed32439abea2ca5c6488d9bdba81c7b400421564f5d62b15cb83b
products:
  - Insurance
---

# Get Rating Input (POST)

Generate a sample rating input for the specified insurance product, and use the generated rating input as the request body in the Insurance Product Rating API (`/connect/insurance/product-rating`) after replacing sample values with real data.

Use this resource at design time to generate a sample rating input payload for a root insurance product. Provide a Product2 ID. The API traverses the product hierarchy, including bundles, components, and attributes, builds a fully populated sample request body suitable for `/connect/insurance/product-rating`, and returns it as a JSON string in `ratingInput`.

The generated payload includes product codes, instance keys, and attribute codes with sample values. Parse the `ratingInput` string, replace sample values with real data, and then submit the result to the product-rating API. Review `additionalDetails` for guidance about fields the sample may omit, such as `transactionType`.

When generation succeeds, `ratingInput` contains the sample payload and `errors` is empty or absent. When generation fails, `errors` lists the failures. Examples include:

-   `SF-INS-DSAV-00013` — a product ID is required. Specify a valid product ID. Returned with HTTP status 400 when `productId` is missing.
-   `SF-INS-DSAV-00014` — the specified product ID doesn’t exist or isn’t accessible. Returned with HTTP status 400.

Insufficient access, or Design Advisor not enabled for the org, returns HTTP status 403. An unexpected failure returns HTTP status 500.

## Resource


```nolang
/connect/insurance/design-advisor/get-rating-input
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/design-advisor/get-rating-input
```

## Available Version

68.0

## HTTP Methods

POST

## Request Body for POST


[Insurance Get Rating Input Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-ins-get-rating-input-input.md)

## Response Body for POST

[Insurance Get Rating Input Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-ins-get-rating-input.md)

