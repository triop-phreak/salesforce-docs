---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 683c1b6d79db4b1eca25fa8c3736f6aaf574b8ec6d73fefc3cae8e0ff7e414ed
title: "Type Alias: AnalyticsSdkConfig"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1/type-aliases/AnalyticsSdkConfig.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/AnalyticsSdkConfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2a147fa45d503938c5d3b6493632ee0ad7fa04be84a074f635b092183ba8c05
products:
  - Tableau Next
---
# Type Alias: AnalyticsSdkConfig

> **AnalyticsSdkConfig**: `object`

Defines the configuration options for the Analytics SDK.

## Multi-org Configuration

For multi org scenarios, use the `orgConfigs` array instead of `orgUrl` and `authCredential`:

```typescript
const config: AnalyticsSdkConfig = {
  orgConfigs: [
    {
      orgUrl: 'https://org1.lightning.force.com',
      authCredential: 'https://org1.salesforce.com/secur/frontdoor.jsp?sid=123...'
    },
    {
      orgUrl: 'https://org2.lightning.force.com',
      authCredential: 'https://org2.salesforce.com/secur/frontdoor.jsp?sid=123...'
    }
  ]
};
```

**note:** Each `orgUrl` in `orgConfigs` must be a Lightning URL (e.g., `https://yourorg.lightning.force.com`), not the `my.salesforce.com` domain URL.


## Type declaration

### authCredential?

> `optional` **authCredential**: `string`

The auth credential for authentication.

### debug?

> `optional` **debug**: `boolean`

Indicates whether debug mode is enabled (`true`) or not (`false`). Default is `false`.

### orgConfigs?

> `optional` **orgConfigs**: [`OrgConfig`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/OrgConfig.md)[]

Required array of org configurations for multi org scenarios. Each `orgUrl` must be a Lightning URL (e.g., `https://yourorg.lightning.force.com`).

### orgUrl?

> `optional` **orgUrl**: `string`

The org URL.
