---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13f43a6042832b9f6fc1d74fe584600567ee84b0f2652ef0e338f9343312677b
title: getCapabilities
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-interface-getcapabilities.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-getcapabilities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40ceb3bfc1e05336c949acd92c7164b7ad12d450779eb8491e2e97265b8facfc
products:
  - Service Cloud
---

# getCapabilities

Get the partner telephony capabilities.

## Availability

This method is available in API version 61.0 and earlier. In API version 62.0 and later, use [getSharedCapabilities](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-getsharedcapabilities.md) or [getVoiceCapabilities](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-getvoicecapabilities.md) instead.

## Signature

`getCapabilities() → Promise.<CapabilitiesResult>`

**Returns:** [CapabilitiesResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-capabilitiesresult.md) — Represents the result type for the rep capabilities.
