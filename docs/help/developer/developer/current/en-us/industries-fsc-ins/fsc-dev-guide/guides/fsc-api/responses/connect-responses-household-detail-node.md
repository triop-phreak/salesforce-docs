---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 810f6a452ac14e1572018c12d04d6f643745d33592c2b33e9ce5a88a4b241dc0
title: Household Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-household-detail-node.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-household-detail-node.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c611b052a2c0adacacf041f6f74d8d90f0f06f127df292465a91478434302f4f
products:
  - Financial Services
---

# Household Details

Output representation of household configuration that contains the household account and the party relationship group.

## JSON Example


```nolang
{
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
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`account`|[Household Account Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-account-detail.md)|Details of the account that represents the household.|Big, 68.0|68.0|
|`partyRelationshipGroup`|[Party Relationship Group Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-party-relationship-group-detail.md)|Details of the party relationship group record associated with the household account. Shown only in Core; `null` in a managed package context.|Big, 68.0|68.0|

