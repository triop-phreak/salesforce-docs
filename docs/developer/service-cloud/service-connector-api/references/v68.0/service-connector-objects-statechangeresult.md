---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce4d1d478f8558c153f99c7b16f690541181ca31c6975eb3838aa721161a2df5
title: StateChangeResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-objects-statechangeresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-statechangeresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6fc8539bc18311801e5867667899b624792c5263c102a339e8f8e523e0cb096
products:
  - Service Cloud
---

# StateChangeResult

For Amazon Connect, represents a change in the rep’s vendor-side state.

## Signature

`StateChangeResult`

## Fields

| Field              | Type                  | Description                                        |
| ------------------ | --------------------- | -------------------------------------------------- |
| newVendorStateInfo | AgentVendorStatusInfo | The vendor state after the change. Required: No    |
| oldVendorStateInfo | AgentVendorStatusInfo | The vendor state prior to the change. Required: No |
