---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74352a3167fd4b4c242af140d71491748bd0bf407b1c856e363ee7a5cfc00fd4
title: ReinstatePolicy(ReinstatePolicyInput, policyId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/insurancepolicyadminfamily/apex-connectapi-insurancepolicyadminfamily-reinstatepolicy-1.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancepolicyadminfamily-reinstatepolicy-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d36b03e087f5553924b892967ca6a37b6c71968ae202f5f5a1051796d71a2ef1
products:
  - Insurance
---

# ReinstatePolicy(ReinstatePolicyInput, policyId)

Reinstate a previously canceled insurance policy.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.PolicyOutputRepresentation ReinstatePolicy(ConnectApi.ReinstatePolicyInputRepresentation ReinstatePolicyInput, String policyId)`


## Parameters

**_ReinstatePolicyInput_**

- Type: [ConnectApi.Reinstate​PolicyInput​Representation](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-reinstate-policy.md)
- Input representation for reinstating an insurance policy.

**_policyId_**

- Type: String
- ID of the insurance policy to be reinstated.

## Return Value

Type: [ConnectApi.Policy​Output​Representation](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-policy-output.md)

## Example

Here's an example of how to invoke the Reinstate Policy API by using Apex.



```apex
// Create and populate the ReinstatePolicyInputRepresentation object
ConnectApi.ReinstatePolicyInputRepresentation policyInput = new ConnectApi.ReinstatePolicyInputRepresentation();

// Populate fields for InsurancePolicyInputRepresentation
ConnectApi.InsurancePolicyInputRepresentation insurancePolicy = new ConnectApi.InsurancePolicyInputRepresentation();
insurancePolicy.policyName = 'Health Insurance Policy Reinstated';
insurancePolicy.policyNumber = 'HIPE12';

// Create the list that will hold the AdditionalFieldsMapValue wrappers.
List<ConnectApi.AdditionalFieldsMapValue> additionalFieldsValueList = new List<ConnectApi.AdditionalFieldsMapValue>();

// 1. Create the map containing the actual field data for ONE item.
Map<String, Object> dataForFirstMapValue = new Map<String, Object>();
dataForFirstMapValue.put('instanceKey', 'AutoSilver'); // Example key/value from your JSON structure
Map<String, Object> innerFieldsMap = new Map<String, Object>();
innerFieldsMap.put('Currency__c', '4456'); // Example inner field value
dataForFirstMapValue.put('fields', innerFieldsMap); // Put the inner fields map here

// 2. Create an instance of the AdditionalFieldsMapValue wrapper for this item.
ConnectApi.AdditionalFieldsMapValue firstMapValueWrapper = new ConnectApi.AdditionalFieldsMapValue();

// 3. Assign the map data (created in step 1) to the *correct property* on the wrapper instance.
firstMapValueWrapper.additionalFieldsMapValue = dataForFirstMapValue;


// 4. Add the populated wrapper instance to the list.
additionalFieldsValueList.add(firstMapValueWrapper);

// --- End of Populating the First Item ---


// --- If you need more items in the list, repeat steps 1-4 for each ---

// Assign the populated additional object to the policyInput
policyInput.additionalFields = additionalFieldsValueList;


policyInput.insurancePolicy = insurancePolicy;

// Optionally populate InsurancePolicyTransactionInputRepresentation
ConnectApi.InsurancePolicyTransactionInputRepresentation transactionRecord = new ConnectApi.InsurancePolicyTransactionInputRepresentation();
policyInput.transactionRecord = transactionRecord;

// Optionally set the effective date
// policyInput.effectiveDate = '2025-06-01';

try {
    // Call the Connect API directly
    ConnectApi.PolicyOutputRepresentation policyData =
        ConnectApi.InsurancePolicyAdminFamily.reinstatePolicy(policyInput, '0YTxx00000000MbGAI');

    // Output the policy data to the debug log
    System.debug('Policy reinstated successfully: ' + JSON.serializePretty(policyData));
} catch (Exception e) {
    // Log the error
    System.debug('Error while reinstating policy: ' + e.getMessage());
}
```
