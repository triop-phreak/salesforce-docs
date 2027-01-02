---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb05bd3f8df491f7b47661ea13e4376ae7b5f268f3a8333673686738a73366e3
title: StateChangeResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-statechangeresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-statechangeresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 819a46dcc464c6fd94992b5d0c768c852a7df16994e9fa7080cfe9a5e9a38913
products:
  - Service Cloud
---

# StateChangeResult

For Amazon Connect, represents a change in the rep’s vendor-side state.

## Signature

`StateChangeResult`

## Fields

| Field              | Type                                                                        | Description                           | Required |
| ------------------ | --------------------------------------------------------------------------- | ------------------------------------- | -------- |
| newVendorStateInfo | [AgentVendorStatusInfo](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-agentvendorstatusinfo.md) | The vendor state after the change.    | No       |
| oldVendorStateInfo | [AgentVendorStatusInfo](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-agentvendorstatusinfo.md) | The vendor state prior to the change. | No       |
