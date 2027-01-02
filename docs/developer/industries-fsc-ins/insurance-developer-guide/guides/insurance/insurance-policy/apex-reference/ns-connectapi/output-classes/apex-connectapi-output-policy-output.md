---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dcc5e2530dabf006ada88fdcf1ec3584cb945e9f2295bc7d59bfd52b69f99686
title: ConnectApi.PolicyOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-policy-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-policy-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0cfb70b3528a5c40947955674083567ae15bfe3ca4a7035dd2420399bf56091
products:
  - Insurance
---

# ConnectApi.PolicyOutputRepresentation

Output representation of the policy details.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`error`|[`ConnectApi.Error​Output​Representation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-error-output.md)|List of errors encountered during the processing of the API request.|63.0|
|`originalPolicyId`|String|ID of the original policy.|63.0|
|`policyId`|String|ID of the issued or endorsed policy.|63.0|

