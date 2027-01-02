---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b613fbc0ea69072f025875ecea34095964d86f0bac055ad4c20bc71e9d14373
title: "Type Alias: OrgStateInfo"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1/type-aliases/OrgStateInfo.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/OrgStateInfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a134b971eb95b4c32f4c17f1c2fba923630ebd58677ec30e2d50b6ebd59e384b
products:
  - Tableau Next
---
# Type Alias: OrgStateInfo

> **OrgStateInfo**: `object`

Represents the authentication state and reason for a Salesforce org.

Each org in a multi org configuration has its own `OrgStateInfo` tracked in the `orgStates` map of `BootstrapResponse` and `LogoutResponse`.

## Type declaration

### reason

> **reason**: `string`

Required. The reason for the current state.

### state

> **state**: `string`

Required. The current authentication state of the org.
