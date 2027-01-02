---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14cbe0b6044b3e0ba2fe1ec90b2982049800536753c5dd606c0c25ff103ab3dd
title: "Type Alias: OrgConfig"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/type-aliases/OrgConfig.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/OrgConfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0bf64ba71560154ccf89e9f63ecdd765daf6ea8922c283238f361ce0133612be
products:
  - Tableau Next
---
# Type Alias: OrgConfig

> **OrgConfig**: `object`

Represents the configuration needed to connect to a Salesforce org.

**Multi-org Note:** When using `orgConfigs` in `AnalyticsSdkConfig`, each `OrgConfig` represents one org. The `orgUrl` must be a Lightning URL (e.g., `https://yourorg.lightning.force.com`).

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

### redirectOrigin?

> `optional` **redirectOrigin**: `string`

The origin extracted from redirectUrl (only present when redirectUrl is provided). Set by the SDK in response objects.

### redirectUrl?

> `optional` **redirectUrl**: `string`

The redirect URL for authentication (only present when state is AUTH_REDIRECT). Set by the SDK in response objects.

### state?

> `optional` **state**: [`OrgStates`](https://developer.salesforce.com/docs/analytics/sdk/references/enumerations/OrgStates.md) \| [`ErrorCode`](https://developer.salesforce.com/docs/analytics/sdk/references/enumerations/ErrorCode.md) \| `string`

The org status. This is represented as either a `OrgStates` or `ErrorCode` enum value. Indicates the current state of the org (e.g., `OrgStates.INITIALIZATION_SUCCESS`, `OrgStates.INITIALIZATION_ERROR`, `OrgStates.LOGGED_OUT`). Set by the SDK in response objects.
