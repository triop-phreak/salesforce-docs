---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42a3ce529ccedde68213119be2fb746d5865b0ff05367eba7bab2e1f6bf12b64
title: ConnectApi.CommerceAddressOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-commerce-address-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-commerce-address-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c2d7585284bc5151c133130f8292485db5d4b2c05ee78aff9d8fc9c319b0e95
products:
  - Salesforce Platform
---

# ConnectApi.CommerceAddressOutput

Address for a Commerce account.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`addressId`|String|ID of the address.|54.0|
|`addressType`|String|Type of address (for example, “Shipping” or “Billing”).|54.0|
|`city`|String|The address city.|54.0|
|`companyName`|String|The address company name.|57.0|
|`country`|String|The address country.|54.0|
|`countryCode`|String|Two-character country code.|54.0–58.0|
|`fields`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [Record Field](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-labeledrecordfield.md)>|A list of custom address fields, if any.|54.0|
|`firstName`|String|The address first name.|57.0|
|`isDefault`|Boolean|Indicates whether a contact’s address is the preferred method of communication (`true`) or not (`false`). The default value is `false`.|54.0|
|`lastName`|String|The address last name.|57.0|
|`middleName`|String|The address middle name.|57.0|
|`name`|String|Name of the contact.|54.0|
|`phoneNumber`|String|The address phone number.|57.0|
|`postalCode`|String|Zip code or postal code for the address.|54.0|
|`region`|String|The address state.|54.0|
|`regionCode`|String|The address state code.|54.0–58.0|
|`street`|String|The address street.|54.0|

