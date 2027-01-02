---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30473dd799876b5048d9c93afff1126843464e591618763c67ac3ee4b6ba4015
title: "Type Alias: BootstrapResponse"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/type-aliases/BootstrapResponse.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/BootstrapResponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3270bdb45854ade7b8c8becc2c551fc01a4473041510e8492dd922faadd7dbf4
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

> `optional` **orgStates**: [`OrgStatesMap`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/OrgStatesMap.md)

A map of org(s) response statuses.

### status

> **status**: [`Status`](https://developer.salesforce.com/docs/analytics/sdk/references/enumerations/Status.md)

Required. The response status.
