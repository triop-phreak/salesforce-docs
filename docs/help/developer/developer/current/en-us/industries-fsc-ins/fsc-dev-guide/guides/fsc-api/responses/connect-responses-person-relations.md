---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff56fcadb5ba72dcf3adaa0422322def63cb4d34950d5b67ab61928e727ed35c
title: Person Relations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-person-relations.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-person-relations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5eb5b187437d97cbecc5cac06f65e059b763159372f3475e8a79000402214a22
products:
  - Financial Services
---

# Person Relations

Output representation of the details of a person account's relationships, including related households, related business or organizational accounts, and related individuals.

## JSON Example


```nolang
{
  "person": {
    "id": "001RO000002Kn5CZAT",
    "name": "John Smith",
    "recordTypeId": "012xx0000004PERAA2",
    "phone": "(555) 123-4567"
  },
  "relatedContacts": [
    {
      "id": "0zmxx000000CCR01A",
      "relatedContactId": "003xx000004JANEAA",
      "relatedContactName": "Jane Smith",
      "relatedRoleName": "Spouse",
      "isActive": true,
      "url": "/lightning/r/ContactContactRelation/0zmxx000000CCR01A/view"
    }
  ],
  "relatedHouseholds": [
    {
      "id": "0zoxx000000AAR01A",
      "relatedAccountId": "001RO000002Kn4BYAS",
      "relatedAccountName": "Smith Household",
      "relatedRoleName": "Member",
      "isActive": true,
      "isPrimaryMember": true,
      "url": "/lightning/r/AccountContactRelation/0zoxx000000AAR01A/view"
    }
  ],
  "relatedAccounts": [
    {
      "id": "0zoxx000000BIZ01A",
      "relatedAccountId": "001RO000003BizAAA2",
      "relatedAccountName": "Smith Family Trust",
      "relatedRoleName": "Grantor",
      "isActive": true,
      "url": "/lightning/r/AccountContactRelation/0zoxx000000BIZ01A/view"
    }
  ],
  "isSuccess": true,
  "errorMessage": null
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorMessage`|String|Error message when the operation fails.|Big, 68.0|68.0|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|Big, 68.0|68.0|
|`person`|[Person Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-person-detail.md)|Person account and account-level attributes.|Big, 68.0|68.0|
|`relatedAccounts`|[Related Account Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-related-account-detail.md)[]|List of business or organizational accounts directly related to this person.|Big, 68.0|68.0|
|`relatedContacts`|[Related Contact Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-related-contact-detail.md)[]|List of individuals associated with the person account, including external individuals such as an accountant or attorney.|Big, 68.0|68.0|
|`relatedHouseholds`|[Related Household Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-related-household-detail.md)[]|List of households related to this person.|Big, 68.0|68.0|

