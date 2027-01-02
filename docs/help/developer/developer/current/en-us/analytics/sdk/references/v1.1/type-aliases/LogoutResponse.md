---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f3488a5e0bd37b2e2962d9498ad411e3f22c1c319c1791a459ff014fd1fdb98
title: "Type Alias: LogoutResponse"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1.1/type-aliases/LogoutResponse.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/LogoutResponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2c2173609de17bfbdcd06e82d5a4cf82f806ef2e994e050316d7eb581e4533c
products:
  - Tableau Next
---
# Type Alias: LogoutResponse

> **LogoutResponse**: `object`

Response type for logout calls. Similar to a `BootstrapResponse`, but designed specifically for logout logic.

**Multi-org Logout Response:** In multi-org scenarios, `orgStates` contains the logout status of each org:
- `OrgStates.LOGGED_OUT` - Org logged out successfully
- `OrgStates.LOGGED_OUT_FAILURE` - Logout failed for the org (check `reason` for details)

The `status` field indicates overall result:
- `Status.SUCCESS` - All orgs logged out successfully
- `Status.PARTIAL_SUCCESS` - Some orgs logged out successfully (multi-org only)
- `Status.FAILURE` - All orgs failed to logout or no valid orgs found

## Type declaration

### message

> **message**: `string`

Required. The response message.

### orgStates?

> `optional` **orgStates**: [`OrgStatesMap`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/OrgStatesMap.md)

The `OrgStatesMap` with org(s) statuses.

### status

> **status**: [`Status`](https://developer.salesforce.com/docs/analytics/sdk/references/enumerations/Status.md)

Required. The response status.
