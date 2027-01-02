---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55f15cbd619102a317100b7fb29cb048b3c118ed4286b175885842755ef5c6c6
title: ConnectApi.ExternalPolicyInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-external-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-external-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0a5744cc292d0fed9fb69b9d77073f123dabc4dc8fb21bc8195133a89d2d503
products:
  - Insurance
---

# ConnectApi.ExternalPolicyInputRepresentation

Input representation of the request to import an insurance policy from an external policy administration system.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalFields`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ExternalPolicy​AdditionalField​InputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-external-policy-additional-field.md)>|Additional standard or custom field values for the `InsurancePolicy` record.|Optional|68.0|
|`assets`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ExternalPolicy​Asset​InputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-external-policy-asset.md)>|List of customer properties insured in the policy.|Optional|68.0|
|`attributes`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ExternalPolicy​Attribute​InputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-external-policy-attribute.md)>|List of attributes of the policy.|Optional|68.0|
|`coverages`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ExternalPolicy​Coverage​InputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-external-policy-coverage.md)>|List of coverages included in the policy.|Optional|68.0|
|`effectiveCancellationDate`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Date when the policy cancellation is effective. Use with `transactionType` set to `Cancel`.|Optional|68.0|
|`effectiveFromDate`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Date that the policy is effective from.|Required|68.0|
|`effectiveToDate`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Date that the policy expires.|Required|68.0|
|`externalPolicyId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the policy in the external Policy Administration System (PAS).|Required|68.0|
|`nameInsuredId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the Salesforce account for the primary insured on the policy.|Required|68.0|
|`participants`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ExternalPolicy​Participant​InputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-external-policy-participant.md)>|List of participants, including policy owners and beneficiaries, of the policy.|Optional|68.0|
|`policyNumber`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Number of the policy from the external PAS.|Required|68.0|
|`priorExternalPolicyId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID in the external PAS of the prior policy version that's endorsed. Use with `transactionType` set to `Endorse`.|Optional|68.0|
|`productCode`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Product code of the root `Product2` record that's configured for this policy.|Required|68.0|
|`renewedFromExternalPolicyId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID in the external PAS of the expiring policy version that the policy is renewed from. Use with `transactionType` set to `Renew`.|Optional|68.0|
|`sourceSystem`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Identifier of the external PAS that's the source of this policy.|Required|68.0|
|`transactionType`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Type of lifecycle operation to apply when importing the policy. Valid values are `Issue`, `Endorse`, `Renew`, and `Cancel`. Issue creates the policy, Endorse and Renew create a new linked policy version, and Cancel ends the existing policy versions. If not specified, defaults to `Issue`.|Optional|68.0|
|`universalPolicyNumber`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Number that uniquely identifies the policy irrespective of the source system.|Optional|68.0|

