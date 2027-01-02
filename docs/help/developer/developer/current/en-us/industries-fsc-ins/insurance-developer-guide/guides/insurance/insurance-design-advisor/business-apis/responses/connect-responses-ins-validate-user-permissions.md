---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5a40ac3429ed7da1f9086e514cc2c372249cd453189d9fb306a120fbd5e8b5f
title: Insurance Validate User Permissions Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/responses/connect-responses-ins-validate-user-permissions.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-validate-user-permissions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7bd0fabe8dc5d032936e0325818e89a8f2f62e813b5e4f55c656d301347cfdd7
products:
  - Insurance
---

# Insurance Validate User Permissions Response

Output representation that indicates whether the user has the required permissions for the requested insurance operation, and remediation guidance when they don’t.

## JSON Example


```nolang
{
  "isValid": false,
  "instructions": "User requires the 'DigitalInsurancePolicyAdminUser' permission to create policies. Please assign the appropriate permission set to this user."
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`instructions`|String|Human-readable troubleshooting guidance when `isValid` is `false`. This property shows how to resolve the user’s missing access privileges, such as which permission set to assign. Omitted or null when the user is permitted.|Big, 68.0|68.0|
|`isValid`|Boolean|Indicates whether the user has the required permissions. Returns `true` when the user meets all necessary org-level and user-level checks to perform the action; otherwise returns `false`.|Big, 68.0|68.0|

