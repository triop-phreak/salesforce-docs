---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5640f8d43a25b681d571c8b6b38bbaf79e8b54ffa2ece92b569f8c91439c29c
title: Household Address Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-address.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-address.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 906b91e5c3a6ee01880f7dc23fe777fd06dd47ef384677ae8bbdf74705e07086
products:
  - Financial Services
---

# Household Address Details

Output representation of the address of a household account, including street, city, state or province, postal code, and country.

## JSON Example


```nolang
{
  "street": "123 Main Street",
  "city": "San Francisco",
  "state": "CA",
  "postalCode": "94105",
  "country": "USA"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`city`|String|City of the household address.|Big, 68.0|68.0|
|`country`|String|Country of the household address.|Big, 68.0|68.0|
|`postalCode`|String|Postal or ZIP code of the household address.|Big, 68.0|68.0|
|`state`|String|State or province of the household address.|Big, 68.0|68.0|
|`street`|String|Street address of the household account.|Big, 68.0|68.0|

