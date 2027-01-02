---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ac1dd1020db7c60ecbae4d020355b14845eb148941a2034dadb9bceec94272f
title: "Type Alias: LogoutResponse"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1/type-aliases/LogoutResponse.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/LogoutResponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 650ef355085da99a51f8aa85e6d44b8cafdf242f6702f8ad6c2aaa73d9f6565a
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

> `optional` **orgStates**: [`OrgStatesMap`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/OrgStatesMap.md)

The `OrgStatesMap` with org(s) statuses.

### status

> **status**: [`Status`](https://developer.salesforce.com/docs/analytics/sdk/references/enumerations/Status.md)

Required. The response status.
