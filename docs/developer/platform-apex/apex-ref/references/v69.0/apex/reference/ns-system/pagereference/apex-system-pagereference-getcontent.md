---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1608717c83c385814320ba74e283a65bd4131d078f0f77784bbcf013b21ed79e
title: getContent()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/pagereference/apex-system-pagereference-getcontent.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-system-pagereference-getcontent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be5cfa80859119de96a6eb3493e49197fd4e988cf4ba24a9513f4e239d40a502
products:
  - Salesforce Platform
---

# getContent()

Returns the output of the page, as displayed to a user in a web browser.

## Signature

`public Blob getContent()`



## Return Value

Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md)

## Usage

The content of the returned Blob depends on how the page is rendered. If the page is rendered as a PDF file, it returns the PDF document. If the page isn’t rendered as PDF, it returns HTML. To access the content of the returned HTML as a string, use the `toString` Blob method. If the Visualforce page has an error, an `ExecutionException` is thrown.

You can’t use the `getContent` method in:

-   Triggers
-   Test methods. If you use `getContent` in a test method, the test method fails. `getContent` is treated as a callout in API version 34.0 and later.
-   Apex email services

You also can’t use the method to retrieve the output of a different Visualforce page with the same controller and controller extensions. Instead, pass the base URL of the destination page. Here, *VisualforcePageName* is a placeholder value.


```apex
new PageReference(Site.getBaseUrl() + '/apex/VisualforcePageName').getContent();
```

