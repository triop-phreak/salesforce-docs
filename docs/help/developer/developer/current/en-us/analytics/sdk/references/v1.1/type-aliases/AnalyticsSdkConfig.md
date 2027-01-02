---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aef166bf2b1eeab482908c50be0c28f94a2c52122586667f0d6c13162640a3bb
title: "Type Alias: AnalyticsSdkConfig"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1.1/type-aliases/AnalyticsSdkConfig.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/AnalyticsSdkConfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2dba3adbf7e11e92d2b519e70cad81a6ac783184851b44c02f087ca09487f6d
products:
  - Tableau Next
---
# Type Alias: AnalyticsSdkConfig

> **AnalyticsSdkConfig**: `object`

Defines the configuration options for the Analytics SDK.

## Multi-org Configuration

For multi-org scenarios, use the `orgConfigs` array instead of `orgUrl` and `authCredential`:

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

**Note:** Each `orgUrl` in `orgConfigs` must be a Lightning URL (e.g., `https://yourorg.lightning.force.com`), not the my.salesforce.com domain URL.

## Type declaration

### authCredential?

> `optional` **authCredential**: `string`

The auth credential for authentication.

### debug?

> `optional` **debug**: `boolean`

Indicates whether debug mode is enabled (`true`) or not (`false`). Default is `false`.

### orgConfigs?

> `optional` **orgConfigs**: [`OrgConfig`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/OrgConfig.md)[]

Required array of org configurations for multi-org scenarios. Each `orgUrl` must be a Lightning URL (e.g., `https://yourorg.lightning.force.com`).

### orgUrl?

> `optional` **orgUrl**: `string`

The org URL.
