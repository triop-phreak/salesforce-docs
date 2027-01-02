---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2833b912a9e5ff3502a45554f5fe7822350e4cda2f71db6430f01df06451d6c
title: Household Member Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-household-member-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-household-member-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 696f0630160bf1ee5c1511a44beef0d875be35e5ebe38449e35908332bb2a8a4
products:
  - Financial Services
---

# Household Member Details

Output representation of the details of a household member, including the membership record, contact, roles, and related business accounts.

## JSON Example


```nolang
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
  "accounts": [
    {
      "id": "001RO000003BizAAA2",
      "name": "Smith Family Trust",
      "type": "Business",
      "recordTypeId": "012xx0000004BIZAA2",
      "phone": "(555) 987-6543",
      "billingAddress": {
        "street": "200 Market Street",
        "city": "San Francisco",
        "state": "CA",
        "postalCode": "94105",
        "country": "USA"
      },
      "shippingAddress": null,
      "createdDate": "2024-01-12T09:00:00.000Z",
      "lastModifiedDate": "2026-03-01T14:22:00.000Z",
      "url": "/lightning/r/Account/001RO000003BizAAA2/view"
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`accountId`|String|ID of the household account the member is associated with.|Big, 68.0|68.0|
|`accounts`|[Household Account Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-account-detail.md)[]|Related business accounts that belong to the account owner.|Big, 68.0|68.0|
|`contactId`|String|ID of the member contact.|Big, 68.0|68.0|
|`contactName`|String|Display name of the member contact.|Big, 68.0|68.0|
|`createdDate`|String|Date on which the member was added to the household.|Big, 68.0|68.0|
|`isActive`|Boolean|Indicates whether the membership of this member is active (`true`) or not (`false`).|Big, 68.0|68.0|
|`isPrimaryMember`|Boolean|Indicates whether this member is the primary member of the household (`true`) or not (`false`).|Big, 68.0|68.0|
|`lastModifiedDate`|String|Date and time when the member record was last modified.|Big, 68.0|68.0|
|`memberAccountId`|String|Account ID of the household member.|Big, 68.0|68.0|
|`memberId`|String|ID of the household membership record.|Big, 68.0|68.0|
|`roles`|String[]|Roles assigned to this member, for example, Decision Maker.|Big, 68.0|68.0|
|`startDate`|String|Date on which the membership started.|Big, 68.0|68.0|
|`url`|String|URL of the membership record.|Big, 68.0|68.0|

