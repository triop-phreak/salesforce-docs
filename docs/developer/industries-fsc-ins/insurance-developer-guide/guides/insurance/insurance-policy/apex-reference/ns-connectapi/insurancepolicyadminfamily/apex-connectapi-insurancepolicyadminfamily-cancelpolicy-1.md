---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0a40f0ed756e0b87a40250d42e65bad7fb1620655d1a6d56489e01dbb0d7b58
title: CancelPolicy(CancelPolicyInput, policyId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/insurancepolicyadminfamily/apex-connectapi-insurancepolicyadminfamily-cancelpolicy-1.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancepolicyadminfamily-cancelpolicy-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12978eb2dd7ecda72a9b85544e82b49149d7d910c8e23e2a17cccdcab5500920
products:
  - Insurance
---

# CancelPolicy(CancelPolicyInput, policyId)

Cancel an insurance policy version. The API takes the effective date of cancellation from the input JSON. You can advance the cancellation date within the policy term, but you can’t postpone the cancellation.

## API Version

63.0

## Requires Chatter

No

## Signature

`public static ConnectApi.CancelPolicyOutputRepresentation CancelPolicy(ConnectApi.CancelPolicyInputRepresentation CancelPolicyInput, String policyId)`


## Parameters

**_CancelPolicyInput_**

- Type: [`ConnectApi.CancelPolicyInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-cancel-policy.md)
- Description

**_policyId_**

- Type: String
- Input representation of the request to cancel a policy.

## Return Value

Type: [`ConnectApi.CancelPolicyOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-cancel-policy-output.md)

## Usage

Send the cancellation effective date and transaction record in the request to cancel a policy.
