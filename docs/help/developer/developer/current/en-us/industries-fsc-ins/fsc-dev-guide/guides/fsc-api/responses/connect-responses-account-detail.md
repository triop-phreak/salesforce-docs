---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7cb1e679ec9e0aaccfe09ff5a34242917b9b6909315aadbe8a2cdcbef85a32ab
title: Household Account Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-account-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-account-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2abb7209b7b77296c8473df7ccb98f597cbbf640558dd389a8d23adc1b111e9
products:
  - Financial Services
---

# Household Account Details

Output representation of the account that represents the household, including the display name, record type, phone number, and billing and shipping addresses.

## JSON Example


```nolang
{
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
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`billingAddress`|[Household Address Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-address.md)|Billing address associated with the household account.|Big, 68.0|68.0|
|`createdDate`|String|Date and time when the household account was created.|Big, 68.0|68.0|
|`id`|String|ID of the household account.|Big, 68.0|68.0|
|`lastModifiedDate`|String|Date and time when the household account was last modified.|Big, 68.0|68.0|
|`name`|String|Display name of the household account.|Big, 68.0|68.0|
|`phone`|String|Primary phone number of the household.|Big, 68.0|68.0|
|`recordTypeId`|String|ID of the account record type.|Big, 68.0|68.0|
|`shippingAddress`|[Household Address Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-address.md)|Shipping address associated with the household account.|Big, 68.0|68.0|
|`type`|String|Type of account, for example, Household.|Big, 68.0|68.0|
|`url`|String|URL of the household account record.|Big, 68.0|68.0|

