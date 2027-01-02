---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6039ed4c4dbf360a3d2591c5223bfb6c512ad556aaad3a77555767395257ad3d
title: AgentVendorStatusInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-agentvendorstatusinfo.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-agentvendorstatusinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d60e838ff2ad48863e111fab0668dbe86e2ce9612f5c402cfc02a5f4d105439
products:
  - Service Cloud
---

# AgentVendorStatusInfo

Represents the rep’s vendor-side status information.

## Signature

`AgentVendorStatusInfo`

## Fields

| Field      | Type   | Description                                                             | Required |
| ---------- | ------ | ----------------------------------------------------------------------- | -------- |
| statusId   | string | Unique identifier for the vendor status (for example, an ARN).          | No       |
| statusType | string | The availability state category (for example, `routable` or `offline`). | No       |
| statusName | string | Human-readable label for the rep’s current status.                      | No       |
