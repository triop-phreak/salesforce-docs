---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7554772009c58141d80423633842fa05124636a249cecb3e7e51791e96500bf9
title: ConnectApi.InsuranceAccountsAndUsersCreationInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-accounts-and-users-creation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-accounts-and-users-creation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbc5f8ecddd80c9a838ebaaa4d0c2926a0588057f48956a9b50169b17474fa8e
products:
  - Insurance
---

# ConnectApi.InsuranceAccountsAndUsersCreationInputRepresentation

Input representation for creating person accounts and portal users from group census members.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`fieldMappings`|[Map\<String, String>](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_System_Map_toString.htm)|Map of field API names from the Group Census Member object (key) to the Account object (value).|Optional|65.0|
|`groupCensusId`|String|ID of the group census that contains the members to process.|Required|65.0|
|`groupCensusMemberIdList`|[List\<String>](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)|List of group census member IDs to be processed. If not provided, all members of the specified group census are processed.|Optional|65.0|
|`matchingKeyList`|[List\<String>](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)|List of field API names on the Group Census Member object used to identify and prevent the creation of duplicate person accounts.|Optional|65.0|
|`personAccountRecordType`|String|Developer name of the person account record type to use for the new accounts.|Optional|65.0|
|`userDetails`|[`ConnectApi.PortalUserCreationInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-portal-user-creation.md)|Details to create portal users. This property is required if the `createPortalUsers` parameter in the method call is set to `true`.|Optional|65.0|

