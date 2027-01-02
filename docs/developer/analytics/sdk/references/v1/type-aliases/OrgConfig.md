---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae2f7f000980fd48768933ecac45851e6dd9e7690b4026f252fda237fd2f9c88
title: "Type Alias: OrgConfig"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1/type-aliases/OrgConfig.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/OrgConfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d3b6d7efe70c6479333339cd061220a020e9eddfab53db6c52029f23face160
products:
  - Tableau Next
---
# Type Alias: OrgConfig

> **OrgConfig**: `object`

Represents the configuration needed to connect to a Salesforce org.

When using `orgConfigs` in `AnalyticsSdkConfig`, each `OrgConfig` represents one org. The `orgUrl` must be a Lightning URL (e.g., `https://yourorg.lightning.force.com`).

## Type declaration

### authCredential

> **authCredential**: `string`

Required. The credential to use for authentication. For example, a Frontdoor URL or a generated access token.

### orgUrl

> **orgUrl**: `string`

Required. The URL for the Salesforce org. Must be a Lightning URL (e.g., `https://yourorg.lightning.force.com`).

### reason?

> `optional` **reason**: `string`

The reason for this org authentication state. For example, why did authentication fail. Contains error details when initialization or logout fails. Set by the SDK in response objects.

### state?

> `optional` **state**: [`OrgStates`](https://developer.salesforce.com/docs/analytics/sdk/references/enumerations/OrgStates.md) \| [`ErrorCode`](https://developer.salesforce.com/docs/analytics/sdk/references/enumerations/ErrorCode.md) \| `string`

The org status. This is represented as either a `OrgStates` or `ErrorCode` enum value. Indicates the current state of the org (e.g., `OrgStates.INITIALIZATION_SUCCESS`, `OrgStates.INITIALIZATION_ERROR`, `OrgStates.LOGGED_OUT`). Set by the SDK in response objects.
