---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 445899c1913de550a2efd5f377a6038c77c6a5d5c1a819ec07e5c29123728387
title: ConnectApi.InsurancePolicyReinstatementInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-policy-reinstatement.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-policy-reinstatement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0aec9a2abda0307965252c759cd79ef13a627890a3b84004540cd8f3f81c3b6
products:
  - Insurance
---

# ConnectApi.InsurancePolicyReinstatementInputRepresentation

Input representation for the reinstate policy request. Includes insurance policy field overrides and the reinstatement date.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`insurancePolicy`|`Object`|JSON object that contains the insurance policy fields to override in the reinstated policy.|Optional|67.0|
|`reinstatementDate`|String|Date when the reinstatement takes effect.|Required|67.0|

