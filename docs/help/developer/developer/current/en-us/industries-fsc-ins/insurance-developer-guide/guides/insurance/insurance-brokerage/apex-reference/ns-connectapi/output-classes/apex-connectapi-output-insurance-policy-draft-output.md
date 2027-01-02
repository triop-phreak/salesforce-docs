---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5179ac2861d71093eb3ff8152784354ea06993cd5cbb4c752b6ea8c36ede71a
title: ConnectApi.InsurancePolicyDraftOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-policy-draft-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-policy-draft-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9233f8ecf170dfdab08c2d5ff91e8a2003554133e482b1a4a551d2efdee0672c
products:
  - Insurance
---

# ConnectApi.InsurancePolicyDraftOutputRepresentation

Output representation for the endorsement draft response. Contains the policy ID of the created draft and any errors that occurred during the process.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|`List`|List of errors that occurred during the endorsement draft process.|67.0|
|`policyId`|String|ID of the policy for which the endorsement draft is created.|67.0|

