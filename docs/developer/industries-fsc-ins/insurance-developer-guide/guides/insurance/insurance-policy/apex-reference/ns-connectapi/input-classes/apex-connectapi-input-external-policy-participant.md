---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a86b4dbcbf6e893970887caf0a7c632048e9da8ae4e456dd1392ca4861c9b1d9
title: ConnectApi.ExternalPolicyParticipantInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-external-policy-participant.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-external-policy-participant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa2a006d7d120f83d1d8ea4a32624beb889c441db20c65ea45510bd0d858f0f5
products:
  - Insurance
---

# ConnectApi.ExternalPolicyParticipantInputRepresentation

Input representation of a participant node for an external insurance policy.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalFields`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ExternalPolicy​AdditionalField​InputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-external-policy-additional-field.md)>|Additional standard or custom field values for the `InsurancePolicyParticipant` record.|Optional|68.0|
|`attributes`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ExternalPolicy​Attribute​InputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-external-policy-attribute.md)>|List of attributes of the participant.|Optional|68.0|
|`instanceKey`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Unique key that identifies this participant within the request.|Required|68.0|
|`parentInstanceKey`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Instance key of the parent node. The participant is associated with the insurance policy when this field is empty or omitted.|Optional|68.0|
|`participantName`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Name of the participant.|Optional|68.0|
|`productCode`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Unique product code of this participant's child `Product2` record.|Optional|68.0|
|`role`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Role of the participant on the policy, such as Insured or Beneficiary.|Optional|68.0|

