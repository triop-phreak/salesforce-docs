---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 9f466d0d125d7de0e63a950e57c72c3f5fa6dbf5ba323c68d72467e25e6bcec0
title: ConnectApi.DeliveryAddressInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_delivery_address.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_delivery_address.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26fbf0085a5662207172b005b0dd8ac24a2f46b2af14eed79f3b2c0186194906
description: Delivery address.
---
# ConnectApi.DeliveryAddressInputRepresentation

Delivery address.

While each field is optional, at least one combination (latitude and longitude, country and postal code, or city, state, and country) must be included. The fields can't be left empty.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| city | String | City in the state for the delivery address. | Optional | 63.0 |
| country | String | Country code for the delivery address. | Optional | 63.0 |
| latitude | Double | Latitude for the delivery address. | Optional | 63.0 |
| longitude | Double | Longitude for the delivery address. | Optional | 63.0 |
| postalCode | String | Postal code of the delivery address. | Optional | 63.0 |
| state | String | State in the country for the delivery address. | Optional | 63.0 |