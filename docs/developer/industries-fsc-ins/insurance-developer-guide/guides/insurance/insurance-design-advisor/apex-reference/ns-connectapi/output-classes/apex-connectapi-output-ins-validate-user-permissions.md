---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97ecfe5eade97d77bcbef1be5e59f71eaa9e380b66a8623be87bddef137bb0f7
title: ConnectApi.InsValidateUserPermissionsRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-ins-validate-user-permissions.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-validate-user-permissions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9a6ef10046fe39ccd22c48ac2e495388f852c376ef3ae39f8c13d5e730bf72e
products:
  - Insurance
---

# ConnectApi.InsValidateUserPermissionsRepresentation

Output representation that indicates whether the user has the required permissions for the requested insurance operation, and remediation guidance when they don’t.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`instructions`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Human-readable troubleshooting guidance when `isValid` is `false`. This property shows how to resolve the user’s missing access privileges, such as which permission set to assign. Omitted or null when the user is permitted.|68.0|
|`isValid`|[Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)|Indicates whether the user has the required permissions. Returns `true` when the user meets all necessary org-level and user-level checks to perform the action; otherwise returns `false`.|68.0|

