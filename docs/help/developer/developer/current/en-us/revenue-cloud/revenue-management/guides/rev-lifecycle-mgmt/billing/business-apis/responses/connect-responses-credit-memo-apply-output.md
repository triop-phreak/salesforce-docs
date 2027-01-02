---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc6554847f539b1784f1b784341a0ec79d6b10cd284da140b7784360e64932d8
title: Credit Memo Apply
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-credit-memo-apply-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-credit-memo-apply-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32ffa403a2f0bd3e9b2e16e6440b2787c575e8c1c176bd08654a955072c42495
products:
  - Revenue Cloud
---

# Credit Memo Apply

Output representation of the list of applied credit memo results.

## JSON Example


```nolang
  "applyCreditResults" : [ {
    "appliedToId" : "3ttxx000000003FAAQ",
    "errors" : null,
    "id" : "4sFxx00000002ppEAA",
    "success" : true
  }, {
    "appliedToId" : "3ttxx0000000001AAA",
    "errors" : null,
    "id" : "4sFxx00000002pqEAA",
    "success" : true
  } ]
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`appliedToId`|String|ID of the invoice record that the credit is applied to.|Big, 62.0|62.0|
|`errors`|[Error Response](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_error_response.htm)|List of errors encountered during the processing of the API request.|Big, 62.0|62.0|
|`id`|String|ID of the credit memo invoice application.|Big, 62.0|62.0|
|`success`|Boolean|Indicates whether the credit memo is successfully applied (`true`) or not (`false`).|Big, 62.0|62.0|

