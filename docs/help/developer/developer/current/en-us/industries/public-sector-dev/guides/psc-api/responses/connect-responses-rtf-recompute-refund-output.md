---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8cf19cc0a5f0d9723bff93c0af77c31e4eccd8caed2eb646747696b4157f8139
title: Regulatory Transaction Fee Recompute Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-rtf-recompute-refund-output.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-rtf-recompute-refund-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b1a65be5b082796d1430693cd42b712c92e5dc3876f83190e35f6461ea446b1
products:
  - Public Sector
---

# Regulatory Transaction Fee Recompute Output

Output representation of the Regulatory Transaction Fee recompute or refund response.

## JSON Example


```nolang
{
  "message": "Refund was completed.",
  "newInvoiceId": "3ttxx0000000DYLAA2",
  "newRegulatoryTrxnFeeId": "0kxxx00000008GvAAI",
  "refundStatus": "FULL REFUND",
  "refundedAmount": 5.1,
  "regulatoryTrxnFeeId": "0kxxx00000008DhAAI"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`message`|String|A status message indicating the success or failure of the operation.|Small, 66.0|66.0|
|`newInvoiceId`|String|The ID of the new invoice created for the adjustment amount.|Small, 66.0|66.0|
|`newRegulatoryTrxnFeeId`|String|The ID of the new Regulatory Transaction Fee record created due to the adjustment.|Small, 66.0|66.0|
|`refundStatus`|String|The status of the refund process (for example, FULL REFUND, PARTIAL REFUND, or REFUND ERROR).|Small, 66.0|66.0|
|`refundedAmount`|Double|The final amount that was refunded to the user.|Small, 66.0|66.0|
|`regulatoryTrxnFeeId`|String|The ID of the existing Regulatory Transaction Fee that was adjusted.|Small, 66.0|66.0|

