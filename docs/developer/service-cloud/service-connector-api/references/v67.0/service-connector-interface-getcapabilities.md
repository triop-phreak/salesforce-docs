---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fce3bd3ad77dacac68cc9e3013132d24dfad99405ea7f3aff3701cf4c280c91c
title: getCapabilities
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-interface-getcapabilities.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-getcapabilities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b8a067c5cd5ca5bb70f13b097b477f52e53abe5b982ce0890e875050bef716d
products:
  - Service Cloud
---

# getCapabilities

Get the partner telephony capabilities.

## Availability

This method is available in API version 61.0 and earlier. In API version 62.0 and later, use [`getSharedCapabilities`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-getsharedcapabilities.md) or [`getVoiceCapabilities`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-getvoicecapabilities.md) instead.

## Signature

`getCapabilities() → Promise.<CapabilitiesResult>`

**Returns:** [CapabilitiesResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-capabilitiesresult.md) — Represents the result type for the rep capabilities.
