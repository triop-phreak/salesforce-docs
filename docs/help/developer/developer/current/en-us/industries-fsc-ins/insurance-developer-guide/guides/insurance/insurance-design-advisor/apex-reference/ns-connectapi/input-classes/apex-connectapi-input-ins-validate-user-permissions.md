---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4cc3e338b1fd1378def6d9ae81eb1b01898abe0efb05f051862d3acaddba08e
title: ConnectApi.InsValidateUserPermissionsInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-ins-validate-user-permissions.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-ins-validate-user-permissions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7825a0c4492e344692205854d93eb7f7493b69fd97c670bd29f732a52949f3d
products:
  - Insurance
---

# ConnectApi.InsValidateUserPermissionsInputRepresentation

Input representation that specifies the insurance operation and optional user ID for a permissions check.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`targetOperation`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Insurance operation to validate against the user’s permission. Valid values are: `executeQuote`, `browseCatalog`, `createQuote`, `rateProduct`, `createPolicy`, `endorsePolicy`, `cancelPolicy`, `reinstatePolicy`, `createSurcharge`, `createUnderwritingRules`, and `createClause`. Unknown or blank values return an invalid result with the list of supported identifiers.|Required|68.0|
|`userId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the user to check the permission for. If not specified, the API validates permission for the current user.|Optional|68.0|

