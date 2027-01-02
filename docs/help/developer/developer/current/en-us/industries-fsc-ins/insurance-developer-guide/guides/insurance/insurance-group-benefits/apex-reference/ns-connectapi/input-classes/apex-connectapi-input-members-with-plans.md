---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9dacb9e4757c89330d3157eab53db40c17c64407a89d7cea6f0b48050f506d6
title: ConnectApi.MembersWithPlansInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-members-with-plans.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-members-with-plans.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc8ae3a020d0aa558673ec958307f5948e433706ea42c629ce382239160cf090
products:
  - Insurance
---

# ConnectApi.MembersWithPlansInputRepresentation

Input representation for adding or updating a family of group census members and their insurance plans.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`duplicateDetectionFields`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<String>|API names of the fields that are used, along with the default fields, to generate a unique key for identifying duplicate members. The default fields are `FirstName`, `LastName`, `AssociationWithPrimaryMbr`, `Email`, and `GroupCensusId`.|Optional|68.0|
|`flowName`|String|Name of the flow to use for processing group census member data. The default value is `Process Group Census Member Data`.|Optional|68.0|
|`members`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.MemberWithPlansInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-member-with-plans.md)>|Group census members and their plan details to add or update.|Required|68.0|
|`shouldExecuteConfigurationRule`|Boolean|Indicates whether the save flow runs the eligibility and configurator engine when it validates the submitted plans (`true`) or not (`false`). When `true`, the submitted plans are filtered to the plans that the configurator considers eligible. If set to `false` or not specified, the submitted plans are saved as they are.The default value is `false`.|Optional|68.0|

