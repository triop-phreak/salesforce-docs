---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47dae92727045a4c5df03c84cb413dc4f639e09abacbe812b2d7d427dd03fdd0
title: SessionHeader
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/header/sforce-api-header-sessionheader.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-header-sessionheader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d9f363b7a3df4affcffd5da6b3c41e8ff32cc014d59add911b5f38e6ae82e1a
products:
  - Salesforce Platform
---

# SessionHeader

Specifies the session ID or OAuth access token for authentication of all subsequent calls. Get the value from an OAuth 2.0 flow through an external client app or connected app. A session ID from the legacy `login()` call also works, but `login()` is being retired.

**warning:** SOAP API `login()` is being retired. Integrations that get a session ID from `login()` must migrate to OAuth 2.0 through an external client app. See [Platform SOAP API login() Retirement & new Security Requirements](https://help.salesforce.com/s/articleView?id=005132110&type=1) in _Salesforce Help_.

In version 12.0 and later, include the API namespace in the SOAP message associated with this header. The namespace is defined in the enterprise or partner WSDL.

**note:** If the external client app or connected app requires DPoP, the access token in `SessionHeader` is DPoP-bound. Pass the token as is, without a `DPoP` prefix, and include a [DpopProofHeader](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-header-dpopproofheader.md) in the same request.

## API Calls

All calls, including utility calls.

## Fields

### `sessionId`

**Type:** string

**Description:** Session ID or OAuth access token for authentication of subsequent calls.

## Sample Code

See the examples provided for [`login()`](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_login.htm).
