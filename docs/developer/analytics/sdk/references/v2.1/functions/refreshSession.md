---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00db3eb5bbde6b2db00e56e9986b95df594150489df38cb700add7729e2d76ca
title: "Function: refreshSession()"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/functions/refreshSession.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/refreshSession.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e33fbf810b94ca66798b76e797d3f3ea443f2b7ee5dd43dbb0992326ec970cea
products:
  - Tableau Next
---
# Function: refreshSession()

> **refreshSession**(`orgUrl`): `Promise`\<`void`\>

Extends an active Salesforce session for an initialized org.
Concurrent calls return the same in-flight Promise supplied by Lightning Out.

## Parameters

• **orgUrl**: `string`

The initialized Salesforce org URL.

## Returns

`Promise`\<`void`\>

Resolves after Lightning Out reloads its hidden authentication iframe.
