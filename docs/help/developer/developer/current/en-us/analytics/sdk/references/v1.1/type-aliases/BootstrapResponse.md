---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d3d47b2536c865114d8be9f2d4ad0310e9450619c3fecba364441b0141f1b19
title: "Type Alias: BootstrapResponse"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1.1/type-aliases/BootstrapResponse.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/BootstrapResponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee6eb2e82f0c2e8e768323b99cd9794ef59bd3ef82e5cb2e7c7ac9d4e311346c
products:
  - Tableau Next
---
# Type Alias: BootstrapResponse

> **BootstrapResponse**: `object`

Response type for SDK initialization operations.

**Multi-org Response:** In multi-org scenarios, `orgStates` contains the status of each org:
- `OrgStates.INITIALIZATION_SUCCESS` - Org initialized successfully
- `OrgStates.INITIALIZATION_ERROR` - Org initialization failed (check `reason` for details)
- `OrgStates.AUTH_REDIRECT` - Authentication redirect required (check `redirectUrl` in `OrgStateInfo` for the redirect URL)

The `status` field indicates overall result:
- `Status.SUCCESS` - All orgs initialized successfully
- `Status.PARTIAL_SUCCESS` - Some orgs initialized successfully (multi-org only)
- `Status.FAILURE` - All orgs failed to initialize or require redirect

## Type declaration

### message

> **message**: `string`

Required. The response message.

### orgStates?

> `optional` **orgStates**: [`OrgStatesMap`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/OrgStatesMap.md)

A map of org(s) response statuses.

### status

> **status**: [`Status`](https://developer.salesforce.com/docs/analytics/sdk/references/enumerations/Status.md)

Required. The response status.
