---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b5c56b5e5bfc93e711fa2290f04b18f8048bf36b4bfa6e0876a6a497f8a81e7
title: Merge Customer Account (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/resources/connect-resources-merge-customer-accounts.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-resources-merge-customer-accounts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f4b8325aa3d0a9d18d45f9428fd6184b252931d8fe30c9eeb5a5d6bc8818109
products:
  - Life Sciences
---

# Merge Customer Account (POST)

Merges a list of customer accounts. If any one account merge in the request fails, the entire operation is cancelled.

{% include "../../../../shared/partials/resource-disclaimers-apis.md" %}

## Resource



```nolang
/connect/life-sciences/commercial/customers/actions/merge
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/life-sciences/commercial/customers/actions/merge
```

## Available Version

65.0

## HTTP Methods

POST

## Request Body for POST



```json
{
  "customersToMerge": [
    {
      "winningId": "001x0000002kl8VFFV",
      "winningExternalId": "001x0000004op0XHHX",
      "losingId": "001x0000009gh6TDDT",
      "losingExternalId": "001x0000001ij7UEEU"
    },
    {
      "winningId": "001x0000003mn9WGGW",
      "winningExternalId": "001x0000007uv3AKKA",
      "losingId": "001x0000006st2ZJJZ",
      "losingExternalId": "001x0000005qr1YIIY"
    }
  ],
  "overrideBlankValues": true
}
```

| Name                   | Type                                                                                                          | Description                                                                                                                                                                                                                                                                                              | Required |
| ---------------------- | ------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `customers​ToMerge`    | [MergeCustomers​Input​Representation[]](../requests/connect-requests-merge-customers-input-representation.md) | A list of customer merge requests. A maximum of 100 requests can be included in a single call.                                                                                                                                                                                                           | Required |
| `override​BlankValues` | Boolean                                                                                                       | Specifies whether to override blank values in the Consolidated Account record with values from the Merged Account record. The default value is `false`. <br/>If set to `true`, it looks for null values in the fields of the winning account and fills them with non null values from the losing account | Optional |

## Response Body for POST

[Customer Accounts Merged Output](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/responses/connect-responses-merge-customer-account-output.md)
