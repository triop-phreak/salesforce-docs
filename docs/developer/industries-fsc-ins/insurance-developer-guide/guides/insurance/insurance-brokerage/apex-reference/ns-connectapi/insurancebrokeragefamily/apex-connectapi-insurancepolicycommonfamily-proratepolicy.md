---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b740229cc64f908dd138fe1207a848deaab72cfbb34468dc3c9413dfc64758ab
title: proratePolicy(policyId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/apex-reference/ns-connectapi/insurancebrokeragefamily/apex-connectapi-insurancepolicycommonfamily-proratepolicy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancepolicycommonfamily-proratepolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01587e5dd834ebe4483b94cc41ae67c252f4b518994a89e7ef6462bdcae1b12e
products:
  - Insurance
---

# `proratePolicy(policyId)`

Prorate an insurance policy.

## API Version

66.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsurancePolicyOutputRepresentation proratePolicy(String policyId)`



## Parameters

**_policyId_**

-   Type: String
-   ID of the insurance policy to prorate.

## Return Value

Type: [`ConnectApi.InsurancePolicyOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-policy-output.md)

