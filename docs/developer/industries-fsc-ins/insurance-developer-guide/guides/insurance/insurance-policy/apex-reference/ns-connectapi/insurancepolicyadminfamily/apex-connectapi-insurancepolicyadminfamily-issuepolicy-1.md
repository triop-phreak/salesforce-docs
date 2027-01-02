---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0b9d992c4c956212b9cb66f367d17f49911f6de13a7a32fa651e85bd8589130
title: IssuePolicy(IssuePolicyInput)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/insurancepolicyadminfamily/apex-connectapi-insurancepolicyadminfamily-issuepolicy-1.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancepolicyadminfamily-issuepolicy-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02d9115444d5a2438fb5ec38ad64a7cb4bb04c79fc09890664b85bf807ba2def
products:
  - Insurance
---

# IssuePolicy(IssuePolicyInput)

Use the context ID provided in the input JSON to generate a new insurance policy.

## API Version

63.0

## Requires Chatter

No

## Signature

`public static ConnectApi.PolicyOutputRepresentation IssuePolicy(ConnectApi.IssuePolicyInputRepresentation IssuePolicyInput)`


## Parameters

**_IssuePolicyInput_**

- Type: [`ConnectApi.IssuePolicyInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-issue-policy.md)
- Input representation of the request to issue an insurance policy.

## Return Value

Type: [`ConnectApi.PolicyOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-policy-output.md)
