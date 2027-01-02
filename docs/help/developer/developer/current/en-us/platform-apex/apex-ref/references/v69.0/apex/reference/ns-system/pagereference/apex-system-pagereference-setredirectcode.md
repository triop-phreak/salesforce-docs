---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 915cd8765f2eec61d64dec8a19e5e979ec7caa23192eb8519a0a57df05027fa8
title: setRedirectCode(redirectCode)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/pagereference/apex-system-pagereference-setredirectcode.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-system-pagereference-setredirectcode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d30cc01a9a38f44af347814c7f17091406bd1f8bb0e4e4a30131c3915576fd6
products:
  - Salesforce Platform
---

# setRedirectCode(redirectCode)

Sets the HTTP redirect code to use for the PageReference object when [setRedirect(redirect)](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-system-pagereference-setredirect.md) is set to `true`.

## Signature

`public System.PageReference setRedirectCode(Integer redirectCode)`



## Parameters

-   **_redirectCode_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md)

    Valid values:

    -   0 — Redirect using the default redirect action for this PageReference. Typically a JavaScript-based redirection or HTTP 302.

        **note:** [Site URLRewriter Interface](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-site-urlrewriter.html) implementations pointing to a PageReference with a _redirectCode_ of 0 are not redirected.

    -   301 — Moved Permanently. Redirect users by sending an HTTP GET request to the target location. Includes instructions to update any references to the requested URL with the target location.
    -   302 — Moved Temporarily. Redirect users by sending an HTTP GET request to the target location. Because the redirection is temporary, it doesn’t include update instructions.
    -   303 — See Other. Redirect users by sending an HTTP GET request to the target location. Not commonly used. Useful when the client sends a POST request and you want the client to call the new web page using a GET request instead of a POST request.
    -   307 — Temporary Redirect. Send the same HTTP request, regardless of the HTTP method, to the target location. Because the redirection is temporary, it doesn’t include update instructions.
    -   308 — Permanent Redirect. Send the same HTTP request, regardless of the HTTP method, to the target location. Includes instructions to update any references to the requested URL with the target location.
    If the redirect code contains an invalid integer, an error message is displayed when `PageReference` is used by Salesforce for redirection.


## Return Value

Type: [System.PageReference](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-system-pagereference.md)

