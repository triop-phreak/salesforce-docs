---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec7bfc4ccac85a44d2f137a038ff395409cf2fbe1cfa934ecabd1235c6f8c307
title: "Type Alias: LogoutResponse"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/type-aliases/LogoutResponse.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/LogoutResponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa338c21cc589541eb4e1cab98afb3ac65470b5e3773fb350f83dd7b11f46540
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

> `optional` **orgStates**: [`OrgStatesMap`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/OrgStatesMap.md)

The `OrgStatesMap` with org(s) statuses.

### status

> **status**: [`Status`](https://developer.salesforce.com/docs/analytics/sdk/references/enumerations/Status.md)

Required. The response status.
