---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b223a7c3e6b60f710cddfcb84f21328b19eda48784e54e00af1885c9abe1a123
title: CancelClaimCoveragePaymentDetail(claimId, coverageId, paymentDetailId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/insuranceclaimfamily/apex-connectapi-insuranceclaimfamily-cancelclaimcoveragepaymentdetail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insuranceclaimfamily-cancelclaimcoveragepaymentdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f15908f000a3d53e2437b6bc519e069a9a719f7ce8329501f8127d33c995af1
products:
  - Insurance
---

# CancelClaimCoveragePaymentDetail(claimId, coverageId, paymentDetailId)

Cancel payment for a claim coverage payment detail record.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.CancelClaimCoveragePaymentDetailRep CancelClaimCoveragePaymentDetail(String claimId, String coverageId, String paymentDetailId)`

## Parameters

**_claimId_**

- Type: String
- ID of the claim.

**_coverageId_**

- Type: String
- ID of the claim coverage record.

**_paymentDetailId_**

- Type: String
- ID of the claim coverage payment detail record.

## Return Value

Type: [`ConnectApi.CancelClaimCoveragePaymentDetailRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-cancel-claim-coverage-payment-detail.md)

## Example

Use this Apex sample to cancel a claim coverage payment detail record using the Cancel Claim Coverage Payment Detail API. This example shows how to invoke the Connect API method `ConnectApi.InsuranceClaimFamily.CancelClaimCoveragePaymentDetail()` and handle success and error responses in Apex.

**Class Definition**

This Apex example shows how to cancel a specific claim coverage payment detail for a given claim and coverage.



```apex

public with sharing class CancelClaimCoveragePaymentDetailCallable implements System.Callable {

    public Object call(String action, Map<String, Object> args) {
        // Retrieve the input and output maps from the arguments
        Map<String, Object> inputMap = (Map<String, Object>) args.get('input');
        Map<String, Object> outputMap = (Map<String, Object>) args.get('output');

        // Check the action type
        if (action == 'cancelClaimCoveragePaymentDetail') {
            // Retrieve the required parameters from the input map
            String claimId = (String) inputMap.get('claimId');
            String claimCoverageId = (String) inputMap.get('claimCoverageId');
            String claimCoveragePaymentDetailId = (String) inputMap.get('claimCoveragePaymentDetailId');

            System.debug('Start of connect API call to cancel claim coverage payment detail');
            System.debug('Claim ID: ' + claimId);
            System.debug('Claim Coverage ID: ' + claimCoverageId);
            System.debug('Claim Coverage Payment Detail ID: ' + claimCoveragePaymentDetailId);

            // Initialize the output representation
            ConnectApi.CancelClaimCoveragePaymentDetailRep paymentDetailData;

            try {
                // Call the Connect API resource using the correct method signature
                // Endpoint: /connect/insurance/claims/{claimId}/coverages/{coverageId}/payment-details/{paymentDetailId}/cancelPayment
                paymentDetailData = ConnectApi.InsuranceClaimFamily.cancelClaimCoveragePaymentDetail(
                    claimId,
                    claimCoverageId,
                    claimCoveragePaymentDetailId
                );

                System.debug('Claim coverage payment detail cancelled successfully: ' + paymentDetailData);

                // Add results to output map
                outputMap.put('paymentDetailData', paymentDetailData);
                outputMap.put('isCancelled', paymentDetailData.isSuccess);

                // Handle errors if present
                if (paymentDetailData.errors != null && !paymentDetailData.errors.isEmpty()) {
                    outputMap.put('errors', paymentDetailData.errors);
                    System.debug('Errors found: ' + paymentDetailData.errors);
                }
            } catch (Exception e) {
                System.debug('Error while canceling claim coverage payment detail: ' + e.getMessage());
                outputMap.put('error', e.getMessage());
                outputMap.put('isCancelled', false);
            }

            return paymentDetailData;
        }

        // Return null if the action is unrecognized
        return null;
    }
}

```

**Usage Example**

Use the `CancelClaimCoveragePaymentDetailCallable` class to execute the `cancelClaimCoveragePaymentDetail` action and process the result.



```apex

CancelClaimCoveragePaymentDetailCallable callable = new CancelClaimCoveragePaymentDetailCallable();

// Prepare the input arguments
Map<String, Object> input = new Map<String, Object>();
input.put('claimId', '0ZkXK00000000010AA');                    // Claim ID
input.put('claimCoverageId', '0kPXK00000000012AA');             // Claim Coverage ID
input.put('claimCoveragePaymentDetailId', '0l2XK000000006TYAQ'); // Claim Coverage Payment Detail ID

// Prepare output and argument maps
Map<String, Object> output = new Map<String, Object>();
Map<String, Object> args = new Map<String, Object>();
args.put('input', input);
args.put('output', output);

// Call the 'cancelClaimCoveragePaymentDetail' action
Object result = callable.call('cancelClaimCoveragePaymentDetail', args);

// Check the result
if (result != null) {
    System.debug('Claim coverage payment detail processed successfully: ' + result);

    // Access the processed payment detail data
    ConnectApi.CancelClaimCoveragePaymentDetailRep paymentDetailData =
        (ConnectApi.CancelClaimCoveragePaymentDetailRep) result;

    // Process the result
    System.debug('Payment Detail Data: ' + paymentDetailData);

    if (paymentDetailData.isSuccess) {
        System.debug('Cancellation was successful');
    } else {
        System.debug('Cancellation failed');
        if (paymentDetailData.errors != null) {
            System.debug('Error details: ' + paymentDetailData.errors);
        }
    }
} else {
    System.debug('Error occurred: ' + output.get('error'));
}

```
