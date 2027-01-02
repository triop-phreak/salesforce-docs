---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29d7560dbcc78a1661449977bbca732316be7c46d6a8fa222bc54e61e062bbc4
title: renewInsurancePolicy(insurancePolicyProcessInput, policyId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/apex-reference/ns-connectapi/insurancebrokeragefamily/apex-connectapi-insurancebrokeragefamily-renewinsurancepolicy-1.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancebrokeragefamily-renewinsurancepolicy-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 917dad006f9171db1d7a683981da5f325da03b0898520caf73002c56a6809c29
products:
  - Insurance
---

# renewInsurancePolicy(insurancePolicyProcessInput, policyId)

Renew policy for the specified insurance policy ID.

## API Version

63.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsurancePolicyProcessOutputRepresentation renewInsurancePolicy(ConnectApi.InsurancePolicyRenewInputRepresentation insurancePolicyProcessInput, String policyId)`


## Parameters

**_insurancePolicyProcessInput_**

- Type: [`ConnectApi.InsurancePolicyRenewInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-insurance-policy-renew.md)
- Input representation details of the request to renew an insurance policy.

**_policyId_**

- Type: String
- ID of the insurance policy that's to be renewed.

## Return Value

Type: [`ConnectApi.InsurancePolicyProcessOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-policy-process-output.md)

## Usage

The Insurance Policy Renewal API takes a JSON input that contains the insurance policy ID that must be renewed along with the `fieldValueMap` details. The API submits the request to a queue, creates a policy, along with child records by using the context definition selected in setup. The service also overrides the `fieldValueMap` in the new policy for the policy ID passed in the request. Users receive success and failure notifications on request completion.

Keep these considerations in mind when you use this method.

- The `RenewedFromPolicyId` value of the new policy is set to the current policy ID and `IsRenewedPolicy` field of the new policy is set to `true`.
- The `fieldValueMap` expects the keys to be API name and is case-sensitive.

## Example

The Apex example shows how to use the `ConnectApi.InsuranceBrokerageFamily.renewInsurancePolicy()` method to reinstate a previously canceled insurance policy.

**Class Definition**

This Apex example shows how to renew an insurance policy.



```apex
global class RenewConnectDriver {

    global static void callRenewConnectAPI() {
        Map<String, Object> input = new Map<String, Object>();
        input.put('policyId', '0YTxx000000001dGAA');

        ConnectApi.InsurancePolicyRenewInputRepresentation policyInput = new ConnectApi.InsurancePolicyRenewInputRepresentation();
        Map<String, Object> fields = new Map<String, Object>();
        fields.put('Name', 'Test Apex Renew');
        policyInput.fieldValueMap = fields;
        policyInput.sameCarrier = true;

        input.put('policyInput', policyInput);

        Map<String, Object> output = new Map<String, Object>();
        Map<String, Object> args = new Map<String, Object>();
        args.put('input', input);
        args.put('output', output);

        RenewTestConnectAPI callable = new RenewTestConnectAPI();
        Object result = callable.call('renew', args);

        ConnectApi.InsurancePolicyProcessOutputRepresentation policyData =
            (ConnectApi.InsurancePolicyProcessOutputRepresentation) result;
        System.debug('Renew Policy Data: ' + JSON.serializePretty(policyData));

        if (output.containsKey('error')) {
            System.debug('Error: ' + output.get('error'));
        }
    }
}
```

**Usage Example**

Use the `RenewTestConnectAPI` class to execute the `renew` action and process the result.



```apex
public class RenewTestConnectAPI implements System.Callable {

    public Object call(String action, Map<String, Object> args) {
        Map<String, Object> inputMap = (Map<String, Object>) args.get('input');
        Map<String, Object> outputMap = (Map<String, Object>) args.get('output');

        if (action == 'renew') {
            ConnectApi.InsurancePolicyRenewInputRepresentation policyInput =
                (ConnectApi.InsurancePolicyRenewInputRepresentation) inputMap.get('policyInput');
            String policyId = (String) inputMap.get('policyId');
            System.debug('Start of Connect API call to renew policy: ' + policyId);

            ConnectApi.InsurancePolicyProcessOutputRepresentation policyData;
            try {
                policyData = ConnectApi.InsuranceBrokerageFamily.renewInsurancePolicy(policyInput, policyId);
                System.debug('Policy renewed successfully: ' + policyData);
                outputMap.put('policyData', policyData);
            } catch (Exception e) {
                System.debug('Error while renewing policy: ' + e.getMessage());
                outputMap.put('error', e.getMessage());
            }
            return policyData;
        }

        return null;
    }
}

// Execute
RenewConnectDriver.callRenewConnectAPI();
```
