---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a63505c06ea814d7a10a81e3efbcf44b1c179e9d14590f0a31852126acbbe13f
title: "Function: getSessionExpiry()"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/functions/getSessionExpiry.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/getSessionExpiry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fea40a892a299d0a856cd9487d243dc99241e57834bb9322e0c398b683c24929
products:
  - Tableau Next
---
# Function: getSessionExpiry()

> **getSessionExpiry**(`orgUrl`): `Promise`\<`number`\>

Returns the remaining Salesforce session lifetime in seconds for an initialized org.
Concurrent calls return the same in-flight Promise supplied by Lightning Out.

## Parameters

• **orgUrl**: `string`

The initialized Salesforce org URL.

## Returns

`Promise`\<`number`\>

Remaining session lifetime in seconds.
