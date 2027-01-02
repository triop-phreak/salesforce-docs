---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: abfc9d83684866926a2e736997803f12e215ebb679d3c1db66fe29cd6e153bbb
title: Claim Payment Detail Custom Flow Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/responses/connect-responses-payment-detail-custom-flow-actions.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-payment-detail-custom-flow-actions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84b87f8d4573e1bb23eb6a3535daaffe27102d68f113c5cdd4cd665dc5b5f916
products:
  - Insurance
---

# Claim Payment Detail Custom Flow Action

Output representation of the custom flow actions configured for claim coverage payment detail statuses, and whether the current user can run each flow.

## JSON Example


```nolang
{
  "isSuccess": true,
  "flowActions": [
    {
      "flowId": "2aFxx0000000001AAA",
      "apiName": "Cancel_Payment_Flow",
      "label": "Cancel Payment",
      "canRun": true
    },
    {
      "flowId": "2aFxx0000000002AAA",
      "canRun": false
    }
  ],
  "errors": []
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Detail](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-error-details.md)[]|List of errors, including error codes and messages. Empty when the operation succeeds.|Big, 68.0|68.0|
|`flowActions`|[Claim Payment Detail Custom Flow Action Item](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-custom-flow-action.md)[]|List of custom flow actions configured for claim coverage payment detail statuses.|Big, 68.0|68.0|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|Big, 68.0|68.0|
