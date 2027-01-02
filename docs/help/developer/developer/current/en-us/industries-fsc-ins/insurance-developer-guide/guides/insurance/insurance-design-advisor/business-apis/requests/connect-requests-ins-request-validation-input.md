---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f5e7ec8c6f36e84ea9d26a5450bbea50c57f43598265d4603501dece1bf205f
title: Insurance Request Validation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/requests/connect-requests-ins-request-validation-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-ins-request-validation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff078dbde56b1d466ca68b0c0df08450954e4f455767be80d3ea92d7299272bf
products:
  - Insurance
---

# Insurance Request Validation Input

Input representation that specifies the insurance Connect API path and serialized JSON request body to validate against the product model.

## JSON Example


```nolang
{
  "apiPath": "insurance/quotes",
  "requestBody": "{\"quoteLineItems\":[{\"productCode\":\"AUTO_POLICY\",\"attributes\":[{\"attributeCode\":\"DRIVER_AGE\",\"value\":\"25\"},{\"attributeCode\":\"INVALID_ATTR\",\"value\":\"X\"}],\"childProducts\":[{\"productCode\":\"COLLISION_COVERAGE\"}]}]}"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`apiPath`|String|Path of the insurance Connect API request to validate. Supported values are `insurance/quotes` and `insurance/product-rating`. Requests for unsupported API paths return a valid response with an informational message.|Required|68.0|
|`requestBody`|String|Serialized JSON string to validate. The API parses the data and checks product codes, attributes, hierarchy, and instance keys against the org’s product model. The string must be valid JSON.|Required|68.0|

