---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8d4863cf245a810812ad0b3e538799b9af778810f07b76129910bb3465ada12
title: StateChangeResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-statechangeresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-statechangeresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20374795a94c38601d130828e2ab58dd68d93b70836628802e2f3faff2385d8b
products:
  - Service Cloud
---

# StateChangeResult

For Amazon Connect, represents a change in the rep’s vendor-side state.

## Signature

`StateChangeResult`

## Fields

| Field              | Type                  | Description                           | Required |
| ------------------ | --------------------- | ------------------------------------- | -------- |
| newVendorStateInfo | AgentVendorStatusInfo | The vendor state after the change.    | No       |
| oldVendorStateInfo | AgentVendorStatusInfo | The vendor state prior to the change. | No       |
