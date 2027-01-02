---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb181a98534cb60c4986d3d271812051191b2fac14bbbb66e037c17ab6ccf36b
title: ConnectApi.ExternalPolicyAttributeInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-external-policy-attribute.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-external-policy-attribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f6bb6174a9ec19b727150b5e08330d05a357b64473d37b8564f3f12a849a47b
products:
  - Insurance
---

# ConnectApi.ExternalPolicyAttributeInputRepresentation

Input representation of an attribute value for a policy, asset, participant, or coverage when importing an external insurance policy.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`apiName`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Unique code of the AttributeDefinition that this value maps to.|Required|68.0|
|`value`|`Object`|Value of the attribute.|Optional|68.0|

