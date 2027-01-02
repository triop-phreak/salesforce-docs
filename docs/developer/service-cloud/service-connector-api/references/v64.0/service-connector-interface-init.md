---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3b9cab88949c178c862435f807cddaf106362524b98f681ae0f7643a5966072
title: init
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-interface-init.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-init.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 211e748d85cac647f330d64a10dd7197a364c0f3c63ae4107a73bdd4d726d6ae
products:
  - Service Cloud
---

# init

Initialize the Connector API Interface.

## Signature

`init(connectorConfig) → Promise.<InitResult>`

**Returns:** [InitResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-initresult.md) — Represents the result type for the init call.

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
