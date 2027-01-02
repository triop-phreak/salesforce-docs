---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5ca904b7f6d29f33a937e8e7d4b6cd85b93530cb85901cec3a1f090950052f3
title: Refund Credit Memo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-refund-credit-memo-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-refund-credit-memo-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 327d645dcb95ab8db37574df960cd91f6320dbee837581a316d10d34936f5263
products:
  - Revenue Cloud
---

# Refund Credit Memo

Output representation for the process refund against a credit memo API.

## JSON Example


```nolang
{
  "applications": [
    {
      "applicationId": "0CMxx0000000001AAA",
      "appliedToId": "0PMxx0000000001AAA"
    }
  ],
  "errors": [],
  "refundId": "0Rfxx0000000001AAA",
  "success": true
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`applications`|[Refund Application](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-refund-application-output.md)[]|Application records created by the refund. One `CreditMemoRefund` record for a top-level credit memo, or one `CreditMemoLineRefund` record per applied line for a line-level credit memo.|Big, 68.0|68.0|
|`errors`|[Refund Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-refund-error-output.md)[]|Details of the errors if the API request was unsuccessful.|Big, 68.0|68.0|
|`refund​Id`|String|ID of the created record.|Big, 68.0|68.0|
|`success`|Boolean|Indicates whether the refund was successfully initiated (`true`) or not (`false`).|Big, 68.0|68.0|

-   **[Refund Application](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-refund-application-output.md)**  


    Output representation of a single refund application record created by the refund against a credit memo API.

-   **[Refund Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-refund-error-output.md)**  


    Output representation of an error that occurred during a refund against a credit memo.


