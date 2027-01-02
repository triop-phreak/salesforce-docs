---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aafb3fe34d387032e89a5fa7562af9150677f28a2a7c4f4be869a22c1af94129
title: getRedirectCode()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/pagereference/apex-system-pagereference-getredirectcode.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-system-pagereference-getredirectcode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb35dfaaa025c3a2ab1eb7eb2ddd3b5c56b87d8c31eb71be016d677dc940fa0f
products:
  - Salesforce Platform
---

# getRedirectCode()

Returns the HTTP redirect code used when [getRedirect()](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-system-pagereference-getredirect.md) is set to `true` for the PageReference object.

## Signature

`public Integer getRedirectCode()`



## Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md)

Possible Values:

-   0 — Redirect using the default redirect action for this PageReference. Typically a JavaScript-based redirection or HTTP 302.

    **note:** [Site URLRewriter Interface](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-site-urlrewriter.html) implementations pointing to a PageReference with a _redirectCode_ of 0 are not redirected.

-   301 — Moved Permanently. Redirect users by sending an HTTP GET request to the target location. Includes instructions to update any references to the requested URL with the target location.
-   302 — Moved Temporarily. Redirect users by sending an HTTP GET request to the target location. Because the redirection is temporary, it doesn’t include update instructions.
-   303 — See Other. Redirect users by sending an HTTP GET request to the target location. Not commonly used. Useful when the client sends a POST request and you want the client to call the new web page using a GET request instead of a POST request.
-   307 — Temporary Redirect. Send the same HTTP request, regardless of the HTTP method, to the target location. Because the redirection is temporary, it doesn’t include update instructions.
-   308 — Permanent Redirect. Send the same HTTP request, regardless of the HTTP method, to the target location. Includes instructions to update any references to the requested URL with the target location.

