---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6e7ba6cb528e4dfe77e77da593bec13a8bf9d10e06c8f8340e84ff19bb26995
title: getContentAsPDF()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/pagereference/apex-system-pagereference-getcontentaspdf.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-system-pagereference-getcontentaspdf.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff78a1553cd5680c9d1dfe202b8051472c400c9ec5e49a944efdc3629160b8e8
products:
  - Salesforce Platform
---

# getContentAsPDF()

Returns the page in PDF, regardless of the `<apex:page>` component’s `renderAs` attribute.

## Signature

`public Blob getContentAsPDF()`



## Return Value

Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md)

## Usage

This method can’t be used in:

-   Triggers
-   Test methods. If you use `getContentAsPDF` in a test method, the test method fails. `getContentAsPDF` is treated as a callout in API version 34.0 and later.
-   Apex email services

You also can’t use the method to retrieve the output of a different Visualforce page with the same controller and controller extensions. Instead, pass the base URL of the destination page. Here, *VisualforcePageName* is a placeholder value.


```apex
new PageReference(Site.getBaseUrl() + '/apex/VisualforcePageName').getContentAsPDF();
```

