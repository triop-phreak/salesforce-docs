---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01e608693dba3d5ec232e237a80b5d15e1787319fcb0a3605b229e41d9fbb105
title: Household Details Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-household-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-household-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9efc28aa66ef27bdf0e70096a3edbd0cee21a1cd8054eb34cf3e87bca271e11
products:
  - Financial Services
---

# Household Details Response

Output representation of the details of a household record and its relationships, including members, related contacts, related households, and affiliated accounts.

## JSON Example


```nolang
{
  "household": {
    "account": {
      "id": "001RO000002Kn4BYAS",
      "name": "Smith Household",
      "type": "Household",
      "recordTypeId": "012xx0000004CBAAA2",
      "phone": "(555) 123-4567",
      "billingAddress": {
        "street": "123 Main Street",
        "city": "San Francisco",
        "state": "CA",
        "postalCode": "94105",
        "country": "USA"
      },
      "shippingAddress": {
        "street": "123 Main Street",
        "city": "San Francisco",
        "state": "CA",
        "postalCode": "94105",
        "country": "USA"
      },
      "createdDate": "2026-05-05T10:30:00.000Z",
      "lastModifiedDate": "2026-05-05T10:30:00.000Z",
      "url": "/lightning/r/Account/001RO000002Kn4BYAS/view"
    },
    "partyRelationshipGroup": {
      "id": "0zgxx0000004PRGAA2",
      "accountId": "001RO000002Kn4BYAS",
      "type": "Family",
      "status": "Active",
      "category": "Residential",
      "subtype": "Nuclear Family",
      "description": "Smith family household",
      "startDate": "2010-06-15",
      "groupIncome": 250000.0,
      "groupSize": 3,
      "housingType": "Single Family",
      "primaryAddress": {
        "street": "123 Main Street",
        "city": "San Francisco",
        "state": "CA",
        "postalCode": "94105",
        "country": "USA"
      },
      "createdDate": "2026-05-05T10:30:00.000Z",
      "lastModifiedDate": "2026-05-05T10:30:00.000Z",
      "url": "/lightning/r/PartyRelationshipGroup/0zgxx0000004PRGAA2/view"
    }
  },
  "members": [
    {
      "memberId": "0zoxx0000004MEMAA2",
      "accountId": "001RO000002Kn4BYAS",
      "memberAccountId": "001RO000002Kn5CZAT",
      "contactId": "003xx000004XYZAAA",
      "contactName": "John Smith",
      "isPrimaryMember": true,
      "isActive": true,
      "roles": ["Decision Maker"],
      "startDate": "2010-06-15",
      "createdDate": "2026-05-05T10:30:00.000Z",
      "lastModifiedDate": "2026-05-05T10:30:00.000Z",
      "url": "/lightning/r/AccountContactRelation/0zoxx0000004MEMAA2/view",
      "accounts": []
    }
  ],
  "relatedContacts": [
    {
      "id": "0zmxx000000CCR01A",
      "contactId": "003xx000004XYZAAA",
      "contactName": "John Smith",
      "relatedContactId": "003xx000004JANEAA",
      "relatedContactName": "Jane Smith",
      "partyRoleRelationId": "0zlxx000000SPOUAA",
      "roleName": "Spouse",
      "relatedRoleName": "Spouse",
      "isActive": true,
      "startDate": "2010-06-15",
      "inverseRelationshipId": "0zmxx000000CCR02A",
      "createdDate": "2026-05-05T10:30:00.000Z",
      "url": "/lightning/r/ContactContactRelation/0zmxx000000CCR01A/view"
    }
  ],
  "relatedHouseholds": [
    {
      "id": "0zoxx000000AAR01A",
      "accountId": "001RO000002Kn4BYAS",
      "accountName": "Smith Household",
      "relatedAccountId": "001RO000003BrnAAA2",
      "relatedAccountName": "Brown Household",
      "partyRoleRelationId": "0zlxx000000EXTFAA",
      "roleName": "Extended Family",
      "relatedRoleName": "Extended Family",
      "isActive": true,
      "startDate": "2020-01-01",
      "inverseRelationshipId": "0zoxx000000AAR02A",
      "createdDate": "2026-05-05T10:30:00.000Z",
      "url": "/lightning/r/AccountAccountRelation/0zoxx000000AAR01A/view"
    }
  ],
  "relatedAccounts": [
    {
      "id": "0zoxx000000BIZ01A",
      "accountId": "001RO000002Kn4BYAS",
      "accountName": "Smith Household",
      "relatedAccountId": "001RO000003BizAAA2",
      "relatedAccountName": "Smith Family Trust",
      "partyRoleRelationId": "0zlxx000000TRSTAA",
      "roleName": "Grantor",
      "relatedRoleName": "Trust",
      "isActive": true,
      "startDate": "2018-03-01",
      "inverseRelationshipId": "0zoxx000000BIZ02A",
      "createdDate": "2026-05-05T10:30:00.000Z",
      "url": "/lightning/r/AccountAccountRelation/0zoxx000000BIZ01A/view"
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
|`household`|[Household Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-household-detail-node.md)|Details of the household account and household-level attributes.|Big, 68.0|68.0|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|Big, 68.0|68.0|
|`members`|[Household Member Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-household-member-detail.md)[]|List of members associated with the household.|Big, 68.0|68.0|
|`relatedAccounts`|[Household Related Account Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-household-related-account-detail.md)[]|List of business or organizational accounts that are related to this household.|Big, 68.0|68.0|
|`relatedContacts`|[Household Related Contact Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-household-related-contact-detail.md)[]|List of contact relationships associated with the household, including relationships among household members and external contacts, such as accountants or attorneys.|Big, 68.0|68.0|
|`relatedHouseholds`|[Household Related Household Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-household-related-household-detail.md)[]|List of relationships between this household and other households.|Big, 68.0|68.0|

