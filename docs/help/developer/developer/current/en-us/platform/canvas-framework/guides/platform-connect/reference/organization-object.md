---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9e744fd15b045bb24d06e5429990acb66b425aa8637d3cb4d5324671b076e14
title: Organization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/reference/organization-object.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/organization-object.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6bf7d0e20bf08ef82250ccfc2826d2209496087ed07e3153691a58e9cd43967a
products:
  - Salesforce Platform
---

# Organization

The Organization object is a JSON-formatted object containing context information about the organization in which the canvas app is running.

|Field|Description|
|-----|-----------|
|`currencyIsoCode`|If multi-currency is enabled for the context organization, then the context user’s currency is returned. Defaults to the corporate currency if not set. If multi-currency is disabled for the context organization, the currency for the corporate currency locale is returned.|
|`multicurrencyEnabled`|Indicates whether the context organization uses multiple currencies (`true`) or does not (`false`).|
|`namespacePrefix`|The Salesforce namespace prefix associated with the canvas app.|
|`name`|The name of the context organization.|
|`organizationId`|The ID of the context organization.|

The following code snippet shows an example of the Organization object.

```nolang
"organization":
{
    "currencyIsoCode":"USD", 
    "multicurrencyEnabled":true, 
    "name":"Edge Communications", 
    "namespacePrefix":"org_namespace", 
    "organizationId":"00Dx00000001hxyEAA"

}
```

**See Also**  


-   [Context](https://developer.salesforce.com/docs/platform/canvas-framework/guide/context-object.md)

