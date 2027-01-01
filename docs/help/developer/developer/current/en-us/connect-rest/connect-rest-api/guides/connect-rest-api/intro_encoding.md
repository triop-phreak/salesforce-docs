---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73bc3181a17d9d24ccfd208c8478b329566cc0f1b0d85b035167353be3bdd652
title: Response Body Encoding
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/intro_encoding.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_encoding.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0858b8e8a5129f879fcf8cf4ac2cb02d79438a4e36f5c6cdf0fc34bd974a919c
products:
  - Salesforce Platform
---
# Response Body Encoding

Responses are minimally HTML entity-encoded by default.

These characters are escaped in all strings.

| Character     | Escaped as |
| ------------- | ---------- |
| `<`           | `&lt;`     |
| `>`           | `&gt;`     |
| `"`           | `&quot;`   |
| `'`           | `&#39;`    |
| `\` | `&#92;` |
| `&`           | `&amp;`    |

URL values included in response payloads have special encoding. The main part of the URL is URL-encoded as per [RFC2396](https://www.ietf.org/rfc/rfc2396.txt), and the query string is HTML-form encoded. This encoding cannot be turned off.

**warning:** User-submitted content may not be filtered at input and can come from many sources including third-party mobile and web applications. Process API output for the context in which your app uses the output. Failing to process output can expose applications and users to Cross Site Scripting (XSS) exploits and other problems. These problems can result in data loss, application failure, and exposure of company information.

API output can be used in many contexts. Don’t assume that the default entity encoding is appropriate for all contexts. Using API output inside HTML attribute values, inside URLs, with JavaScript, inside `<script>` tags, and inside CSS all require different encoding. See [the Open Web Application Security Project](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html) for information on how to handle API output in different contexts.

Clients can request raw (unencoded) output. Set the `X-Chatter-Entity-Encoding` HTTP header in a request to `false`.
