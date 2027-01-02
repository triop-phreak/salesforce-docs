---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fbd880556ccd3eeac97b5e780e186c1877c0065a0e6a36a9ab14dd061fe078f3
title: setRedirect(redirect)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/pagereference/apex-system-pagereference-setredirect.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-system-pagereference-setredirect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 397c0d8b99bb0d0cdfbf373d68e83ba8a877d338eb345d2baeb7e64ec57cd733
products:
  - Salesforce Platform
---

# setRedirect(redirect)

Sets the value of the PageReference object's `redirect` attribute. If set to `true`, a redirect is performed through a client side redirect.

## Signature

`public System.PageReference setRedirect(Boolean redirect)`



## Parameters

-   **_redirect_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md)

## Return Value

Type: [System.PageReference](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-system-pagereference.md)

## Usage

This type of redirect performs an HTTP GET request, and flushes the view state, which uses POST. If set to `false`, the redirect is a server-side forward that preserves the view state if and only if the target page uses the same controller and contains the proper subset of extensions used by the source page.

Note that if the URL of the PageReference object is set to a website outside of the `salesforce.com` domain, or to a page with a different controller or controller extension, the redirect always occurs, regardless of whether the `redirect` attribute is set to `true` or `false`.

