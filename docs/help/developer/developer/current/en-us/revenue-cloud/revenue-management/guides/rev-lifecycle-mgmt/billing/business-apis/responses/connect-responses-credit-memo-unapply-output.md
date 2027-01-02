---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9f505ea8becebd9e5c344a57ad7f6e2be87251a04497a0bee6b9c5f327efee4
title: Credit Memo Unapply
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-credit-memo-unapply-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-credit-memo-unapply-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3209d705ab56bddbca7dc978513d01d59dd61f57b2e72dd0b2598fc325969970
products:
  - Revenue Cloud
---

# Credit Memo Unapply

Output representation of the details of the credit memo invoice application record with the status of the request.

## JSON Example


```nolang
{
    "errors": [],
    "id": "4sFxx00000002ppEAA",
    "success": true
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Response](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_error_response.htm)|List of errors encountered during the processing of the API request.|Big, 62.0|62.0|
|`id`|String|ID of the credit memo invoice application record.|Small, 62.0|62.0|
|`success`|Boolean|Indicates whether the credit memo is successfully unapplied (`true`) or not (`false`).|Small, 62.0|62.0|

