---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d034e7fb10c24dfc26ccd875a6da8431f2d9cd63f5e9cb09888bc0dcd6104896
title: Refund Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-refund-error-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-refund-error-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5925db463797f153e82a2806c5fc42f533bb0dd9cd30a14223e8cae397f8d174
products:
  - Revenue Cloud
---

# Refund Error

Output representation of an error that occurred during a refund against a credit memo.

## JSON Example


```nolang
{
  "errorCode": "AMOUNT_EXCEEDS_BALANCE",
  "message": "The refund amount exceeds the remaining balance on the credit memo."
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error​Code`|String|Code that represents the error, for example `INVALID_CREDIT_MEMO`, `AMOUNT_EXCEEDS_BALANCE`, or `CREDIT_MEMO_LOCKED`.|Big, 68.0|68.0|
|`message`|String|Message that states the reason for the error.|Big, 68.0|68.0|

