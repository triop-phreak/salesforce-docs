---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5105e79d5f2336706782e4e039529227d43e00867cc7961d9cde504a6e077289
title: "Type Alias: OrgStateInfo"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/type-aliases/OrgStateInfo.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/OrgStateInfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6cede2061fb0b72fef0932ee189a7764299f852d318df97c1087daa89cdbe20e
products:
  - Tableau Next
---
# Type Alias: OrgStateInfo

> **OrgStateInfo**: `object`

Represents the authentication state and reason for a Salesforce org.

**Multi-org Context:** Each org in a multi-org configuration has its own `OrgStateInfo` tracked in the `orgStates` map of `BootstrapResponse` and `LogoutResponse`.

## Type declaration

### reason

> **reason**: `string`

Required. The reason for the current state.

### redirectOrigin?

> `optional` **redirectOrigin**: `string`

The origin extracted from redirectUrl (only present when redirectUrl is provided).

### redirectUrl?

> `optional` **redirectUrl**: `string`

The redirect URL for authentication (only present when state is AUTH_REDIRECT).

### state

> **state**: `string`

Required. The current authentication state of the org.
