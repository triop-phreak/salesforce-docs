---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0845cca4f9fcc5f5fe46ce037f4984b401a57892dea05c22950cedae34b97778
title: setAgentStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-interface-setagentstatus.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-setagentstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 650386c80a82e25d42f4f2e608ac529bdbdc2d027ad90d3e6a0b455b0b450f1c
products:
  - Service Cloud
---

# setAgentStatus

Set status information for the rep.

## Signature

`setAgentStatus(agentStatus, statusInfo, enqueueNextState) → Promise.<GenericResult>`

**Returns:** [GenericResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-genericresult.md) — Represents a generic result type for a Connector API function.

## Parameters

| Field            | Type    | Description                                                                                                            |
| ---------------- | ------- | ---------------------------------------------------------------------------------------------------------------------- |
| agentStatus      | string  | The rep status, as configured in Salesforce.                                                                           |
| statusInfo       | object  | Additional information about the rep status.                                                                           |
| enqueueNextState | boolean | Indicates whether the state should be enqueued, which updates the rep's status after a call ends. Defaults to `false`. |
