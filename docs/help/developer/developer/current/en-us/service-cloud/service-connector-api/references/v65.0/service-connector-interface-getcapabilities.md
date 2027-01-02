---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 577c390f4dd9e0eeb6e72693bfbf5c23cc1a73eafd64c319310983cbc6ccd2e7
title: getCapabilities
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-interface-getcapabilities.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-getcapabilities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5584e7dcbc6b9ba7b7be31296bd9b3d8dc6150cfb9e409a55d0313997e6fa05
products:
  - Service Cloud
---

# getCapabilities

Get the partner telephony capabilities.

## Availability

This method is available in API version 61.0 and earlier. In API version 62.0 and later, use [`getSharedCapabilities`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-getsharedcapabilities.md) or [`getVoiceCapabilities`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-getvoicecapabilities.md) instead.

## Signature

`getCapabilities() → Promise.<CapabilitiesResult>`

**Returns:** [CapabilitiesResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-capabilitiesresult.md) — Represents the result type for the rep capabilities.
