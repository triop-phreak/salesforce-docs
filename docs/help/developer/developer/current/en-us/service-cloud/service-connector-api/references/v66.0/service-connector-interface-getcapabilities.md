---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a9c2982a4141ad6c643e9f1a1e65b96c660163e7790da0699feb8763651e687
title: getCapabilities
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-interface-getcapabilities.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-getcapabilities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 611f021e59d8943fb26f59243640307b7dc050f924685b29832f9058136af2db
products:
  - Service Cloud
---

# getCapabilities

Get the partner telephony capabilities.

## Availability

This method is available in API version 61.0 and earlier. In API version 62.0 and later, use [`getSharedCapabilities`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-getsharedcapabilities.md) or [`getVoiceCapabilities`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-getvoicecapabilities.md) instead.

## Signature

`getCapabilities() → Promise.<CapabilitiesResult>`

**Returns:** [CapabilitiesResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-capabilitiesresult.md) — Represents the result type for the rep capabilities.
