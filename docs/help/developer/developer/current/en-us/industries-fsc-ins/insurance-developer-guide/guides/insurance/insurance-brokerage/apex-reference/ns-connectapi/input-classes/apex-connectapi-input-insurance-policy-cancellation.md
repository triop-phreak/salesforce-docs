---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5113a4976d1a203753dc555ff38bfd2c8543ebd89d59c6f07569c75d644beae1
title: ConnectApi.InsurancePolicyCancellationInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-policy-cancellation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-policy-cancellation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2d8085893e5f5f992080851fff49f4c80c3437e86fae287fb0647720812f943
products:
  - Insurance
---

# ConnectApi.InsurancePolicyCancellationInputRepresentation

Input representation for the cancel policy request. Includes the cancellation effective date, the cancellation reason, and the target status for the canceled policy.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`cancellationEffectiveDate`|String|Date after which the policy is no longer valid.|Required|67.0|
|`cancellationReason`|String|Reason for canceling the policy.|Required|67.0|
|`status`|String|Status to set on the canceled policy, such as Canceled.|Required|67.0|

