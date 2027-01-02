---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 784dc8b0b2ee0d82a7617f0b05d961417379e17f7d11f77d27f3379865785bdf
title: init
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-interface-init.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-init.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 914152d2d0ddc900d80b46517fd07bfdcdd3c6c606b3cce768eaecf4bccb6c02
products:
  - Service Cloud
---

# init

Initialize the Connector API Interface.

## Signature

`init(connectorConfig) → Promise.<InitResult>`

**Returns:** [InitResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-initresult.md) — Represents the result type for the init call.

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
