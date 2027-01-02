---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 747af18d8f530b4055ea85d381154b9d3ede3e16b437851ab6af0904602aac22
title: Household Update Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-household-update-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-household-update-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df6b2ab4b387d4e4d39c5da55529811b6352fef9b45e1d7969dd6c64a4cdd8f9
products:
  - Financial Services
---

# Household Update Input

Input representation to update an existing household by adding members and relationships.

## JSON Example


```nolang
{
  "members": [
    {
      "contactId": "003xx000004JANEAA",
      "isPrimaryMember": false,
      "roles": ["Spouse"]
    }
  ],
  "memberAccounts": [
    {
      "accountId": "001RO000003BizAAA2",
      "memberContactId": "003xx000004XYZAAA"
    }
  ],
  "relatedContacts": [
    {
      "contactId": "003xx000004XYZAAA",
      "relatedContactId": "003xx000004ATTYAA",
      "roleName": "Client",
      "relatedRoleName": "Attorney"
    }
  ],
  "relatedHouseholds": [
    {
      "relatedAccountId": "001RO000003BrnAAA2",
      "roleName": "Extended Family",
      "relatedRoleName": "Extended Family"
    }
  ],
  "relatedAccounts": [
    {
      "relatedAccountId": "001RO000003BizAAA2",
      "roleName": "Grantor",
      "relatedRoleName": "Trust"
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`memberAccounts`|Map\<String, Object>[]|List of accounts, such as business, trust, or institutional accounts, that a household member is affiliated with. Person accounts aren't supported. Each item is an object of key-value pairs.|Optional|68.0|
|`members`|Map\<String, Object>[]|List of members of the household. Each item is an object of key-value pairs.|Optional|68.0|
|`relatedAccounts`|Map\<String, Object>[]|List of business or organizational accounts directly related to this household, such as a family trust, a family-owned business, or a holding entity. Person accounts aren't supported. Each item is an object of key-value pairs.|Optional|68.0|
|`relatedContacts`|Map\<String, Object>[]|Individuals associated with the household. Use this list to capture relationships among members, such as parent-child, or between the household and external individuals, such as an accountant or attorney. Each item is an object of key-value pairs.|Optional|68.0|
|`relatedHouseholds`|Map\<String, Object>[]|List of households related to this household. For example, an extended-family household or a household connected through a shared member. Each item is an object of key-value pairs.|Optional|68.0|

