---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd8598cf64db5b553da87cb2b4793fd21e8f3cd605559143371596258880c85a
title: init
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-interface-init.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-init.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4fbb30b5a27a703bb2dd0eb42479222d54d546aee6de1252501604a771eb05e7
products:
  - Service Cloud
---

# init

Initialize the Connector API Interface.

## Signature

`init(connectorConfig) → Promise.<InitResult>`

**Returns:** [InitResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-initresult.md) — Represents the result type for the init call.

## Parameters

| Field           | Type   | Description                                                                                   |
| --------------- | ------ | --------------------------------------------------------------------------------------------- |
| connectorConfig | object | This object includes the entire call center configuration along with the values listed below. |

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
