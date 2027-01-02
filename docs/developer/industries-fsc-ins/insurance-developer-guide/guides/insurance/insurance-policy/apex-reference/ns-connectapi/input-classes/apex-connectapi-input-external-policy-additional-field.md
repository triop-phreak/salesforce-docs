---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d543b6317cfc02ae647e5ace0db6e59845533d3d80c72f803563ec4519d59150
title: ConnectApi.ExternalPolicyAdditionalFieldInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-external-policy-additional-field.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-external-policy-additional-field.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f6040af9f2ad66d3acbbd7c78a2044846e4eadf87682b6ac74021b12c925c13
products:
  - Insurance
---

# ConnectApi.ExternalPolicyAdditionalFieldInputRepresentation

Input representation of an additional standard or custom field value for a policy, asset, participant, or coverage when importing an external insurance policy.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`fieldApiName`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|API name of the standard or custom field to set on the target record.|Required|68.0|
|`value`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Value to set for the field.|Required|68.0|

