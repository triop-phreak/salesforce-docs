---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f7abf18a6b7a6177af8a5151dcebade6659fda735a2f4ca4bbe3742802f863c
title: Outbound Payments Address Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-outbound-payments-address-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-outbound-payments-address-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a8be16cb2515b90894bddb08ea2238ed0edc630541160ffc5a8f78e385f0a2b
products:
  - Public Sector
---

# Outbound Payments Address Input

Use this input to provide an address for an outbound payment.

## Root XML Tag

`<OutboundPaymentsAddressInput>`

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`city`|String|The city.|Optional|68.0|
|`country`|String|The country name.|Optional|68.0|
|`countryCode`|String|The ISO country code.|Optional|68.0|
|`postalCode`|String|The postal code or ZIP code.|Optional|68.0|
|`state`|String|The state or province name.|Optional|68.0|
|`stateCode`|String|The ISO state or province code.|Optional|68.0|
|`street`|String|The street line for the address.|Optional|68.0|

