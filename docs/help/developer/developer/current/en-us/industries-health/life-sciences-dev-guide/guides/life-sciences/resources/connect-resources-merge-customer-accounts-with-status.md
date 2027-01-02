---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14f11aac2155162edc8106997290eb1b9cdf8ad707a8aef1d76b6235fb4d26ab
title: Merge Customer Account with Status (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/resources/connect-resources-merge-customer-accounts-with-status.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-resources-merge-customer-accounts-with-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3580bceaf00e5a5ae8099c833cdbda7c7a59771afcfbee5860c6b57bfe0c343
products:
  - Life Sciences
---

# Merge Customer Account with Status (POST)

Merges a list of customer accounts and provides a status for each request. This API processes all valid requests and does not fail the entire operation if one request is invalid.

{% include "../../../../shared/partials/resource-disclaimers-apis.md" %}

## Resource



```nolang
/connect/life-sciences/commercial/customers/actions/merge-with-status
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/life-sciences/commercial/customers/actions/merge-with-status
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
      "winningId": "a3Lxx000000MbzxxAC",
      "winningExternalId": "a3Lxx000000MbzxxBC",
      "losingId": "001xx00001STZUxxTR",
      "losingExternalId": "001x0000007uv3AKKA"
    },
    {
      "winningId": "001x0000007cd4RBBR",
      "winningExternalId": "001x0000008ef5SCCS",
      "losingId": "001xx00001SYtgxxUI",
      "losingExternalId": "001x0000001ij7UEEU"
    }
  ],
  "overrideBlankValues": true
}
```

| Name                  | Type                                                                                                        | Description                                                                                                                                                                                                                                                                                               | Required |
| --------------------- | ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `customersToMerge`    | [MergeCustomersInputRepresentation[]](../requests/connect-requests-merge-customers-input-representation.md) | A list of customer merge requests. A maximum of 100 requests can be included in a single call.                                                                                                                                                                                                            | Required |
| `overrideBlankValues` | Boolean                                                                                                     | Specifies whether to override blank values in the Consolidated Account record with values from the Merged Account record. The default value is `false`. <br/>If set to `true`, it looks for null values in the fields of the winning account and fills them with non null values from the losing account. | Optional |

## Response Body for POST

[Merge Customer Accounts with Status Output](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/responses/connect-responses-merge-customer-account-with-status-output.md)
