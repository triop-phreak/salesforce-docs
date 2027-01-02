---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ccafffc51821ddbc87f2cde12ab98de6a52b399bc810dd25922d95ae52985b0
title: init
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-interface-init.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-init.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49d17b7ab46dd288c2594dd601698f700e134cd358eed541992ac4cf741d8e86
products:
  - Service Cloud
---

# init

Initialize the Connector API Interface.

## Signature

`init(connectorConfig) → Promise.<InitResult>`

**Returns:** [InitResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-initresult.md) — Represents the result type for the init call.

## Parameters

| Field           | Type   | Description                                                                                                  |
| --------------- | ------ | ------------------------------------------------------------------------------------------------------------ |
| connectorConfig | object | This object includes the entire call center configuration along with the following values. See values below. |

#### Values included in `connectorConfig`

- `scvVendorLoginUrl`
- `isACWAllowed`
- `callCenterId`
- `organizationId`
- `scrtUrl`
- `phoneServiceChannelName`
- `callCenterType`
- `phoneServiceChannelId`
- `orgDomainName`
- `userName`
- `userId`
