---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 369f13c9baf4151ebf087efa9af29f3c7a4f2007f16d540f2f88625be5643748
title: Insurance Product Comparison Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-insurance-product-comparison-input.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-insurance-product-comparison-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: abbd5dd221e5dd336676ec57f87ca30415021fb6e197ef78ef2c660aec60f9f4
products:
  - Health
---

# Insurance Product Comparison Input

The request payload containing the insurance products to compare.

## JSON example


```nolang

{
  "productIds": [
    "01txx0000006i2mAAA",
    "01txx0000006i2bAAA",
    "01txx0000006i2VAAQ",
    "01txx0000006i2aAAA"
  ]
}
```

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`product​Ids`|String[]|List of Salesforce IDs for the insurance products to compare.|

