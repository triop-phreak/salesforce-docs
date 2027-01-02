---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b6133dad35d5b27f011b4c7d2611b80d64f05d0ac15553fcd2103cc2baa7641
title: Configuration Rule Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/responses/connect-responses-config-rule-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-config-rule-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d337ea85817ee3341e09c576d7be5d448eabeba90094f4b32693792aef748eb3
products:
  - Revenue Cloud
---

# Configuration Rule Response

Output representation of the details of the configuration rule response.

## JSON Example


```nolang
{
  "errors": [],
  "messageRules": [
    {
      "message": "You have a 128GB LRDIMM QLI",
      "messageType": "error",
      "primaryRecordId": "0Q0VW000000z8yN0AQ"
    },
    {
      "message": "You have a 16GB RDIMM QLI",
      "messageType": "warning",
      "primaryRecordId": "0Q0VW000000z8yN0AQ"
    },
    {
      "message": "You have a 32GB RDIMM QLI",
      "messageType": "info",
      "primaryRecordId": "0Q0VW000000z8yN0AQ"
    },
    {
      "message": "128GB LRDIMM disables 16GB RDIMM",
      "messageType": "info",
      "primaryRecordId": "0Q0VW000000z8yN0AQ"
    },
    {
      "message": "Additional API disables Additional API Gov",
      "messageType": "info",
      "primaryRecordId": "0Q0VW000000z8yN0AQ"
    },
    {
      "message": "Disable All other API Products",
      "messageType": "info",
      "primaryRecordId": "0Q0VW000000z8yN0AQ"
    },
    {
      "message": "32GB RDIMM disables 128GB LRDIMM",
      "messageType": "info",
      "primaryRecordId": "0Q0VW000000z8yN0AQ"
    },
    {
      "message": "API Access Requests AEH disables Additional API Prod",
      "messageType": "info",
      "primaryRecordId": "0Q0VW000000z8yN0AQ"
    }
  ],
  "productRecommendationRules": [
    {
      "message": "32GB RDIMM recommends 16GB RDIMM",
      "productIds": [
        "01tVW000003l7uaYAA"
      ],
      "recordType": "Type",
      "referenceId": "0Q0VW000000z8yN0AQ"
    },
    {
      "message": "32GB RDIMM recommends 64GB RDIMM",
      "productIds": [
        "01tVW000003l7v6YAA"
      ],
      "recordType": "Type",
      "referenceId": "0Q0VW000000z8yN0AQ"
    }
  ],
  "success": true,
  "transactionContextId": "0000000r25tq18g00291775730228818e689c3c5756e409fb3f886f68937ab13",
  "visibilityRules": [
    {
      "message": "128GB LRDIMM disables 16GB RDIMM",
      "productIds": [
        "01tVW000003l7uaYAA"
      ],
      "scope": "virtual",
      "target": "product",
      "type": "disable"
    },
    {
      "message": "Additional API disables Additional API Gov",
      "productIds": [
        "01tVW000003l7tzYAA"
      ],
      "scope": "virtual",
      "target": "product",
      "type": "disable"
    },
    {
      "message": "Disable All other API Products",
      "productIds": [
        "01tVW000003l7u0YAA",
        "01tVW000003l7u1YAA"
      ],
      "scope": "virtual",
      "target": "product",
      "type": "disable"
    },
    {
      "message": "32GB RDIMM disables 128GB LRDIMM",
      "productIds": [
        "01tVW000003l7v5YAA"
      ],
      "scope": "virtual",
      "target": "product",
      "type": "disable"
    },
    {
      "message": "API Access Requests AEH disables Additional API Prod",
      "productIds": [
        "01tVW000003l7u1YAA"
      ],
      "scope": "virtual",
      "target": "product",
      "type": "disable"
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Config Rule Errors](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-config-rule-errors-output.md)[]|List of error messages from the configuration rule evaluation, if any.|Small, 67.0|67.0|
|`message​Rules`|[Message Rules](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-message-rules-output.md)[]|List of message rules that were evaluated during configuration.|Small, 67.0|67.0|
|`product​Recommendation​Rules`|[Product Recommendation Rules](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-recommendation-rules-output.md)[]|List of product recommendation rules that were evaluated during configuration.|Small, 67.0|67.0|
|`success`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|Small, 67.0|67.0|
|`transaction​ContextId`|String|ID of the transaction context for this configuration rule evaluation.|Small, 67.0|67.0|
|`visibility​Rules`|[Visibility Rules](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-visibility-rules-output.md)[]|List of visibility rules that were evaluated during configuration.|Small, 67.0|67.0|

-   **[Configuration Rule Errors](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-config-rule-errors-output.md)**  


    Output representation of the error details, if applicable, when you run config rules.

-   **[Message Rules](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-message-rules-output.md)**  


    Output representation of the details of the message rules.

-   **[Product Recommendation Rules](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-recommendation-rules-output.md)**  


    Output representation of the details of the product recommendation rules.

-   **[Visibility Rules](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-visibility-rules-output.md)**  


    Output representation of the details of the visibility rules.


