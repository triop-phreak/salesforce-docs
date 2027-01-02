---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdcea70e23f4a7cf26da9f93a4cd6995f051132a569b8a3a68bcb49877a445b5
title: Warning Message
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-warning-message-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-warning-message-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 539cc10cf3ef8badd6d68d47b58627d2ef9faec0c15e2ac512d1d703b90b994b
products:
  - Revenue Cloud
---

# Warning Message

Output representation of the details of records that triggered this specific warning.

## JSON Example

This example shows a warning message with details.


```nolang
{
  "warningMessages": [
    {
      "warningMessage": "PUR and RCE date ranges could be optimized for better performance",
      "warningDetails": [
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
|`warningMessage`|String|Human-readable warning message that describes the validation concern.|Big, 66.0|66.0|
|`warningDetails`|[Error Warning Details](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-error-warning-details-output.md)[]|Details of records that triggered this specific warning.|Big, 66.0|66.0|

