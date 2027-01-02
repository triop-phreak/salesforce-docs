---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85f3a338715d2fb5965d055da36f0f65c35b8fabe6e58f0e1d5cf564ec20ab58
title: bulkRenewInsurancePolicy(insurancePolicyBulkInput)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/apex-reference/ns-connectapi/insurancebrokeragefamily/apex-connectapi-insurancebrokeragefamily-bulkrenewinsurancepolicy-1.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancebrokeragefamily-bulkrenewinsurancepolicy-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bca528fb5ff1fce9dff7635ec14f4f81305e79272f9fda697072b7e434e7e78c
products:
  - Insurance
---

# bulkRenewInsurancePolicy(insurancePolicyBulkInput)

Renew policies in bulk for the specified Insurance Policy IDs.

## API Version

64.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsurancePolicyBulkOutputRepresentation bulkRenewInsurancePolicy(ConnectApi.InsurancePolicyBulkRenewInputRepresentation insurancePolicyBulkInput)`


## Parameters

**_insurancePolicyBulkInput_**

- Type: [`ConnectApi.InsurancePolicyBulkRenewInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-insurance-policy-bulk-renew.md)
- Input representation of the request to renew insurance policies in bulk.

## Return Value

Type: [`ConnectApi.InsurancePolicyBulkOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-policy-bulk-output.md)

## Usage

Insurance Policy Bulk Renewal API takes a JSON input that contains a list of insurance policy IDs that must be renewed along with the `fieldValueMap` details. The API submits the request to a queue, creates policies, along with child records by using the context definition selected in setup. The service also overrides the `fieldValueMap` in the new policy for each policy ID passed in the request. Users receive success and failure notifications on completion.

Keep these considerations in mind when you use this method.

- The `RenewedFromPolicyId` value of the new policy is set to the current policy ID and `IsRenewedPolicy` field of the new policy is set to `true`.
- The name of the new policy is a copy of {ExistingName}.
- The `fieldValueMap` expects the keys to be API name and is case-sensitive.

## Example

The Apex example shows how to use the `ConnectApi.InsuranceBrokerageFamily.bulkRenewInsurancePolicy()` method to renew multiple insurance policies in bulk.

**Class Definition**

This Apex example shows how to renew multiple policies in bulk.



```apex
global class BulkRenewConnectDriver {

    global static void callBulkRenewConnectAPI() {
        Map<String, Object> input = new Map<String, Object>();

        ConnectApi.InsurancePolicyBulkInputRepresentation bulkInput = new ConnectApi.InsurancePolicyBulkInputRepresentation();

        List<String> policyIds = new List<String>{
            '0YTxx000000001dGAA',
            '0YTxx000000002dGAA',
            '0YTxx000000003dGAA'
        };
        bulkInput.insurancePolicyIds = policyIds;

        Map<String, Object> fields = new Map<String, Object>();
        fields.put('Name', 'Bulk Renewed Policy');
        bulkInput.fieldValueMap = fields;

        input.put('bulkInput', bulkInput);

        Map<String, Object> output = new Map<String, Object>();
        Map<String, Object> args = new Map<String, Object>();
        args.put('input', input);
        args.put('output', output);

        BulkRenewTestConnectAPI callable = new BulkRenewTestConnectAPI();
        Object result = callable.call('bulkRenew', args);

        ConnectApi.InsurancePolicyBulkOutputRepresentation bulkData =
            (ConnectApi.InsurancePolicyBulkOutputRepresentation) result;
        System.debug('Bulk Renew Data: ' + JSON.serializePretty(bulkData));

        if (output.containsKey('error')) {
            System.debug('Error: ' + output.get('error'));
        }
    }
}
```

**Usage Example**

Use the `BulkRenewTestConnectAPI` class to execute the `bulkRenew` action and process the result.



```apex
public class BulkRenewTestConnectAPI implements System.Callable {

    public Object call(String action, Map<String, Object> args) {
        Map<String, Object> inputMap = (Map<String, Object>) args.get('input');
        Map<String, Object> outputMap = (Map<String, Object>) args.get('output');

        if (action == 'bulkRenew') {
            ConnectApi.InsurancePolicyBulkInputRepresentation bulkInput =
                (ConnectApi.InsurancePolicyBulkInputRepresentation) inputMap.get('bulkInput');
            System.debug('Start of Connect API call to bulk renew policies');

            ConnectApi.InsurancePolicyBulkOutputRepresentation bulkData;
            try {
                bulkData = ConnectApi.InsuranceBrokerageFamily.bulkRenewInsurancePolicy(bulkInput);
                System.debug('Policies bulk renewed successfully: ' + bulkData);
                outputMap.put('bulkData', bulkData);
            } catch (Exception e) {
                System.debug('Error while bulk renewing policies: ' + e.getMessage());
                outputMap.put('error', e.getMessage());
            }
            return bulkData;
        }

        return null;
    }
}

// Execute
BulkRenewConnectDriver.callBulkRenewConnectAPI();
```
