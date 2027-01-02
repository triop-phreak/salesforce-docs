---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d51157fead274f8aecc17c21c21f011bc431c32d05ae42574020fd190f1b0fbf
title: bulkEndorseInsurancePolicy(insurancePolicyBulkInput)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/apex-reference/ns-connectapi/insurancebrokeragefamily/apex-connectapi-insurancebrokeragefamily-bulkendorseinsurancepolicy-1.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancebrokeragefamily-bulkendorseinsurancepolicy-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1e23e8f51136f35958e2147b09ac7945f1d5b2d9d481537e640df2f098f5ef1
products:
  - Insurance
---

# bulkEndorseInsurancePolicy(insurancePolicyBulkInput)

Endorse policies in bulk for the specified insurance policy IDs.

## API Version

67.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsurancePolicyBulkOutputRepresentation bulkEndorseInsurancePolicy(ConnectApi.InsurancePolicyBulkInputRepresentation insurancePolicyBulkInput)`


## Parameters

**_insurancePolicyBulkInput_**

- Type: [`ConnectApi.InsurancePolicyBulkInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-insurance-policy-bulk.md)
- Input representation of the request to endorse policies in bulk. The JSON input includes a field value map of insurance policy fields and a list of insurance policy IDs to endorse.

## Return Value

Type: [ConnectApi.InsurancePolicyBulkOutputRepresentation](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-policy-bulk-output.md)

## Usage

Use this method to endorse insurance policies in bulk. The JSON input includes a field value map of insurance policy fields and a list of insurance policy IDs. After the request is successfully sent to the message queue, policies are endorsed asynchronously, and you receive either a success or failure notification after the completion of the request.

## Example

The Apex example shows how to use the `ConnectApi.InsuranceBrokerageFamily.bulkEndorseInsurancePolicy()` method to endorse multiple insurance policies in bulk.

**Class Definition**

This Apex example shows how to endorse multiple policies in bulk.



```apex
global class BulkEndorseConnectDriver {

    global static void callBulkEndorseConnectAPI() {
        Map<String, Object> input = new Map<String, Object>();

        ConnectApi.InsurancePolicyBulkInputRepresentation bulkInput = new ConnectApi.InsurancePolicyBulkInputRepresentation();

        List<String> policyIds = new List<String>{
            '0YTxx000000001dGAA',
            '0YTxx000000002dGAA',
            '0YTxx000000003dGAA'
        };
        bulkInput.insurancePolicyIds = policyIds;

        input.put('bulkInput', bulkInput);

        Map<String, Object> output = new Map<String, Object>();
        Map<String, Object> args = new Map<String, Object>();
        args.put('input', input);
        args.put('output', output);

        BulkEndorseTestConnectAPI callable = new BulkEndorseTestConnectAPI();
        Object result = callable.call('bulkEndorse', args);

        ConnectApi.InsurancePolicyBulkOutputRepresentation bulkData =
            (ConnectApi.InsurancePolicyBulkOutputRepresentation) result;
        System.debug('Bulk Endorse Data: ' + JSON.serializePretty(bulkData));

        if (output.containsKey('error')) {
            System.debug('Error: ' + output.get('error'));
        }
    }
}
```

**Usage Example**

Use the `BulkEndorseTestConnectAPI` class to execute the `bulkEndorse` action and process the result.



```apex
public class BulkEndorseTestConnectAPI implements System.Callable {

    public Object call(String action, Map<String, Object> args) {
        Map<String, Object> inputMap = (Map<String, Object>) args.get('input');
        Map<String, Object> outputMap = (Map<String, Object>) args.get('output');

        if (action == 'bulkEndorse') {
            ConnectApi.InsurancePolicyBulkInputRepresentation bulkInput =
                (ConnectApi.InsurancePolicyBulkInputRepresentation) inputMap.get('bulkInput');
            System.debug('Start of Connect API call to bulk endorse policies');

            ConnectApi.InsurancePolicyBulkOutputRepresentation bulkData;
            try {
                bulkData = ConnectApi.InsuranceBrokerageFamily.bulkEndorseInsurancePolicy(bulkInput);
                System.debug('Policies bulk endorsed successfully: ' + bulkData);
                outputMap.put('bulkData', bulkData);
            } catch (Exception e) {
                System.debug('Error while bulk endorsing policies: ' + e.getMessage());
                outputMap.put('error', e.getMessage());
            }
            return bulkData;
        }

        return null;
    }
}

// Execute
BulkEndorseConnectDriver.callBulkEndorseConnectAPI();
```
