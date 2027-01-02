---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae54c5f3613e7dd2e6d8f901cb1b096141d015407404d2a5d662bbb8d099bf63
title: Address Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-address-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-address-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9811b420753e31e9808ff2a5a32df76335889c5bcb7f21ece0749d08b1949472
products:
  - Financial Services
---

# Address Input

Represents address details.

## Root XML tag

`<address>`

## JSON Example


```nolang
{
  "city": "San Francisco",
  "country": "United States",
  "postalCode": "94105",
  "state": "CA",
  "street": "50 Fremont Street"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`city`|String|The address city.|Optional|48.0|
|`country`|String|The address country.|Optional|48.0|
|`postalCode`|String|The address postal code.|Optional|48.0|
|`state`|String|The address state.|Optional|48.0|
|`street`|String|The address street.|Optional|48.0|

