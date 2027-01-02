---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9664066c358e64c7f33d93ebc47d310153233c62057ca5d3672d929b0f626ce
title: getCapabilities
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-interface-getcapabilities.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-getcapabilities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d29cfbe8d1368534142ee5a7f5d3d814fa4b2bf3c30bd5f67c23d5ceffe4e163
products:
  - Service Cloud
---

# getCapabilities

Get the partner telephony capabilities.

## Availability

This method is available in API version 61.0 and earlier. In API version 62.0 and later, use [`getSharedCapabilities`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-getsharedcapabilities.md) or [`getVoiceCapabilities`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-getvoicecapabilities.md) instead.

## Signature

`getCapabilities() → Promise.<CapabilitiesResult>`

**Returns:** [CapabilitiesResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-capabilitiesresult.md) — Represents the result type for the rep capabilities.
