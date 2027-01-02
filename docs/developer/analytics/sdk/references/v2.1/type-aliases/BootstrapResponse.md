---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c507973ec8a01528e16fc46f926d23ee0c08eca3c852845f7b46310623997a7
title: "Type Alias: BootstrapResponse"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/type-aliases/BootstrapResponse.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/BootstrapResponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e4d120104d1c537d63af58007be4a3dca6fd121767bdffcb954f72f30571ace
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

> `optional` **orgStates**: [`OrgStatesMap`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/OrgStatesMap.md)

A map of org(s) response statuses.

### status

> **status**: [`Status`](https://developer.salesforce.com/docs/analytics/sdk/references/enumerations/Status.md)

Required. The response status.
