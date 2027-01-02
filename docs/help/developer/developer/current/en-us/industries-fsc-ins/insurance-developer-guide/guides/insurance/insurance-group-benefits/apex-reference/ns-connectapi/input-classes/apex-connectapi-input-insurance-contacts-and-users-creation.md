---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4262ae44fb20a81bad19c578601769cd1fdfad9ad9c834ec61fcfd3549c91665
title: ConnectApi.InsuranceContactsAndUsersCreationInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-contacts-and-users-creation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-contacts-and-users-creation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb9ca0d58b17a39cec58bf7ac50bbf390b0d81478357d3ff55a9a3a05c377d32
products:
  - Insurance
---

# ConnectApi.InsuranceContactsAndUsersCreationInputRepresentation

Input representation to create contacts and portal users.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`fieldMappings`|Map\<String, String>|Map of field API names from the Group Census Member object (key) to the Contact object (value).|Optional|65.0|
|`groupCensusId`|String|ID of the group census.|Required|65.0|
|`groupCensusMemberIdList`|List\<String>|List of group census member IDs.|Optional|65.0|
|`matchingKeyList`|List\<String>|List of matching keys from Group Census Member to find existing contacts.|Optional|65.0|
|`userDetails`|[`PortalUserCreation​InputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-portal-user-creation.md)|Details to create portal users.<br/>This property is required if the `createPortalUsers` parameter in the method call is set to `true`|Optional|65.0|

