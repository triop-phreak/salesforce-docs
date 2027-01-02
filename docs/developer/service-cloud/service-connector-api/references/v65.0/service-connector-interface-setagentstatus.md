---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1888f400aeae11b8340db3b18765603f1e4d6c64f134ac66f9ea2273e502edba
title: setAgentStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-interface-setagentstatus.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-setagentstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3e081e2fd49b9b285580c9ddebf946ee19d973faaa35033fc6c8bff8cc0208d
products:
  - Service Cloud
---

# setAgentStatus

Set status information for the rep.

## Signature

`setAgentStatus(agentStatus, statusInfo, enqueueNextState) → Promise.<GenericResult>`

**Returns:** [GenericResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-genericresult.md) — Represents a generic result type for a Connector API function.

## Parameters

| Field            | Type    | Description                                                                                                            |
| ---------------- | ------- | ---------------------------------------------------------------------------------------------------------------------- |
| agentStatus      | string  | The rep status, as configured in Salesforce.                                                                           |
| statusInfo       | object  | Additional information about the rep status.                                                                           |
| enqueueNextState | boolean | Indicates whether the state should be enqueued, which updates the rep's status after a call ends. Defaults to `false`. |
