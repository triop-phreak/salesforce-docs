---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: caa777c308e9eab559698b2a86a44656ca79d8a89bf26d49ea2c88c6cfcc8c2e
title: ConnectApi.ClaimDetailOutputRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-claim-detail-output-re.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-claim-detail-output-re.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de65e248c18b185bd32846c28dc23d2447882d1a127a8c50460caea03144f117
products:
  - Insurance
---

# ConnectApi.ClaimDetailOutputRep

Invocable action output representation for claim details.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`accountId`|String|ID of the associated account.|65.0|
|`attributes`|[`ConnectApi.ClaimAttributeOutputs`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-claim-attribute-output.md)|Attributes of the claim product.|65.0|
|`claimReason`|String|Reason for which the claim is raised.|65.0|
|`claimReasonType`|String|Type of reason for the claim.|65.0|
|`claimType`|String|Type of claim.|65.0|
|`lossType`|String|Type of loss for which the claim is initiated.|65.0|

