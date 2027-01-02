---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0cc59e7b30b20f36747fb392646da31c7c3e90d42ca80074c3cca74beaeb44a3
title: init
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-interface-init.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-init.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c33d49c36a2a01fc3e8c4355a93468e675d101e03aba08a98a36cc6a34ea016b
products:
  - Service Cloud
---

# init

Initialize the Connector API Interface.

## Signature

`init(connectorConfig) → Promise.<InitResult>`

**Returns:** [InitResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-initresult.md) — Represents the result type for the init call.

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
