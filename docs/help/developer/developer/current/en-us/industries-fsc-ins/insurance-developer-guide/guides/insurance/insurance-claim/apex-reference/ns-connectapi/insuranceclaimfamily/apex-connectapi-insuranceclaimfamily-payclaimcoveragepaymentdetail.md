---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 288c01996200ad1602aa098ab06ac7a5a39feed204bb1b3d615fa44e82af0c8f
title: PayClaimCoveragePaymentDetail(claimId, coverageId, paymentDetailId, PayClaimCoveragePaymentDetailInput)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/insuranceclaimfamily/apex-connectapi-insuranceclaimfamily-payclaimcoveragepaymentdetail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insuranceclaimfamily-payclaimcoveragepaymentdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f0009c5cbe29a252a5b2a18be2b4a6960bff12737e119b8851b9aa496a7c0d6
products:
  - Insurance
---

# PayClaimCoveragePaymentDetail(claimId, coverageId, paymentDetailId, PayClaimCoveragePaymentDetailInput)

Process payment for a specific claim coverage payment detail record.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.PayClaimCoveragePaymentDetailRep PayClaimCoveragePaymentDetail(String claimId, String coverageId, String paymentDetailId, ConnectApi.PayClaimCoveragePaymentDetailInputRepresentation PayClaimCoveragePaymentDetailInput)`

## Parameters

**_claimId_**

- Type: String
- ID of the claim.

**_coverageId_**

- Type: String
- ID of the claim coverage.

**_paymentDetailId_**

- Type: String
- ID of the claim coverage payment detail to process.

**_PayClaimCoveragePaymentDetailInput_**

- Type: [`ConnectApi.PayClaimCoveragePaymentDetailInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-pay-claim-coverage-payment-detail.md)
- Optional toggles that control which pre-payment checks run.

## Return Value

Type: [`ConnectApi.PayClaimCoveragePaymentDetailRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-pay-claim-coverage-payment-detail.md)

## Example

Use the `PayClaimCoveragePaymentDetailCallable` Apex class to trigger payment for a claim coverage payment detail record in an insurance claim. This class serves as an Apex wrapper for the Connect API endpoint: `/connect/insurance/claims/{claimId}/coverages/{coverageId}/payment-details/{paymentDetailId}/pay`. You can use this method to automate payment operations directly from Apex.

**Class Definition**



```apex

public with sharing class PayClaimCoveragePaymentDetailCallable implements System.Callable {

    public Object call(String action, Map<String, Object> args) {
        // Retrieve the input and output maps from the arguments
        Map<String, Object> inputMap = (Map<String, Object>) args.get('input');
        Map<String, Object> outputMap = (Map<String, Object>) args.get('output');

        // Check the action type
        if (action == 'payClaimCoveragePaymentDetail') {
            // Retrieve the required parameters from the input map
            String claimId = (String) inputMap.get('claimId');
            String claimCoverageId = (String) inputMap.get('claimCoverageId');
            String claimCoveragePaymentDetailId = (String) inputMap.get('claimCoveragePaymentDetailId');

            System.debug('Start of connect API call to pay claim coverage payment detail');
            System.debug('Claim ID: ' + claimId);
            System.debug('Claim Coverage ID: ' + claimCoverageId);
            System.debug('Claim Coverage Payment Detail ID: ' + claimCoveragePaymentDetailId);

            // Initialize the input representation and optional pre-payment checks
            ConnectApi.PayClaimCoveragePaymentDetailInputRepresentation payInput =
                new ConnectApi.PayClaimCoveragePaymentDetailInputRepresentation();
            payInput.options = new ConnectApi.PayClaimCoveragePaymentDetailOptionsInputRep();
            payInput.options.shouldCheckFinancialAuthority = true;
            payInput.options.shouldVerifyReserveLimit = true;

            // Initialize the output representation
            ConnectApi.PayClaimCoveragePaymentDetailRep paymentDetailData;

            // Call the Connect API to pay claim coverage payment detail
            try {
                // Call the Connect API resource directly using the correct method signature
                // The endpoint is: /connect/insurance/claims/${claimId}/coverages/${coverageId}/payment-details/${paymentDetailId}/pay
                paymentDetailData = ConnectApi.InsuranceClaimFamily.payClaimCoveragePaymentDetail(
                    claimId,
                    claimCoverageId,
                    claimCoveragePaymentDetailId,
                    payInput
                );

                System.debug('Claim coverage payment detail paid successfully: ' + paymentDetailData);

                // Put the payment detail data in the output map
                outputMap.put('paymentDetailData', paymentDetailData);
                outputMap.put('isPaid', paymentDetailData.isSuccess);

                // Check if there are any errors
                if (paymentDetailData.errors != null && !paymentDetailData.errors.isEmpty()) {
                    outputMap.put('errors', paymentDetailData.errors);
                    System.debug('Errors found: ' + paymentDetailData.errors);
                }
            }
            catch (Exception e) {
                System.debug('Error while paying claim coverage payment detail: ' + e.getMessage());
                outputMap.put('error', e.getMessage());
                outputMap.put('isPaid', false);
            }

            // Return the payment detail data
            return paymentDetailData;
        }

        // If the action is not recognized, return null
        return null;
    }
}
// Usage Example:
PayClaimCoveragePaymentDetailCallable callable = new PayClaimCoveragePaymentDetailCallable();
// Prepare the input arguments
Map<String, Object> input = new Map<String, Object>();
// Set the required parameters
input.put('claimId', '0Zkxx000000002ZCAQ');                    // Claim ID
input.put('claimCoverageId', '0kPxx000000000cEAA');           // Claim Coverage ID
input.put('claimCoveragePaymentDetailId', '0l2xx000000002cAAA'); // Claim Coverage Payment Detail ID
// Prepare the output map
Map<String, Object> output = new Map<String, Object>();
// Prepare the args map
Map<String, Object> args = new Map<String, Object>();
args.put('input', input);
args.put('output', output);
// Call the 'payClaimCoveragePaymentDetail' action
Object result = callable.call('payClaimCoveragePaymentDetail', args);
// Check the result
if (result != null) {
    System.debug('Claim coverage payment detail processed successfully: ' + result);

    // Access the processed payment detail data
    ConnectApi.PayClaimCoveragePaymentDetailRep paymentDetailData =
        (ConnectApi.PayClaimCoveragePaymentDetailRep) result;

    // Process the result as needed
    System.debug('Payment Detail Data: ' + paymentDetailData);

    // Check if the payment was successful
    if (paymentDetailData.isSuccess) {
        System.debug('Payment was successful');
    } else {
        System.debug('Payment failed');
        if (paymentDetailData.errors != null) {
            System.debug('Error details: ' + paymentDetailData.errors);
        }
    }
} else {
    System.debug('Error occurred: ' + output.get('error'));
}

```

**Usage Example**



```apex

PayClaimCoveragePaymentDetailCallable callable = new PayClaimCoveragePaymentDetailCallable();
// Prepare the input arguments
Map<String, Object> input = new Map<String, Object>();
// Set the required parameters
input.put('claimId', '0Zkxx000000002ZCAQ');                    // Claim ID
input.put('claimCoverageId', '0kPxx000000000cEAA');           // Claim Coverage ID
input.put('claimCoveragePaymentDetailId', '0l2xx000000002cAAA'); // Claim Coverage Payment Detail ID
// Prepare the output map
Map<String, Object> output = new Map<String, Object>();
// Prepare the args map
Map<String, Object> args = new Map<String, Object>();
args.put('input', input);
args.put('output', output);
// Call the 'payClaimCoveragePaymentDetail' action
Object result = callable.call('payClaimCoveragePaymentDetail', args);
// Check the result
if (result != null) {
    System.debug('Claim coverage payment detail processed successfully: ' + result);

    // Access the processed payment detail data
    ConnectApi.PayClaimCoveragePaymentDetailRep paymentDetailData =
        (ConnectApi.PayClaimCoveragePaymentDetailRep) result;

    // Process the result as needed
    System.debug('Payment Detail Data: ' + paymentDetailData);

    // Check if the payment was successful
    if (paymentDetailData.isSuccess) {
        System.debug('Payment was successful');
    } else {
        System.debug('Payment failed');
        if (paymentDetailData.errors != null) {
            System.debug('Error details: ' + paymentDetailData.errors);
        }
    }
} else {
    System.debug('Error occurred: ' + output.get('error'));
}

```
