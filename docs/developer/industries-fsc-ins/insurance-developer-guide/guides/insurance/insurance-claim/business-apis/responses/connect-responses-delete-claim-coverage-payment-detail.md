---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d43ef70d755afcebcc69696ac883acd26a9ac41dd99a4ada181e9e9aee904057
title: Delete Claim Coverage Payment Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/responses/connect-responses-delete-claim-coverage-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-delete-claim-coverage-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 090662aa38ad4a7d67bfced6057fb702ccfe9331f5340c75d1f1c8e67fdcc732
products:
  - Insurance
---

# Delete Claim Coverage Payment Detail

Output representation for the deleted claim coverage payment detail.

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
|`errors`|[Error Detail](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-error-details.md)[]|List of errors that are associated with the API operation.|Big, 65.0|65.0|
|`isSuccess`|Boolean|Indicates whether the operation was successful (`true`)or not (`false`).|Big, 65.0|65.0|
|`payment​DetailId`|String|ID of the claim coverage payment detail record whose status is marked as `Deleted`.|Big, 65.0|65.0|

