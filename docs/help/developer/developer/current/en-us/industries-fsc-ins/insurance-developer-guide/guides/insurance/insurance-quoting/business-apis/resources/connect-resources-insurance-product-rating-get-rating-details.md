---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c94401bf0d9a6a617cb378f4d5d849bf0be0bdd86bb4113441b3a7037d0d6e0
title: Insurance Product Rating Details (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/resources/connect-resources-insurance-product-rating-get-rating-details.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-product-rating-get-rating-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2cea533917860871ed7fdde41653220f335a5884790456135df7f9bf243c5ba6
products:
  - Insurance
---

# Insurance Product Rating Details (POST)

Generate rating input details from a list of Product IDs, and use the generated rating input as the request body for the Insurance Product Rating API to evaluate product pricing.

This API retrieves product catalog information and constructs a hierarchical rating input structure based on product relationships. It generates product-specific attributes that's formatted specifically for the [Insurance Product Rating API](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_product_rating.htm).

## Resource


```nolang
/connect/insurance/product-rating/get-rating-input
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/product-rating/get-rating-input
```

## Available Version

66.0

## HTTP Methods

POST

## Request Body for POST


[Product Rating Request Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-get-rating-details-input.md)

## Response Body for POST

[Product Rating Details Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-get-rating-details-output.md)

