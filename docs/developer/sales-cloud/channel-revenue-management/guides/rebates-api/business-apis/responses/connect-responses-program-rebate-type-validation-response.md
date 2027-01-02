---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da67dc913bb85396ca4c57e6680cd9dda5c4e2b39b458b9baf7e7fb21b72cc4d
title: Program Rebate Type Validation Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/business-apis/responses/connect-responses-program-rebate-type-validation-response.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/connect-responses-program-rebate-type-validation-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a895780c7ce45ba69161d0be4c7ab25c7d445caada05b3ef044729167f3ccc68
products:
  - Sales Cloud
---

# Program Rebate Type Validation Response

The result of validating a program rebate type. It includes validation status, messages, and any identified configuration issues.

## JSON Example

```nolang
{
    "isSuccess": true,
    "errors": [],
    "isValid": false,
    "results": ["{ResourceName} defined in eligibity criteria is not available in the data sources in DPE definition : {DPE definition name}"]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Program Rebate Type Validation Error Response](https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/connect-responses-program-rebate-type-validation-error-response.md)[]|Collection of errors found during validation.|Big, 65.0|65.0|
|`isSuccess`|Boolean|Indicates whether the program rebate type validation was successful.|Big, 65.0|65.0|
|`isValid`|Boolean|Indicates the status of the program rebate type setup based on validation rules.|Big, 65.0|65.0|
|`results`|[Program Rebate Type Validation Results Response](https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/connect-responses-program-rebate-type-validation-results-response.md)[]|Collection of setup-related validation errors.|Big, 65.0|65.0|

