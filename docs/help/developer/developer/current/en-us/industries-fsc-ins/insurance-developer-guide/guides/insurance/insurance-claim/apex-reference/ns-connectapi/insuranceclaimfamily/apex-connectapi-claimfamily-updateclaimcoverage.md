---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5f57e266d4b8f60c76f7e1087fbd12870bd18867176cf4c818ae303f0e42da7
title: UpdateClaimCoverage(claimId, coverageId, UpdateClaimCoverageInput)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/insuranceclaimfamily/apex-connectapi-claimfamily-updateclaimcoverage.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-claimfamily-updateclaimcoverage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da7bd7e06adfcd09e65b7f9aa8240f77f333f18521d4d42c3b9286c52ec560d9
products:
  - Insurance
---

# UpdateClaimCoverage(claimId, coverageId, UpdateClaimCoverageInput)

Update the details of a specific coverage in a claim.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.ClaimCoverageRepresentation UpdateClaimCoverage(String claimId, String coverageId, ConnectApi.UpdateClaimCoverageInputRepresentation UpdateClaimCoverageInput)`

## Parameters

**_claimId_**

- Type: String
- ID of the claim.

**_coverageId_**

- Type: String
- ID of the claim coverage to update.

**_UpdateClaimCoverageInput_**

- Type: [`ConnectApi.UpdateClaimCoverageInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-update-claim-coverage.md)
- Details of the claim coverage.

## Return Value

Type: [`ConnectApi.ClaimCoverageRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-claim-coverage.md)

## Example

The Apex example shows how to use the `ConnectApi.InsuranceClaimFamily.UpdateClaimCoverage()` method to update a claim coverage for an existing claim.

**Class Definition**



```apex

public with sharing class UpdateClaimCoverageCallable implements System.Callable {


   public Object call(String action, Map<String, Object> args) {
       // Retrieve the input and output maps from the arguments
       Map<String, Object> inputMap = (Map<String, Object>) args.get('input');
       Map<String, Object> outputMap = (Map<String, Object>) args.get('output');


       // Check the action type
       if (action == 'updateClaimCoverage') {
           // Retrieve the coverage input data from the input map
           ConnectApi.UpdateClaimCoverageInputRepresentation coverageInput = (ConnectApi.UpdateClaimCoverageInputRepresentation) inputMap.get('coverageInput');
           System.debug('Start of connect API call to update claim coverage');


           // Initialize the coverage output representation
           ConnectApi.ClaimCoverageRepresentation coverageData;


           // Call the Connect API to update the claim coverage
           try {
               coverageData = ConnectApi.ClaimFamily.updateClaimCoverage('0Zkxx00000000JNCAY', '0kPxx00000000RREAY', coverageInput);
               System.debug('Claim coverage updated successfully: ' + coverageData);


               // Put the coverage data in the output map
               outputMap.put('coverageData', coverageData);
           }
           catch (Exception e) {
               System.debug('Error while updating claim coverage: ' + e.getMessage());
               outputMap.put('error', e.getMessage());
           }


           // Return the coverage data
           return coverageData;
       }


       // If the action is not recognized, return null
       return null;
   }
}

```

**Usage Example**

This example shows how to call the class and include the required input data.



```nolang
UpdateClaimCoverageCallable
```



```apex
UpdateClaimCoverageCallable callable = new UpdateClaimCoverageCallable();


// Prepare the input arguments
Map<String, Object> input = new Map<String, Object>();


// Create and populate the UpdateClaimCoverageInputRepresentation object
ConnectApi.UpdateClaimCoverageInputRepresentation coverageInput = new ConnectApi.UpdateClaimCoverageInputRepresentation();


// Set optional fields for update
coverageInput.lossReserveAmount = 30000.00;
coverageInput.expenseReserveAmount = 3000.00;


// Set additional fields
Map<String, Object> additionalFields = new Map<String, Object>();
additionalFields.put('Description', 'Updated coverage for vehicle damage claim');
coverageInput.additionalFields = additionalFields;


// Add the coverageInput to the input map
input.put('coverageInput', coverageInput);


// Prepare the output map
Map<String, Object> output = new Map<String, Object>();


// Prepare the args map
Map<String, Object> args = new Map<String, Object>();
args.put('input', input);
args.put('output', output);


// Call the 'updateClaimCoverage' action
Object result = callable.call('updateClaimCoverage', args);


// Retrieve the coverage data from the result
ConnectApi.ClaimCoverageRepresentation coverageData = (ConnectApi.ClaimCoverageRepresentation) result;


// Output the coverage data to the debug log
System.debug('Updated Coverage Data: ' + JSON.serializePretty(coverageData));


// Check for errors in the output map
       if (output.containsKey('error')) {
       System.debug('Error: ' + output.get('error'));
       }
```
