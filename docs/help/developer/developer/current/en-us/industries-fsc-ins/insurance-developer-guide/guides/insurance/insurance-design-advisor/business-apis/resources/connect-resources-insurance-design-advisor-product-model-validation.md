---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1422268a109558ca18a1eb2d0c00ba3f5f34cf2a12161c5981c6a05086aeb8db
title: Validate Product Model (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/resources/connect-resources-insurance-design-advisor-product-model-validation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-design-advisor-product-model-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2940ac64d850a1541b130d52645a925e616309280abde193fb04defaf491c64
products:
  - Insurance
---

# Validate Product Model (POST)

Validate the setup and configuration of insurance product models at design time. Provide a root product ID to check the entire product hierarchy for configuration errors that could cause failures during quoting, rating, or policy issuance.

Use this resource at design time to validate a root insurance product and every associated product in its hierarchy, including direct children, component groups, and classification-based children. The API checks configuration that would otherwise surface as runtime failures during quoting, rating, or policy issuance.

Validations include confirming that each product is active; that the product code is specified, is a single word, and is unique; that an active record type and product specification record type mapping are present; that root-level product type is Base, Bundle, or Set; that `BasedOnId` points to a valid product classification; that an active product selling model and price book entry are associated; that attribute definitions have non-blank developer names and unique codes; that extended attribute reference object and field are set together and resolve in metadata; that the root product is associated with a catalog category; and that the hierarchy has no cycles or forbidden parent-child specification-type pairings.

When every product in the hierarchy passes validation, `isValid` is `true`. When one or more products fail, `isValid` is `false` and `products` lists the related products that have configuration errors. Those per-product failures are returned in the response body with HTTP status 200. Examples include:

-   `SF-INS-DSAV-00001` — the product isn’t active.
-   `SF-INS-DSAV-00004` — the product isn’t associated with a product selling model option.
-   `SF-INS-DSAV-00011` — the product doesn’t have a price book entry.
-   `SF-INS-DSAV-00014` — the product doesn’t have a record type assigned.
-   `SF-INS-DSAV-00027` — the product hierarchy contains a circular reference.

Top-level errors are returned in `errors` when the request can’t be validated per product. A missing `productId` returns `SF-INS-DSAV-00013`. A blank, malformed, or invalid Product2 ID returns `SF-INS-DSAV-00012`. Insufficient access, or Digital Insurance not enabled for the org, returns `INSUFFICIENT_ACCESS` with HTTP status 403. An unexpected failure returns `INTERNAL_SERVER_ERROR` with HTTP status 500.

## Resource


```nolang
/connect/insurance/design-advisor/product-model-validation
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/design-advisor/product-model-validation
```

## Available Version

68.0

## HTTP Methods

POST

## Request Body for POST


[Insurance Product Model Validation Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-ins-product-model-validation-input.md)

## Response Body for POST

[Insurance Product Model Validation Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-ins-product-model-validation.md)

