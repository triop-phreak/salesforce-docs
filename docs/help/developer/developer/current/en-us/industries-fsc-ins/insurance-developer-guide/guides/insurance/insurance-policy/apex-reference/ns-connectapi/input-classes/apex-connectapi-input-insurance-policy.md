---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 073b0ab04debde0e56985b51d017c7582e69053c35a4fa8a2bb559af9583de50
title: ConnectApi.InsurancePolicyInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98fe4a34df5247e2b60f41153edba4a9274f0585409244fe6454814d6ce25122
products:
  - Insurance
---

# ConnectApi.InsurancePolicyInputRepresentation

Input representation details of an insurance policy.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`effectiveFromDate`|String|Date from when the policy is effective.<br/>This property isn't applicable to the out-of-sequence endorsement and policy reinstatement APIs.|Optional|63.0|
|`effectiveToDate`|String|Date until when the policy is effective.<br/>This property isn't applicable to the out-of-sequence endorsement and policy reinstatement APIs.|Optional|63.0|
|`policyName`|String|Name of the insurance policy.|Optional|63.0|
|`policyNumber`|String|Number of the policy.|Optional|63.0|
|`referencePolicy​Number`|String|Reference number that's used to link policies across terms.<br/>If not specified, policies are linked by the insurance policy ID.<br/>This property isn't applicable to the out-of-sequence endorsement and policy reinstatement APIs.|Optional|65.0|

