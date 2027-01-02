---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7671773463044d70d0e6dc4ac5fe8c864d3ca8215eed62845734e02f637e309
title: "Function: reAuthenticateSession()"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/functions/reAuthenticateSession.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/reAuthenticateSession.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20cb4ea1fe391ffe88462722e4c42ce5dee1a43c1500193ca1918a5cf2f46dc0
products:
  - Tableau Next
---
# Function: reAuthenticateSession()

> **reAuthenticateSession**(`orgUrl`, `authCredential`): `Promise`\<`void`\>

Re-establishes an expired Salesforce session on the existing Lightning Out application.
This preserves mounted analytics components and avoids creating a second application wrapper.

## Parameters

• **orgUrl**: `string`

The initialized Salesforce org URL.

• **authCredential**: `string`

A fresh frontdoor URL or equivalent session credential URL.

## Returns

`Promise`\<`void`\>

Resolves after Lightning Out reloads its authentication iframe.
