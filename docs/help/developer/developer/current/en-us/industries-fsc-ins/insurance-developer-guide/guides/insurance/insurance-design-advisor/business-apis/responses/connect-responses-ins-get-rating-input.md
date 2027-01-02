---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90e42d757235d71907e039b87e874a610d3255d33b95117ff21f94f2ad563b19
title: Insurance Get Rating Input Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/responses/connect-responses-ins-get-rating-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-get-rating-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67fe5104abfe23d7f9e150f10ecb8a8239826964411bbd3049defee67c72aeb2
products:
  - Insurance
---

# Insurance Get Rating Input Response

Output representation that contains the generated sample rating input payload as a JSON string, or errors if generation fails.

## JSON Example


```nolang
{
  "ratingInput": "{\"quoteLineItems\":[{\"productCode\":\"AUTO_POLICY\",\"instanceKey\":\"a1b2c3d4-e5f6\",\"attributes\":[{\"attributeCode\":\"DRIVER_AGE\",\"value\":\"\"},{\"attributeCode\":\"VEHICLE_MAKE\",\"value\":\"\"},{\"attributeCode\":\"VEHICLE_YEAR\",\"value\":\"\"}],\"childProducts\":[{\"productCode\":\"COLLISION_COVERAGE\",\"instanceKey\":\"f7g8h9i0-j1k2\",\"attributes\":[{\"attributeCode\":\"DEDUCTIBLE_AMOUNT\",\"value\":\"\"}]},{\"productCode\":\"LIABILITY_COVERAGE\",\"instanceKey\":\"l3m4n5o6-p7q8\",\"attributes\":[{\"attributeCode\":\"COVERAGE_LIMIT\",\"value\":\"\"}]}]}],\"instanceKeys\":[{\"instanceKey\":[\"a1b2c3d4-e5f6\",\"f7g8h9i0-j1k2\",\"l3m4n5o6-p7q8\"]}]}",
  "additionalDetails": "The sample omits transactionType. Supply a TransactionProcessingType developer name configured in the org before you send the payload to the rating API.",
  "errors": []
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`additionalDetails`|String|Advisory note about using the sample payload. For example, the sample can omit `transactionType`, which you must supply (a `TransactionProcessingType` developer name configured in the org) before you send the payload to the rating API; otherwise the quote-level pricing procedure doesn’t resolve.|Big, 68.0|68.0|
|`errors`|[Insurance Design Advisor Error Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-design-advisor-error-response.md)[]|List of errors encountered during rating input generation. Empty or absent when the API operation has no error. Each item provides an error code and a message.|Big, 68.0|68.0|
|`ratingInput`|String|Serialized JSON string containing a complete sample rating request body to use with the `insurance/product-rating` API. The JSON string includes product hierarchy, product codes, instance keys, and attribute codes with sample values. Parse this string before you submit it to the rating API, and replace sample values with real data.|Big, 68.0|68.0|

