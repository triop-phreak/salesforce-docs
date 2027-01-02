---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14b8c31cf310fae4abec6593905a250084c8a356de6e1db90e0aaadcf6be88d2
title: Error Message
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-error-message-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-error-message-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 976a520194377a5be6211aad96655cd466e17ee927004fe4f7438a604eb8b5e6
products:
  - Revenue Cloud
---

# Error Message

Output representation of the details of records that failed with this specific error.

## JSON Example

This example shows an error message with details.


```nolang
{
  "errorMessages": [
    {
      "errorMessage": "PUR and RCE effective date ranges must have overlap for proper rating functionality",
      "errorDetails": [
        {
          "relatedObjectAPIName": "ProductUsageRule",
          "records": [
            {
              "id": "a0bxx0000004CqZAAU",
              "name": "PUR-001"
            }
          ]
        }
      ]
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorMessage`|String|Human-readable error message that describes the validation failure.|Big, 66.0|66.0|
|`errorDetails`|[Error Warning Details](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-error-warning-details-output.md)[]|Details of records that failed with this specific error.|Big, 66.0|66.0|

