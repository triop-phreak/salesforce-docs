---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdac6a335aada27f71e4cefb5b0d25e85d00c5aacff7b7ad4128a3796c140d14
title: CreatePolicyLimits(policyId, CreatePolicyLimitsInput)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/insuranceclaimfamily/apex-connectapi-insuranceclaimfamily-createpolicylimits.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insuranceclaimfamily-createpolicylimits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02f37a3f3b72641c0cc65bdfb768809579a5b1ef225655dcb51d69b55aea8eda
products:
  - Insurance
---

# CreatePolicyLimits(policyId, CreatePolicyLimitsInput)

insurance policy limit records for the specified policy based on the defined attributes and coverages of the insurance policy.

## Version

64.0

## Requires

No

## Signature

`public static ConnectApi.CreatePolicyLimitsRepresentation CreatePolicyLimits(String policyId, ConnectApi.CreatePolicyLimitsInputRepresentation CreatePolicyLimitsInput)`

## Parameters

**_policyId_**

- Type: String
- of the policy to generate limits for.

**_CreatePolicyLimitsInput_**

- Type: [`ConnectApi.CreatePolicyLimitsInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-create-policy-limits.md)
- that specifies the attribute scopes for which the policy limit records be created.

## Return Value

Type: [`ConnectApi.CreatePolicyLimitsRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-create-policy-limits.md)

## Example

This Apex example shows how to call the `CreatePolicyLimits` method to automatically generate limit tracking records that are associated with a given policy ID.

**Class Definition**



```apex

public with sharing class CreatePolicyLimitsCallable implements System.Callable {

    public Object call(String action, Map<String, Object> args) {
        // Retrieve the input and output maps from the arguments
        Map<String, Object> inputMap = (Map<String, Object>) args.get('input');
        Map<String, Object> outputMap = (Map<String, Object>) args.get('output');

        // Check the action type
        if (action == 'createPolicyLimits') {
            // Retrieve the policy ID from the input map
            String policyId = (String) inputMap.get('policyId');

            System.debug('Start of connect API call to create policy limits');
            System.debug('Policy ID: ' + policyId);

            // Initialize the output representation
            ConnectApi.CreatePolicyLimitsRepresentation policyLimitsData;

            // Call the Connect API to create policy limits
            try {
                // Call the Connect API resource directly using the correct method signature
                policyLimitsData = ConnectApi.InsuranceClaimFamily.createPolicyLimits(policyId);

                System.debug('Policy limits created successfully: ' + policyLimitsData);

                // Put the policy limits data in the output map
                outputMap.put('policyLimitsData', policyLimitsData);
            }
            catch (Exception e) {
                System.debug('Error while creating policy limits: ' + e.getMessage());
                outputMap.put('error', e.getMessage());
            }

            // Return the policy limits data
            return policyLimitsData;
        }

        // If the action is not recognized, return null
        return null;
    }
}
```

**Usage Example**



```apex

CreatePolicyLimitsCallable callable = new CreatePolicyLimitsCallable();

// Prepare the input arguments
Map<String, Object> input = new Map<String, Object>();

// Set the policy ID (required)
input.put('policyId', '0YTxx000000001LGAQ');

// Prepare the output map
Map<String, Object> output = new Map<String, Object>();

// Prepare the args map
Map<String, Object> args = new Map<String, Object>();
args.put('input', input);
args.put('output', output);

// Call the 'createPolicyLimits' action
Object result = callable.call('createPolicyLimits', args);

// Check the result
if (result != null) {
    System.debug('Policy limits created successfully: ' + result);

    // Access the created policy limits data
    ConnectApi.CreatePolicyLimitsRepresentation policyLimitsData =
        (ConnectApi.CreatePolicyLimitsRepresentation) result;

    // Process the result as needed
    System.debug('Policy Limits Data: ' + policyLimitsData);

    // Access the generated policy limit IDs
    if (policyLimitsData.policyLimitIds != null) {
        System.debug('Generated Policy Limit IDs: ' + policyLimitsData.policyLimitIds);
        System.debug('Number of limits generated: ' + policyLimitsData.policyLimitIds.size());
    }
} else {
    System.debug('Error occurred: ' + output.get('error'));
}

```
