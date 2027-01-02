---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd5233eb679804d75fd6680fc7c70485dd9de760ee3b79f7227525275f721171
title: Set an Authorization or Session Header
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/basics/asynch-api-basics-session-header.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-basics-session-header.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0389e9156d13b9deb68143f625863f415b8a995258c92ce894f215388265306e
products:
  - Salesforce Platform
---

# Set an Authorization or Session Header

All Bulk API requests must contain one of these headers:

- `Authorization`: An OAuth access token from any OAuth 2.0 flow that other Salesforce REST APIs support. Use the `Bearer` prefix for standard access tokens, or the `DPoP` prefix for DPoP-bound access tokens. Starting in Spring '27, the header also accepts JWT-based access tokens. JWT-based access tokens aren't supported in the `X-SFDC-Session` header.
- `X-SFDC-Session` (legacy): A session ID or access token, without a prefix. For new integrations, use `Authorization`.

**warning:** SOAP API `login()` is being retired. Integrations that use `X-SFDC-Session` or a session ID from `login()` must migrate to OAuth 2.0 through an external client app. See [Platform SOAP API login() Retirement & new Security Requirements](https://help.salesforce.com/s/articleView?id=005132110&type=1) in _Salesforce Help_.

## Use the Authorization Header

This example shows a request with a standard access token.

```xml
POST /services/async/68.0/job/ HTTP/1.1
Content-Type: application/xml; charset=UTF-8
Accept: application/xml
Authorization: Bearer 00DSG00000slUEr!AQEA...
Host: MyDomainName.my.salesforce.com
```

## Use DPoP with the Authorization Header

If the external client app or connected app has the **Require DPoP (Demonstrating Proof-of-Possession)** setting enabled, send the DPoP-bound access token in the `Authorization` header with the `DPoP` prefix, and send a signed DPoP proof in the `DPoP` header. For proof generation, see [OAuth 2.0 DPoP Guide](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_dpop_guide.htm&type=5) in _Salesforce Help_.

```xml
POST /services/async/68.0/job/ HTTP/1.1
Content-Type: application/xml; charset=UTF-8
Accept: application/xml
Authorization: DPoP 00DSG00000slUEr!AQEA...
DPoP: eyJ0eXAiOiJkcG9wK2p3dCIs...
Host: MyDomainName.my.salesforce.com
```

**important:** DPoP works only with the `Authorization` header. If a request includes `X-SFDC-Session`, Salesforce uses the `X-SFDC-Session` value and ignores the `Authorization` and `DPoP` headers. To use DPoP, remove `X-SFDC-Session` from your requests.

| Headers in the request                                 | Header that Salesforce uses                                                  |
| ------------------------------------------------------ | ---------------------------------------------------------------------------- |
| `X-SFDC-Session` only                                  | `X-SFDC-Session`, without DPoP                                               |
| `Authorization` only                                   | `Authorization`                                                              |
| `Authorization` and `DPoP`                             | `Authorization`, with DPoP proof validation                                  |
| `X-SFDC-Session` with `Authorization`, `DPoP`, or both | `X-SFDC-Session` only. The `Authorization` and `DPoP` values have no effect. |

## Use the X-SFDC-Session Header (Legacy)

Use this header only for existing integrations that you haven’t migrated to OAuth yet. This example shows a request with a session ID from the SOAP API `login()` call, which is available in API version 64.0 and earlier.

```xml
POST /services/async/64.0/job/ HTTP/1.1
Content-Type: application/xml; charset=UTF-8
Accept: application/xml
User-Agent: Salesforce Web Service Connector For Java/1.0
X-SFDC-Session: sessionId
Host: MyDomainName.my.salesforce.com
Connection: keep-alive
Content-Length: 135

<?xml version="1.0" encoding="UTF-8"?>
<jobInfo
   xmlns="http://www.force.com/2009/06/asyncapi/dataload">
 <operation>insert</operation>
 <object>Account</object>
</jobInfo>
```

**See Also**

- [Quick Start: Bulk API 2.0](https://developer.salesforce.com/docs/platform/api-asynch/quickstart/asynch-api-quickstart.md)
- [Sample Client Application Using Java](https://developer.salesforce.com/docs/platform/api-asynch/code/asynch-api-code.md)
