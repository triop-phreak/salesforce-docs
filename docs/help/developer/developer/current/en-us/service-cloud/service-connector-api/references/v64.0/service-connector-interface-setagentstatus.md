---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6a064ed2edff914d0725f0f3f6f7566b1bb1758d3831afae76b2e0f0687bc5c
title: setAgentStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-interface-setagentstatus.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-setagentstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f484dab49b72e0b8467441d28569b481b80a4d552abe3bb24ef45351887fe308
products:
  - Service Cloud
---

# setAgentStatus

Set status information for the rep.

## Signature

`setAgentStatus(agentStatus, statusInfo, enqueueNextState) → Promise.<GenericResult>`

**Returns:** [GenericResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-genericresult.md) — Represents a generic result type for a Connector API function.

## Parameters

| Field            | Type    | Description                                                                                                            |
| ---------------- | ------- | ---------------------------------------------------------------------------------------------------------------------- |
| agentStatus      | string  | The rep status, as configured in Salesforce.                                                                           |
| statusInfo       | object  | Additional information about the rep status.                                                                           |
| enqueueNextState | boolean | Indicates whether the state should be enqueued, which updates the rep's status after a call ends. Defaults to `false`. |
