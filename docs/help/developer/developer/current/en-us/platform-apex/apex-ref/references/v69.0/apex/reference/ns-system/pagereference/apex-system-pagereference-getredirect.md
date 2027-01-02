---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af0d77ce6261be8c410b554a83c47c98ddfc67768239e29c2d067fe18373232d
title: getRedirect()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/pagereference/apex-system-pagereference-getredirect.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-system-pagereference-getredirect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf4fc40b24901a9a7bccf2359ebf06b8ebcc82146cdb72a4350b872c880f5844
products:
  - Salesforce Platform
---

# getRedirect()

Returns the current value of the PageReference object's `redirect` attribute.

## Signature

`public Boolean getRedirect()`



## Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md)

## Usage

Note that if the URL of the PageReference object is set to a website outside of the `salesforce.com` domain, the redirect always occurs, regardless of whether the `redirect` attribute is set to `true` or `false`.

