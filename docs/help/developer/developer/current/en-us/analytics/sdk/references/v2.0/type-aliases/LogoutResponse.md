---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82c85e4fee4aca56f5b76044275d53f5c675bf175a696142cd5cda2ff6cbef0a
title: "Type Alias: LogoutResponse"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/type-aliases/LogoutResponse.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/LogoutResponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90705f3f1d4ec602fb852931c862d791d5b39ad94e4dc0ff9430d544332827b6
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

> `optional` **orgStates**: [`OrgStatesMap`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/OrgStatesMap.md)

The `OrgStatesMap` with org(s) statuses.

### status

> **status**: [`Status`](https://developer.salesforce.com/docs/analytics/sdk/references/enumerations/Status.md)

Required. The response status.
