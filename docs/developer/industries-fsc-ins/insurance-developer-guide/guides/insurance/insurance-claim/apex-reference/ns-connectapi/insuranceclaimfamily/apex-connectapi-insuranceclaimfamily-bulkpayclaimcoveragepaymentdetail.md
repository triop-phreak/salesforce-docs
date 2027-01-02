---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc7578d0b0ef8a794a8813764a008c81ebaad29bbc966a2ce7580f2665501867
title: BulkPayClaimCoveragePaymentDetail(BulkPayClaimCoveragePaymentDetailInput)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/insuranceclaimfamily/apex-connectapi-insuranceclaimfamily-bulkpayclaimcoveragepaymentdetail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insuranceclaimfamily-bulkpayclaimcoveragepaymentdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26bc12571b63260fb743f854e11fb89ccd380ae8f5b05e45d01276c81a355c08
products:
  - Insurance
---

# BulkPayClaimCoveragePaymentDetail(BulkPayClaimCoveragePaymentDetailInput)

Process bulk payments for claim coverage payment detail records.

## API Version

67.0

## Requires Chatter

No

## Signature

`public static ConnectApi.BulkPayClaimCoveragePaymentDetailRep BulkPayClaimCoveragePaymentDetail(ConnectApi.BulkPayClaimCvrPaymentDetailInputRep BulkPayClaimCoveragePaymentDetailInput)`

## Parameters

**_BulkPayClaimCoveragePaymentDetailInput_**

- Type: [`ConnectApi.BulkPayClaimCvrPaymentDetailInputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-bulk-pay-claim-cvr-payment-detail.md)
- Input representation to process bulk payments for the claim coverage payment detail records.

## Return Value

Type: [`ConnectApi.BulkPayClaimCoveragePaymentDetailRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-bulk-pay-claim-coverage-payment-detail.md)

## Example

This is an example to invoke the Calculate Adjustments API by using Apex.



```apex
ConnectApi.BulkPayClaimCvrPaymentDetailInputRep bulkPayInput =
    new ConnectApi.BulkPayClaimCvrPaymentDetailInputRep();
bulkPayInput.recordIds = new List<String>{
    '0l2kSG0000000WXl0AM',
    '0l2SG0000000WX20AM'
};
bulkPayInput.options = new ConnectApi.BulkPayClaimCvrPaymentDetailOptionsInputRep();
bulkPayInput.options.shouldCheckFinancialAuthority = true;
bulkPayInput.options.shouldVerifyReserveLimit = true;

ConnectApi.BulkPayClaimCoveragePaymentDetailRep result =
    ConnectApi.InsuranceClaimFamily.BulkPayClaimCoveragePaymentDetail(bulkPayInput);

System.debug('isSuccess: ' + result.isSuccess);
System.debug('requestId: ' + result.requestId);
if (result.errors != null && !result.errors.isEmpty()) {
    System.debug('errors: ' + result.errors);
}
```
