---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6188bd81fb24445c876ba677142644da5aba0b1da014bc8432398fa28fe6970a
title: Delete Custom Content Type Sample
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-dev-delete-custom-content-type-sample.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-delete-custom-content-type-sample.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b67ce7b319dc333102d5aad468f68befca5bf1348c33baafc6a05ac750ec3446
products:
  - Salesforce CMS
---
# Delete Custom Content Type Sample

You can delete a custom content type if no existing content is based on it.

**note:** This sample is for use with Tooling API. To delete custom content types with a graphical user interface, use the [CMS Content Type Manager](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N3A00000G5spmUAB) app from AppExchange.

This sample uses Tooling API to delete a custom content type with an ID of 0T1xx000000003UCAQ by making a `DELETE` request to:

```xml
/services/data/v54.0/tooling/sobjects/ManagedContentType/0T1xx000000003UCAQ
```
