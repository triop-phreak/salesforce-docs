---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88608729f55a55fc056d2016974e3682f9651257e3a4db215d19186b557bc836
title: "Type Alias: BootstrapResponse"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1/type-aliases/BootstrapResponse.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/BootstrapResponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3e4e2520731d577a12bdf29d85e0c4b5a32818a3ab60ac0b720e6f11f6ceff8
products:
  - Tableau Next
---
# Type Alias: BootstrapResponse

> **BootstrapResponse**: `object`

Response type for SDK initialization operations.

In multi org scenarios, `orgStates` contains the status of each org:
- `OrgStates.INITIALIZATION_SUCCESS` - Org initialized successfully
- `OrgStates.INITIALIZATION_ERROR` - Org initialization failed (check `reason` for details)

The `status` field indicates overall result:
- `Status.SUCCESS` - All orgs initialized successfully
- `Status.PARTIAL_SUCCESS` - Some orgs initialized successfully (multi-org only)
- `Status.FAILURE` - All orgs failed to initialize

## Type declaration

### message

> **message**: `string`

Required. The response message.

### orgStates?

> `optional` **orgStates**: [`OrgStatesMap`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/OrgStatesMap.md)

A map of org(s) response statuses.

### status

> **status**: [`Status`](https://developer.salesforce.com/docs/analytics/sdk/references/enumerations/Status.md)

Required. The response status.
