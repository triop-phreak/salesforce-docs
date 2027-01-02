---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9f83e0b0245ebb24c589f3b1766017c8eddc84daf3a4bcc36415b6ba9730365
title: DeleteClaimCoveragePaymentDetail(claimId, coverageId, paymentDetailId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/insuranceclaimfamily/apex-connectapi-insuranceclaimfamily-deleteclaimcoveragepaymentdetail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insuranceclaimfamily-deleteclaimcoveragepaymentdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 952bdf3689e8a5e40f80aef2ae2427890684033befa28d81b35e09c587881a99
products:
  - Insurance
---

# DeleteClaimCoveragePaymentDetail(claimId, coverageId, paymentDetailId)

Delete a claim coverage payment detail record.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.DeleteClaimCoveragePaymentDetailRep DeleteClaimCoveragePaymentDetail(String claimId, String coverageId, String paymentDetailId)`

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

Type: [`ConnectApi.DeleteClaimCoveragePaymentDetailRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-delete-claim-coverage-payment-detail.md)

## Example

Use the `DeleteClaimCoveragePaymentDetailCallable` Apex class to delete an existing claim coverage payment detail record for a specified claim and coverage.

**Class Definition**



```apex

public with sharing class DeleteClaimCoveragePaymentDetailCallable implements System.Callable {

    public Object call(String action, Map<String, Object> args) {
        // Retrieve the input and output maps from the arguments
        Map<String, Object> inputMap = (Map<String, Object>) args.get('input');
        Map<String, Object> outputMap = (Map<String, Object>) args.get('output');

        // Check the action type
        if (action == 'deleteClaimCoveragePaymentDetail') {
            // Retrieve the required parameters from the input map
            String claimId = (String) inputMap.get('claimId');
            String claimCoverageId = (String) inputMap.get('claimCoverageId');
            String claimCoveragePaymentDetailId = (String) inputMap.get('claimCoveragePaymentDetailId');

            System.debug('Start of connect API call to delete claim coverage payment detail');
            System.debug('Claim ID: ' + claimId);
            System.debug('Claim Coverage ID: ' + claimCoverageId);
            System.debug('Claim Coverage Payment Detail ID: ' + claimCoveragePaymentDetailId);

            // Initialize the output representation
            ConnectApi.DeleteClaimCoveragePaymentDetailRep paymentDetailData;

            // Call the Connect API to delete claim coverage payment detail
            try {
                // Call the Connect API resource directly using the correct method signature
                // The endpoint is: /connect/insurance/claims/${claimId}/coverages/${coverageId}/payment-details/${paymentDetailId}/delete
                paymentDetailData = ConnectApi.InsuranceClaimFamily.deleteClaimCoveragePaymentDetail(
                    claimId,
                    claimCoverageId,
                    claimCoveragePaymentDetailId
                );

                System.debug('Claim coverage payment detail deleted successfully: ' + paymentDetailData);

                // Put the payment detail data in the output map
                outputMap.put('paymentDetailData', paymentDetailData);
                outputMap.put('isDeleted', paymentDetailData.isSuccess);

                // Check if there are any errors
                if (paymentDetailData.errors != null && !paymentDetailData.errors.isEmpty()) {
                    outputMap.put('errors', paymentDetailData.errors);
                    System.debug('Errors found: ' + paymentDetailData.errors);
                }
            }
            catch (Exception e) {
                System.debug('Error while deleting claim coverage payment detail: ' + e.getMessage());
                outputMap.put('error', e.getMessage());
                outputMap.put('isDeleted', false);
            }

            // Return the payment detail data
            return paymentDetailData;
        }

        // If the action is not recognized, return null
        return null;
    }
}
```

**Usage Example**



```apex

DeleteClaimCoveragePaymentDetailCallable callable = new DeleteClaimCoveragePaymentDetailCallable();
// Prepare the input arguments
Map<String, Object> input = new Map<String, Object>();
// Set the required parameters
input.put('claimId', '0ZkXK00000000010AA');                    // Claim ID
input.put('claimCoverageId', '0kPXK00000000012AA');           // Claim Coverage ID
input.put('claimCoveragePaymentDetailId', '0l2XK000000006TYAQ'); // Claim Coverage Payment Detail ID
// Prepare the output map
Map<String, Object> output = new Map<String, Object>();
// Prepare the args map
Map<String, Object> args = new Map<String, Object>();
args.put('input', input);
args.put('output', output);
// Call the 'deleteClaimCoveragePaymentDetail' action
Object result = callable.call('deleteClaimCoveragePaymentDetail', args);
// Check the result
if (result != null) {
    System.debug('Claim coverage payment detail processed successfully: ' + result);

    // Access the processed payment detail data
    ConnectApi.DeleteClaimCoveragePaymentDetailRep paymentDetailData =
        (ConnectApi.DeleteClaimCoveragePaymentDetailRep) result;

    // Process the result as needed
    System.debug('Payment Detail Data: ' + paymentDetailData);

    // Check if the payment was successful
    if (paymentDetailData.isSuccess) {
        System.debug('Deletion was successful');
    } else {
        System.debug('Deletion failed');
        if (paymentDetailData.errors != null) {
            System.debug('Error details: ' + paymentDetailData.errors);
        }
    }
} else {
    System.debug('Error occurred: ' + output.get('error'));
}

```
