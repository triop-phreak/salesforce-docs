---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86f8809638267b0843f82a512098a652234a5450580fddbd683cea073359825d
title: cancelInsurancePolicy(insurancePolicyCancelInput, policyId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/apex-reference/ns-connectapi/insurancebrokeragefamily/apex-connectapi-insurancebrokeragefamily-cancelinsurancepolicy-1.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancebrokeragefamily-cancelinsurancepolicy-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1099a1fbcfccf34a9c17961f76b270b5fce01cdb3054cdfe7338928d8fdeae13
products:
  - Insurance
---

# cancelInsurancePolicy(insurancePolicyCancelInput, policyId)

Cancel a specific insurance policy by providing the cancellation details and the policy ID.

## API Version

67.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsurancePolicyCancellationRepresentation cancelInsurancePolicy(ConnectApi.InsurancePolicyCancellationInputRepresentation insurancePolicyCancelInput, String policyId)`


## Parameters

**_insurancePolicyCancelInput_**

- Type: [`ConnectApi.InsurancePolicyCancellation​InputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-insurance-policy-cancellation.md)
- Input representation containing the cancellation effective date, reason, and target status for the canceled policy.

**_policyId_**

- Type: String
- ID of the insurance policy to cancel.

## Return Value

Type: [ConnectApi.InsurancePolicyCancellationRepresentation](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-policy-cancellation.md)

## Usage

Use this method to cancel a specific insurance policy. Provide the cancellation effective date, reason, and target status in the input representation, along with the ID of the policy to cancel. The policy is canceled synchronously, and the response includes the transaction ID, impacted policy versions, and any errors.

## Example

The Apex example shows how to use the `ConnectApi.InsuranceBrokerageFamily.cancelInsurancePolicy()` method to cancel a specific insurance policy.

**Class Definition**

This Apex example shows how to cancel an insurance policy.



```apex
global class CancelConnectDriver {

    global static void callCancelConnectAPI() {
        Map<String, Object> input = new Map<String, Object>();
        input.put('policyId', '0YTxx000000001dGAA');

        ConnectApi.InsurancePolicyCancellationInputRepresentation cancelInput = new ConnectApi.InsurancePolicyCancellationInputRepresentation();
        cancelInput.cancellationEffectiveDate = '2026-07-01';
        cancelInput.status = 'Cancelled';
        cancelInput.cancellationReason = 'Customer Request';

        input.put('policyInput', cancelInput);

        Map<String, Object> output = new Map<String, Object>();
        Map<String, Object> args = new Map<String, Object>();
        args.put('input', input);
        args.put('output', output);

        CancelTestConnectAPI callable = new CancelTestConnectAPI();
        Object result = callable.call('cancel', args);

        ConnectApi.InsurancePolicyCancellationRepresentation policyData =
            (ConnectApi.InsurancePolicyCancellationRepresentation) result;
        System.debug('Cancel Policy Data: ' + JSON.serializePretty(policyData));

        if (output.containsKey('error')) {
            System.debug('Error: ' + output.get('error'));
        }
    }
}
```

**Usage Example**

Use the `CancelTestConnectAPI` class to execute the `cancel` action and process the result.



```apex
public class CancelTestConnectAPI implements System.Callable {

    public Object call(String action, Map<String, Object> args) {
        Map<String, Object> inputMap = (Map<String, Object>) args.get('input');
        Map<String, Object> outputMap = (Map<String, Object>) args.get('output');

        if (action == 'cancel') {
            ConnectApi.InsurancePolicyCancellationInputRepresentation cancelInput =
                (ConnectApi.InsurancePolicyCancellationInputRepresentation) inputMap.get('policyInput');
            String policyId = (String) inputMap.get('policyId');
            System.debug('Start of Connect API call to cancel policy: ' + policyId);

            ConnectApi.InsurancePolicyCancellationRepresentation policyData;
            try {
                policyData = ConnectApi.InsuranceBrokerageFamily.cancelInsurancePolicy(cancelInput, policyId);
                System.debug('Policy cancelled successfully: ' + policyData);
                outputMap.put('policyData', policyData);
            } catch (Exception e) {
                System.debug('Error while cancelling policy: ' + e.getMessage());
                outputMap.put('error', e.getMessage());
            }
            return policyData;
        }

        return null;
    }
}

// Execute
CancelConnectDriver.callCancelConnectAPI();
```
