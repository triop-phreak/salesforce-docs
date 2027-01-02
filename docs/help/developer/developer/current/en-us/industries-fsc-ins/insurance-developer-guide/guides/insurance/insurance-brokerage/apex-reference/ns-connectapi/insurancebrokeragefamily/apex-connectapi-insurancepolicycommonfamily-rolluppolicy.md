---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c94384e0f621409d1a5c1d3489ab9807c310a19ce827b87c00259cff6f2c8644
title: rollupPolicy(policyId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/apex-reference/ns-connectapi/insurancebrokeragefamily/apex-connectapi-insurancepolicycommonfamily-rolluppolicy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancepolicycommonfamily-rolluppolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36b0ac9fdf83966cff158fbc1f076e2e49deaf9b5eecdc2664f0396512db3716
products:
  - Insurance
---

# `rollupPolicy(policyId)`

Rollup an insurance policy.

## API Version

66.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsurancePolicyOutputRepresentation rollupPolicy(String policyId)`



## Parameters

**_policyId_**

-   Type: String
-   ID of the insurance policy to rollup.

## Return Value

Type: [`ConnectApi.InsurancePolicyOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-policy-output.md)

