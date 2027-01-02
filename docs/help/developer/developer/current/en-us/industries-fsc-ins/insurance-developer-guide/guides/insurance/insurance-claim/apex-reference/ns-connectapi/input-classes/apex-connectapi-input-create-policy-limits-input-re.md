---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21b02373157670e6eeaf60ec28d550188336466f0ffc5c660f41abe2ee4833fc
title: ConnectApi.CreatePolicyLimitsInputRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-create-policy-limits-input-re.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-create-policy-limits-input-re.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4587b3cff3890328dfd3020dc9ff2c4034b193da522dface4c58a85b2ffde2ea
products:
  - Insurance
---

# ConnectApi.CreatePolicyLimitsInputRep

Input representation for the apex ConnectApi.CreatePolicyLimitsInputRep record that contains the details of the policy limits to be created.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`attributeScopes`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<`String`>|Attribute scopes for which policy limit records must be created.|Optional|65.0|
|`policyId`|String|ID of the insurance policy for which the limits must be generated.|Required|65.0|

