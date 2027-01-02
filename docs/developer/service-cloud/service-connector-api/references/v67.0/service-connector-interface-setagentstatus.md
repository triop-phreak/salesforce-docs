---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4d9e968806b4095d3d8629af1950afeb8cfb1f3ce604423e1692152c4962541
title: setAgentStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-interface-setagentstatus.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-setagentstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c50a83e19d8d892384911c1114b6a362b508ab11c84b58d5e348e2b7961bee98
products:
  - Service Cloud
---

# setAgentStatus

Set status information for the rep.

## Signature

`setAgentStatus(agentStatus, statusInfo, enqueueNextState) → Promise.<GenericResult>`

**Returns:** [GenericResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-genericresult.md) — Represents a generic result type for a Connector API function.

## Parameters

| Field            | Type    | Description                                                                                                            |
| ---------------- | ------- | ---------------------------------------------------------------------------------------------------------------------- |
| agentStatus      | string  | The rep status, as configured in Salesforce.                                                                           |
| statusInfo       | object  | Additional information about the rep status.                                                                           |
| enqueueNextState | boolean | Indicates whether the state should be enqueued, which updates the rep's status after a call ends. Defaults to `false`. |
