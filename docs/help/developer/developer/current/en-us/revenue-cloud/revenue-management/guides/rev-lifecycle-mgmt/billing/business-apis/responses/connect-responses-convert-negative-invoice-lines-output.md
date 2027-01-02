---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c64e1248084a4a66546b71aefc930ac3807bd4244e7bfb89960e5b8dee3dbb7
title: Convert Negative Invoice Lines
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-convert-negative-invoice-lines-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-convert-negative-invoice-lines-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 180301b88de6eff89e39c30fe449b43d21ae2703e1bc51be36506a9afd6bf1e8
products:
  - Revenue Cloud
---

# Convert Negative Invoice Lines

Output representation of the details of the created memo along with the status of the request.

## JSON Example


```nolang
  {
  "id": "50gxx000000g0WwAAI",
  "success": true,
  "errors": []
  }
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Response](https://developer.salesforce.com/docs/atlas.en-us.252.0.chatterapi.meta/chatterapi/connect_responses_error_response.htm)|List of errors encountered during the processing of the API request.|Big, 62.0|62.0|
|`id`|String|ID of the credit memo that’s created after the conversion of the negative invoice lines.|Small, 62.0|62.0|
|`success`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|Small, 62.0|62.0|

