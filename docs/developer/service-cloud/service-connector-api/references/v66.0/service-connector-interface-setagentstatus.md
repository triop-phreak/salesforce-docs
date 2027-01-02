---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5a5a2a3988dd5e826b2f429a7b7d619c6d2a4a8e72a60f2b826dc72710ea2c1
title: setAgentStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-interface-setagentstatus.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-setagentstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3074c8d0c557d16d15abc7620042ba24fc2f73834d8a10a3dfd205c451195f76
products:
  - Service Cloud
---

# setAgentStatus

Set status information for the rep.

## Signature

`setAgentStatus(agentStatus, statusInfo, enqueueNextState) → Promise.<GenericResult>`

**Returns:** [GenericResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-genericresult.md) — Represents a generic result type for a Connector API function.

## Parameters

| Field            | Type    | Description                                                                                                            |
| ---------------- | ------- | ---------------------------------------------------------------------------------------------------------------------- |
| agentStatus      | string  | The rep status, as configured in Salesforce.                                                                           |
| statusInfo       | object  | Additional information about the rep status.                                                                           |
| enqueueNextState | boolean | Indicates whether the state should be enqueued, which updates the rep's status after a call ends. Defaults to `false`. |
