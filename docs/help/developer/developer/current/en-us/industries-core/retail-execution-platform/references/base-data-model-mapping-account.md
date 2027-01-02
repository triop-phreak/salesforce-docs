---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 665b985e5115d022c0d34d6ed60f945c0e61cbf38b10753d2fac9ba832399777
title: Account
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-account.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-account.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5585990045c91c4c8cef5c176deab97ad03da9dd7357a0010ad35a817018ea30
products:
  - Consumer Goods
---
# Account

Each Retail Store maps to one Account. For the supporting records, see How to Map Retail Store.

## Existing fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`AccountNumber`|Stores the customer number. Appears to users in customer details and relations.||
|`Fax`|Stores the fax number of the customer.||
|`OperatingHoursId`|References the operating hours of the customer. Shows opening days and time slots.||
|`Phone`|Stores the phone number of the customer. Appears in customer details and for delivery recipients.||
|`ShippingCity`|Stores the city of the customer address. Appears in customer lists, delivery recipients, the agenda, and overdue customers, and is used for tax calculation in pricing.||
|`ShippingCountry`|Stores the country of the delivery address. Determines tax in pricing.||
|`ShippingLatitude`|Stores the latitude of the customer for maps and navigation.||
|`ShippingLongitude`|Stores the longitude of the customer for maps and navigation.||
|`ShippingPostalCode`|Stores the postal code of the customer address. Appears in customer details and is used for tax calculation.||
|`ShippingState`|Stores the state or region of the customer address.||
|`ShippingStreet`|Stores the street of the customer address.||

## New fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`EndDate`|Stores the date when the customer closes. Appears as the closure date.||
