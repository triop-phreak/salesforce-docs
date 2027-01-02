---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1fb59930e36e1c03130dc8820ad289e3a77f15bb1bfda473105a46e7dea86d47
title: Referral Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-referral-form-cnfg-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-form-cnfg-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90606d940ce5d0a1c3a9529ee29b16e3d683163ed599c127255143512ddf0d31
products:
  - Financial Services
---

# Referral Input

Input representation of the details to create or update a referral through context service at runtime.

## JSON Example


```nolang
{
  "contextDefinitionId": "0jY5g000000001EAA",
  "contextMappingName": "ReferralMap",
  "objects": {
    "Referral": {
      "FirstName": "Jordan",
      "LastName": "Avery",
      "Email": "jordan.avery@example.com",
      "Description": "Referred for wealth management services."
    },
    "PartyProfile": {
      "PartyType": "Individual"
    },
    "Account": {
      "Name": "Avery Family Trust"
    },
    "Contact": {
      "Phone": "(415) 555-0142"
    }
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contextDefinitionId`|String|ID of the context definition to use for this referral intake. If specified, this value overrides the default packaged context definition.|Optional|67.0|
|`contextMappingName`|String|API name of the context mapping to use when processing the referral request. If not specified, the API uses the default mapping, `ReferralMap`.|Optional|67.0|
|`objects`|Map\<String, Map\<String, Object>>|Map of object API names to field values, where each object value is a map of field API names to their corresponding values. Supported object keys are `Referral`, `PartyProfile`, `Account`, and `Contact`. The `Referral` key is required. Field API names must match the tag attribute names defined in the context definition.|Required|67.0|

