---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15e9c4f37f89ad19e2c5aac2b116981dd49f1ba356f2d672bffbf68937213cd4
title: EndorsePolicy(EndorsePolicyInput, policyId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/insurancepolicyadminfamily/apex-connectapi-insurancepolicyadminfamily-endorsepolicy-1.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancepolicyadminfamily-endorsepolicy-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87d8341250862d4ba9896ef1b8379f297faef6a7a513f18de41f783d6e6081bc
products:
  - Insurance
---

# EndorsePolicy(EndorsePolicyInput, policyId)

Endorse the latest version of the insurance policy based on the context ID and effective date. You can also include other optional fields and additional details in the input JSON.

## API Version

63.0

## Requires Chatter

No

## Signature

`public static ConnectApi.PolicyOutputRepresentation EndorsePolicy(ConnectApi.EndorsePolicyInputRepresentation EndorsePolicyInput, String policyId)`


## Parameters

**_EndorsePolicyInput_**

- Type: [`ConnectApi.EndorsePolicyInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-endorse-policy.md)
- Input representation of the request to endorse a policy.

**_policyId_**

- Type: String
- ID of the policy to be endorsed.

## Return Value

Type: [`ConnectApi.PolicyOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-policy-output.md)
