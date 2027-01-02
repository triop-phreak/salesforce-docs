---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb2ad87104625baf21fb5550ff7238370d1fe3ef6297794b0dd934681108c2b0
title: Address Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-address-output-representation.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-address-output-representation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44f1007b42f9c8bd9ffad3ffe6612f840ae1fc4c6357963197c7359f06d262c5
products:
  - Health
---

# Address Output

The detailed address information for a facility or resource in the response.

## Properties

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`addressText`|String|The complete address formatted as a single text string.|Optional|
|`streetLines`|Array of Strings|An array of strings, where each string represents a line of the street address.|Optional|
|`city`|String|The name of the city or town.|Optional|
|`district`|String|The district, county, or administrative division.|Optional|
|`stateProvince`|String|The name or standard abbreviation of the state, province, or region.|Optional|
|`postalCode`|String|The postal code, ZIP code, or equivalent for the address.|Optional|
|`country`|String|The country name or its ISO 3166-1 alpha-2/alpha-3 code.|Optional|
|`latitude`|Number|The geographical latitude coordinate of the address.|Optional|
|`longitude`|Number|The geographical longitude coordinate of the address.|Optional|

