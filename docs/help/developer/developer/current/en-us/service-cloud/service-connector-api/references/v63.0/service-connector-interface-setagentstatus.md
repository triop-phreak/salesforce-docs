---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e9a6a4cda459e29977e9fe398090a1cbac2ec12a8fcdd9da8e6c254a4bc3d20
title: setAgentStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-interface-setagentstatus.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-setagentstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 447d8686ced21896184573efbf127647c9793d86192ca25bc5e770741fdfbc3b
products:
  - Service Cloud
---

# setAgentStatus

Set status information for the agent.

## Signature

`setAgentStatus(agentStatus, agentStatusInfo) → Promise.<GenericResult>`

**Returns:** [GenericResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-genericresult.md) — Represents a generic result type for a Connector API function.

## Parameters

| Field            | Type    | Description                                                                                                              |
| ---------------- | ------- | ------------------------------------------------------------------------------------------------------------------------ |
| agentStatus      | string  | The agent status, as configured in Salesforce.                                                                           |
| agentStatusInfo  | object  | Additional information about the agent status.                                                                           |
| enqueueNextState | boolean | Indicates whether the state should be enqueued, which updates the agent's status after a call ends. Defaults to `false`. |
