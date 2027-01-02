---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35026e590d09497f82840c0fd1160c952f251e3a244c3146299701e45e773638
title: bulkReinstateInsurancePolicy(insurancePolicyBulkFieldMapInput)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/apex-reference/ns-connectapi/insurancebrokeragefamily/apex-connectapi-insurancebrokeragefamily-bulkreinstateinsurancepolicy-1.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancebrokeragefamily-bulkreinstateinsurancepolicy-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac36793f9521bc3ff1dc93b282af23dfc130f589bb730349313061a1d922b7c3
products:
  - Insurance
---

# bulkReinstateInsurancePolicy(insurancePolicyBulkFieldMapInput)

Reinstate policies in bulk for the specified insurance policy IDs.

## API Version

67.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsurancePolicyBulkOutputRepresentation bulkReinstateInsurancePolicy(ConnectApi.InsurancePolicyBulkFieldMapInputRepresentation insurancePolicyBulkFieldMapInput)`


## Parameters

**_insurancePolicyBulkFieldMapInput_**

- Type: [`ConnectApi.InsurancePolicyBulkFieldMapInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-insurance-policy-bulk-field-map.md)
- Input representation of the request to reinstate policies in bulk.

## Return Value

Type: [ConnectApi.InsurancePolicyBulkOutputRepresentation](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-policy-bulk-output.md)

## Usage

Use this method to reinstate previously canceled insurance policies in bulk. The JSON input includes a field value map of insurance policy fields and a list of insurance policy IDs. After the request is successfully sent to the message queue, policies are reinstated asynchronously, and you receive either a success or failure notification after the completion of the request.

## Example

The Apex example shows how to use the `ConnectApi.InsuranceBrokerageFamily.bulkReinstateInsurancePolicy()` method to reinstate multiple insurance policies in bulk.

**Class Definition**

This Apex example shows how to reinstate multiple policies in bulk.



```apex
public class BulkReinstateConnectDriver {

    public static void callBulkReinstateConnectAPI() {
        List<Object> policies = new List<Object>{
            newPolicy('0YTxx00000000mPGAQ', new Map<String, Object>{ 'reinstatementDate' => '2026-01-15' })
            // add more entries here, each with its own fieldValueMap
        };
        HttpResponse res = post('/connect/insurance/brokerage/policies/bulk-reinstate', policies);
        System.debug('Status: ' + res.getStatusCode() + ' ' + res.getStatus());
        System.debug('Body: ' + res.getBody());
    }

    private static Map<String, Object> newPolicy(String policyId, Map<String, Object> fieldValueMap) {
        return new Map<String, Object>{ 'policyId' => policyId, 'fieldValueMap' => fieldValueMap };
    }

    private static HttpResponse post(String resourcePath, List<Object> policies) {
        HttpRequest req = new HttpRequest();
        req.setEndpoint(URL.getOrgDomainUrl().toExternalForm()
            + '/services/data/v68.0' + resourcePath);
        req.setMethod('POST');
        req.setHeader('Authorization', 'Bearer ' + UserInfo.getSessionId());
        req.setHeader('Content-Type', 'application/json');
        req.setBody(JSON.serialize(new Map<String, Object>{ 'policies' => policies }));
        return new Http().send(req);
    }
}
// Execute
BulkReinstateConnectDriver.callBulkReinstateConnectAPI();
```
