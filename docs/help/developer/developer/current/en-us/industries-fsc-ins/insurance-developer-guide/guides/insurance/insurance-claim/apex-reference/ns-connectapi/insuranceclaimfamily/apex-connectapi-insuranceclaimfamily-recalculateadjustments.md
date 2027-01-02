---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4bbf77a2b7992a386f5b05ebd1086a3404368312ad2b552f5b5e254895645090
title: RecalculateAdjustments(claimId, coverageId, RecalculateAdjustmentsInput)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/insuranceclaimfamily/apex-connectapi-insuranceclaimfamily-recalculateadjustments.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insuranceclaimfamily-recalculateadjustments.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfda201cc322afd78dc1a2bf121ce4d30f905972a641f754ff4995865558cceb
products:
  - Insurance
---

# RecalculateAdjustments(claimId, coverageId, RecalculateAdjustmentsInput)

Recalculate adjustments for existing payment details.

## API Version

66.0

## Requires Chatter

No

## Signature

`public static ConnectApi.CalculateAdjustmentsRepresentation RecalculateAdjustments(String claimId, String coverageId, ConnectApi.RecalculateAdjustmentsInputRep RecalculateAdjustmentsInput)`


## Parameters

**_claimId_**

- Type: String
- ID of the claim for which the adjustments must be recalculated.

**_coverageId_**

- Type: String
- ID of the claim coverage.

**_RecalculateAdjustmentsInput_**

- Type: [`ConnectApi.RecalculateAdjustmentsInputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-recalculate-adjustments.md)
- Details to recalculate the adjustments.

## Return Value

Type: [`ConnectApi.CalculateAdjustmentsRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-calculate-adjustments.md)

## Example

**Class Definition**

This is a sample Apex code to define the `RecalculateAdjustments` class before you can call it from Apex to recalculate payment adjustments.



```apex

public with sharing class RecalculateAdjustmentsCallable implements System.Callable {

    public Object call(String action, Map<String, Object> args) {
        // Retrieve the input and output maps from the arguments
        Map<String, Object> inputMap = (Map<String, Object>) args.get('input');
        Map<String, Object> outputMap = (Map<String, Object>) args.get('output');

        // Check the action type
        if (action == 'recalculateAdjustments') {
            // Retrieve the required parameters from the input map
            String claimId = (String) inputMap.get('claimId');
            String claimCoverageId = (String) inputMap.get('claimCoverageId');

            ConnectApi.RecalculateAdjustmentsInputRep recalculateAdjustmentInputRep =
                (ConnectApi.RecalculateAdjustmentsInputRep) inputMap.get('RecalculateAdjustmentsInput');

            System.debug('Start of connect API call to recalculate adjustments');
            System.debug('Claim ID: ' + claimId);
            System.debug('Claim Coverage ID: ' + claimCoverageId);

            // Initialize the output representation
            ConnectApi.CalculateAdjustmentsRepresentation reCalcAdjResponse;

            // Call the Connect API to recalculate adjustments
            try {
                // Call the Connect API resource directly
                // The endpoint is: /connect/insurance/claims/${claimId}/coverages/${coverageId}/recalculate-adjustments
                reCalcAdjResponse = ConnectApi.InsuranceClaimFamily.RecalculateAdjustments(
                    recalculateAdjustmentInputRep,
                    claimId,
                    claimCoverageId
                );

                System.debug('Recalculate adjustments completed successfully: ' + reCalcAdjResponse);

                // Put the reCalcAdjResponse in the output map
                outputMap.put('reCalcAdjResponse', reCalcAdjResponse);
                outputMap.put('isSuccess', reCalcAdjResponse.isSuccess);

                // Check if there are any errors
                if (reCalcAdjResponse.errors != null && !reCalcAdjResponse.errors.isEmpty()) {
                    outputMap.put('errors', reCalcAdjResponse.errors);
                    System.debug('Errors found: ' + reCalcAdjResponse.errors);
                }
            }
            catch (Exception e) {
                System.debug('Error while recalculating adjustments: ' + e.getMessage());
                outputMap.put('error', e.getMessage());
                outputMap.put('isSuccess', false);
            }

            return reCalcAdjResponse;
        }

        // If the action is not recognized, return null
        return null;
    }
}
```

**Usage Example**

This example shows how to call the `RecalculateAdjustmentsCallable` class from Apex and include the required input data.



```apex

RecalculateAdjustmentsCallable callable = new RecalculateAdjustmentsCallable();

// Prepare the input arguments
Map<String, Object> input = new Map<String, Object>();

// Set the required parameters
input.put('claimId', '0ZkSB0000001AVH0A2');                    // Claim ID
input.put('claimCoverageId', '0kPSB000000GHdu2AG');

// Create the input representation object
// First create a Map with the properties
Map<String, Object> recalculateAdjustmentInputMap = new Map<String, Object>();
recalculateAdjustmentInputMap.put('paymentDetailId', '0l2SB000000CLsMYAW');
recalculateAdjustmentInputMap.put('claimedAmount', 4252.35);

// Convert the Map to ConnectApi.RecalculateAdjustmentsInputRep using JSON.deserialize
String jsonString = JSON.serialize(recalculateAdjustmentInputMap);
ConnectApi.RecalculateAdjustmentsInputRep recalculateAdjustmentInputRep =
    (ConnectApi.RecalculateAdjustmentsInputRep) JSON.deserialize(jsonString, ConnectApi.RecalculateAdjustmentsInputRep.class);

input.put('RecalculateAdjustmentsInput', recalculateAdjustmentInputRep);

// Prepare the output map
Map<String, Object> output = new Map<String, Object>();

// Prepare the args map
Map<String, Object> args = new Map<String, Object>();
args.put('input', input);
args.put('output', output);

// Call the 'recalculateAdjustments' action
Object result = callable.call('recalculateAdjustments', args);

// Check the result
if (result != null) {
    System.debug('recalculateAdjustments processed successfully: ' + result);

    // Access the processed adjustment data
    ConnectApi.CalculateAdjustmentsRepresentation reCalcAdjResponse =
        (ConnectApi.CalculateAdjustmentsRepresentation) result;

    // Process the result as needed
    System.debug('recalc Adjustment response: ' + reCalcAdjResponse);

    // Check if the response was successful
    if (reCalcAdjResponse.isSuccess) {
        System.debug('recalculateAdjustment was successful');
    } else {
        System.debug('recalculateAdjustment failed');
        if (reCalcAdjResponse.errors != null) {
            System.debug('Error details: ' + reCalcAdjResponse.errors);
        }
    }
} else {
    System.debug('Error occurred: ' + output.get('error'));
}
```
