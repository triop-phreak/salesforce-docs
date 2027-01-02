---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6fcb87fffc9e5e7dad722f540c206e6bbd68b435103221df81ba8aca8b8e5ba
title: ConnectApi.InsuranceCensusMgmtInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-census-mgmt.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-census-mgmt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed0d1a9a07e88a83b15d86ddb38483bf385c7bb18f2afab30e8bb4474a358d8a
products:
  - Insurance
---

# ConnectApi.InsuranceCensusMgmtInputRepresentation

Input representation for adding or updating census members.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`duplicateDetectionFields`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<String>|List of field API names that are used to generate a unique key for identifying duplicate members.|Optional|65.0|
|`flowName`|String|Name of the flow to use for processing group member data.|Optional|65.0|
|`members`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.GroupCensusMemberInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-group-census-member.md)>|List of group census members to add or update.|Required|65.0|

