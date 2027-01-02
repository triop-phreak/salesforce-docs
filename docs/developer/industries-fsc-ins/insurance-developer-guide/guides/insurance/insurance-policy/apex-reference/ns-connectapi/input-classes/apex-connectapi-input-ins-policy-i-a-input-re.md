---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e14a59bb194bd9e7e3c218e2d1566470ec452e62120a0cd6b269a71004354617
title: ConnectApi.InsPolicyIAInputRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-ins-policy-i-a-input-re.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-ins-policy-i-a-input-re.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 510b9443130ec1f7c6c0fd4f5fec12c8a4a568643e6463c35136255e6420c614
products:
  - Insurance
---

# ConnectApi.InsPolicyIAInputRep

Input representation details of an insurance policy.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`effectiveFromDate`|String|Date from when the policy is effective.<br/>This property isn't applicable to the out-of-sequence endorsement and policy reinstatement APIs.|Optional|63.0|
|`effectiveToDate`|String|Date until when the policy is effective.<br/>This property isn't applicable to the out-of-sequence endorsement and policy reinstatement APIs.|Optional|63.0|
|`policyName`|String|Name of the insurance policy.|Optional|63.0|
|`policyNumber`|String|Number of the policy.|Optional|63.0|
|`reference​PolicyNumber`|String|Reference number that's used to link policies across terms.<br/>If not specified, policies are linked by the insurance policy ID.|Optional|65.0|

