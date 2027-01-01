---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 01bc20ee38b4417a8d5874948fcbac7382a53e15c4d5e528d248681e746728cc
title: ConnectApi.LocationAvailabilityInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_location_availability.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_location_availability.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 114197cbec552571ef65fc387a50baeaaa96393230de0b1e68f8e9915230e619
description: The available quantity of a product at an inventory location.
---
# ConnectApi.LocationAvailabilityInputRepresentation

The available quantity of a product at an inventory location.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| externalReferenceId | String | The external reference ID of the inventory location. | Optional | 51.0 |
| quantity | Double | The available quantity of the product. | Required | 51.0 |
| stockKeepingUnit | String | The Stock Keeping Unit of the product. | Required | 51.0 |