---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae0d7e62652671edf931cc74e16d9e6faea36c4dd05732023c4a6a42fbb27493
title: Address Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-address-input-representation.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-address-input-representation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0f1a2450f47dd290b13c35555ee42239ef23a8d454560b82910302f4876e0fe
products:
  - Health
---

# Address Input

The detailed address information for a facility used as search criteria.

## JSON Example


```nolang
{
  "facilityAddress": {
    "addressText": "1000 Main Street, Suite 200, Springfield, IL 62704, USA",
    "streetLines": [
      "1000 Main Street",
      "Suite 200"
    ],
    "city": "Springfield",
    "district": "Sangamon County",
    "stateProvince": "IL",
    "postalCode": "62704",
    "country": "USA",
    "latitude": 39.7990,
    "longitude": -89.6586
  }
}
```

## Properties

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`addressText`|String|The complete address in a single text string.|Optional|
|`streetLines`|Array of Strings|An array of strings representing the street address lines, including building number, street name, and apartment/suite/P.O. Box details.|Optional|
|`city`|String|The name of the city, town, or locality.|Optional|
|`district`|String|The district, county, or administrative area.|Optional|
|`stateProvince`|String|The full name or standard abbreviation of the state, province, or region.|Optional|
|`postalCode`|String|The postal code, ZIP code, or postcode relevant to the address.|Optional|
|`country`|String|The country of the address, ideally a two-letter (ISO 3166-1 alpha-2) or three-letter (ISO 3166-1 alpha-3) country code.|Optional|
|`latitude`|Number|The geographical latitude coordinate of the address.|Optional|
|`longitude`|Number|The geographical longitude coordinate of the address.|Optional|

