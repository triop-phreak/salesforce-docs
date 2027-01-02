---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e95a1f94332d3034fba0ae41ef5814637829c931f8b365f52aacd9a5869d1b1b
title: RenewPolicy(RenewPolicyInput, policyId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/insurancepolicyadminfamily/apex-connectapi-insurancepolicyadminfamily-renewpolicy-1.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancepolicyadminfamily-renewpolicy-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2418423b00c783ed872f924011d778fb79455704c4f33f2555cc43c2e05d5c4c
products:
  - Insurance
---

# RenewPolicy(RenewPolicyInput, policyId)

Use the context ID of an existing policy to renew a policy. Modify the renewal date, and add optional fields and additional information in the input JSON.

## API Version

63.0

## Requires Chatter

No

## Signature

`public static ConnectApi.PolicyOutputRepresentation RenewPolicy(ConnectApi.RenewPolicyInputRepresentation RenewPolicyInput, String policyId)`


## Parameters

**_RenewPolicyInput_**

- Type: [`ConnectApi.RenewPolicyInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-renew-policy.md)
- Input representation of the request to renew a policy.

**_policyId_**

- Type: String
- ID of the insurance policy that's to be renewed.

## Return Value

Type: [`ConnectApi.PolicyOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-policy-output.md)
