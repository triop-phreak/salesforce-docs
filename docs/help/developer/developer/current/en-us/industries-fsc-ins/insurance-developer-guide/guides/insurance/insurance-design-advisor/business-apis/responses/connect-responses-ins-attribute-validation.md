---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5432600fec79c3b5a258915f06dab26070dc3f02f036858107d0b740f3e9d6e
title: Insurance Attribute Validation Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/responses/connect-responses-ins-attribute-validation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-attribute-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79f55a62ee1d198b4cd74123422356c365c8c03e18308e7574f6c7ac711ebaee
products:
  - Insurance
---

# Insurance Attribute Validation Response

Output representation of the per-attribute validation results. Each result reports whether the attribute definition exists and is active, and includes resolution guidance when it isn’t.

## JSON Example


```nolang
{
  "isValid": false,
  "attributes": [
    {
      "attributeId": "0QPxx0000004CAAQ",
      "isValid": true
    },
    {
      "attributeCode": "Make",
      "isValid": true
    },
    {
      "attributeName": "Vehicle_Model",
      "isValid": false,
      "instructions": [
        {
          "code": "SF-INS-DSAV-00031",
          "message": "The specified attribute exists but is not active."
        }
      ]
    },
    {
      "attributeCode": "NonExistentCode",
      "isValid": false,
      "instructions": [
        {
          "code": "SF-INS-DSAV-00030",
          "message": "The specified attribute was not found."
        }
      ]
    },
    {
      "isValid": false,
      "instructions": [
        {
          "code": "SF-INS-DSAV-00032",
          "message": "At least one of attributeId, attributeCode, or attributeName must be provided."
        }
      ]
    }
  ],
  "errors": []
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`attributes`|[Insurance Attribute Validation Result](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-attribute-validation-result.md)[]|Validation result for each attribute lookup, in the same order as the request. Each result includes the identifiers from the request and reports whether that attribute definition is valid.|Big, 68.0|68.0|
|`errors`|[Insurance Design Advisor Error Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-design-advisor-error-response.md)[]|Top-level errors that occurred before per-attribute validation runs, such as a missing request body, an empty lookup list, insufficient access, or an unexpected server error. This list is empty when validation runs for each lookup. Per-attribute failures are returned in `attributes`, not in this list.|Big, 68.0|68.0|
|`isValid`|Boolean|Indicates whether every attribute lookup is valid (`true`) or not (`false`). This value is `true` when every per-attribute result is valid, and `false` when any result is invalid.|Big, 68.0|68.0|

