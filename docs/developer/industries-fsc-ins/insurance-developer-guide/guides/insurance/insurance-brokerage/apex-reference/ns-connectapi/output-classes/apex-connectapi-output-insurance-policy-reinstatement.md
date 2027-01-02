---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa45ce77541dee0f60df6ed78c25c2b96a45874f2cf60af850e8db8165e6b1f4
title: ConnectApi.InsurancePolicyReinstatementRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-policy-reinstatement.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-policy-reinstatement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43917e5d78b4291c9ef484201a34bd1015d69f317e7fce7c03552c2786f1260c
products:
  - Insurance
---

# ConnectApi.InsurancePolicyReinstatementRepresentation

Output representation for the reinstate policy response. Contains the reinstated policy ID, the transaction ID, and any errors that occurred during the reinstatement process.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|`List`|List of error details that occurred during the reinstatement process.|67.0|
|`policyId`|String|ID of the policy that's reinstated.|67.0|
|`transactionId`|String|ID of the transaction generated to reinstate the policy.|67.0|

