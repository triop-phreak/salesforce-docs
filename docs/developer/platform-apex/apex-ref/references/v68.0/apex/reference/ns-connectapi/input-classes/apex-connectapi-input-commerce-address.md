---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 800ac5b183028a29c7411418ce3b60b46f1032ee8ff301b17227373dc0038632
title: ConnectApi.CommerceAddressInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-commerce-address.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-commerce-address.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0c235a92324a18f8ed47eb3b3d0c6f7631641600e9a6417feb18608305727e7
products:
  - Salesforce Platform
---

# ConnectApi.CommerceAddressInput

Commerce address input.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`addressType`|String|Type of address, for example, `Shipping` or `Billing`.|Optional|54.0|
|`city`|String|The address city.|Optional|54.0|
|`commerceAddress​FieldInputList`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CommerceAddress​FieldInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-commerce-address-field.md)>|A list of custom address fields, if any.|Optional|54.0|
|`companyName`|String|The address company name.|Optional|57.0|
|`country`|String|The address country, specified using the ISO country code. For example, `US` for United States.|Optional|54.0|
|`countryCode`|String|Two-character country code. For example, US for United States.|Optional|54.0–58.0|
|`firstName`|String|The address first name.|Optional|57.0|
|`isDefault`|Boolean|Indicates whether a contact’s address is the preferred method of communication (`true`) or not (`false`). The default value is `false`.|Optional|54.0|
|`lastName`|String|The address last name.|Optional|57.0|
|`middleName`|String|The address middle name.|Optional|57.0|
|`name`|String|Name of the contact.|Required|54.0|
|`phoneNumber`|String|The phone number associated with the address, including a valid country code. For example, `+1xxxxxxxxxx` (for a US number).|Optional|57.0|
|`postalCode`|String|Zip code or postal code for the address.|Optional|54.0|
|`region`|String|The address state, specified using the ISO state code. For example, CA for California state.|Optional|54.0|
|`regionCode`|String|The address state code. For example, `CA` for California state.|Optional|54.0–58.0|
|`street`|String|The address street.|Optional|54.0|

