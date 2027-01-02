---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57962faf77140b60a23f4707e8eda7e18bd622c1dcd8df52c079acfe12111a0f
title: GetPolicy(policyId, connectDynamicParameters)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/insurancepolicyadminfamily/apex-connectapi-insurancepolicyadminfamily-getpolicy-1.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancepolicyadminfamily-getpolicy-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ace693419443113322cf08c5619ee2d5582d83674bc661e6a7ad36c5ee2f438e
products:
  - Insurance
---

# GetPolicy(policyId, connectDynamicParameters)

Get details of an insurance policy. Pass additional context or metadata to customize the information that's fetched.

## API Version

63.0

## Requires Chatter

No

## Signature

`public static ConnectApi.GetPolicyOutputRepresentation GetPolicy(String policyId, Map<String,String> connectDynamicParameters)`


## Parameters

**_policyId_**

- Type: String
- ID of the policy for which the details are to be fetched.

**_connectDynamicParameters_**

- Type: [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm)\<String,String\>
- Map of connect dynamic parameters to fetch the policy details.

## Return Value

Type: [`ConnectApi.GetPolicyOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-get-policy-output.md)

## Usage

Use this API to fetch the insurance policy details. This includes related assets, participants, and coverages. Use query parameters to request additional information.

- When the `contextOnly` parameter is true, the API returns a context ID along with the insurance policy details.
- When you send a request with additional fields with the operator `$in`, it returns a list of field-set IDs. When the operator is `$eq`, the request returns a single field-set ID.

For examples, see [Get Policy](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_responses_get_policy_output.htm).
