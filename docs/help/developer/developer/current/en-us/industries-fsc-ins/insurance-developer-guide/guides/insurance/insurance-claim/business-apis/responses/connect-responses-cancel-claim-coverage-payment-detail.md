---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4ce19fa1704963e58c81244dacc1e786caff04dfe1b415f7cc73e3eb676fed1
title: Cancel Claim Coverage Payment Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/responses/connect-responses-cancel-claim-coverage-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-cancel-claim-coverage-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 729ca75a9cce07da3dd10bb9f0ed4418b3ccb4f9e2e6c9108e61af5695971af0
products:
  - Insurance
---

# Cancel Claim Coverage Payment Detail

Output representation for the canceled claim coverage payment detail.

## JSON Example


```nolang
{
  "isSuccess": true,
  "paymentDetailId": "0l2xx000000003gEAA",
  "errors": []
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Detail []](connect-responses-error-details.md)|Details of the errors that are associated with the API request.|Big, 65.0|65.0|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|Big, 65.0|65.0|
|`paymentDetailId`|String|ID of the claim coverage payment detail for which the payment is canceled.|Big, 65.0|65.0|

