---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e9f2f33b7241167b54d42a75928a6332d617cec5784d8c9b12ad9907e12a9d7
title: getCapabilities
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-interface-getcapabilities.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-getcapabilities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a344aee5b96a757656d96bd350af4f343883f647ea0ceded494118d4cc540726
products:
  - Service Cloud
---

# getCapabilities

Get the partner telephony capabilities.

## Availability

This method is available in API version 61.0 and earlier. In API version 62.0 and later, use [getSharedCapabilities](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-getsharedcapabilities.md) or [getVoiceCapabilities](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-getvoicecapabilities.md) instead.

## Signature

`getCapabilities() → Promise.<CapabilitiesResult>`

**Returns:** [CapabilitiesResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-capabilitiesresult.md) — Represents the result type for the agent capabilities.
