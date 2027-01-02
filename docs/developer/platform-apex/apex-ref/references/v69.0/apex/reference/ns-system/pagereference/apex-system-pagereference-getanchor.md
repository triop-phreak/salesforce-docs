---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c82ce10710dcac7ed21a7e3294db7154103ede45ebe7620775899c924e7dc373
title: getAnchor()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/pagereference/apex-system-pagereference-getanchor.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-system-pagereference-getanchor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 020b4e89eb8b1a37991699eeb359094427e6f3ad3d6b10c40e4a236b3ed7ebc8
products:
  - Salesforce Platform
---

# getAnchor()

Returns the name of the anchor referenced in the page’s URL. That is, the part of the URL after the hashtag (#).

## Signature

`public String getAnchor()`



## Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md)

**note:** Instances of `PageReference` returned by `ApexPages.currentPage()` have a null anchor attribute, because URL fragments are not sent to the Salesforce server during a request.

