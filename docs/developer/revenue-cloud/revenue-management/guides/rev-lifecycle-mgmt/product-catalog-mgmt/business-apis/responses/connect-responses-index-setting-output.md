---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03fd0aea96de4af45f90b675b2e90da1464c713f98bb8b7ba3c81db66bda1782
title: Index Setting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-index-setting-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-index-setting-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 292c7f3c2d97c69d43dd810f5b0fea5a1deaabb88caa1ebf94bec107f67077dd
products:
  - Revenue Cloud
---

# Index Setting

Output representation of the retrieved index settings.

## JSON Example


```nolang
{
  "errors": [],
  "metadata": {
    "activeLanguages": ["en_US","ja","es","nl_NL"]
  },
  "setting": {
    "defaultLanguage": "en_US",
    "id": "1JySG0000000GUb0AM",
    "supportedLanguages": ["en_US","ja","es","nl_NL"]
  },
  "statusCode": "200"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Output](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-epc-error-output.md)[]|List of errors, if any.|Small, 63.0|63.0|
|`metadata`|[Setting Metadata](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-setting-metadata-output.md)[]|Metadata associated with the setting.|Small, 63.0|63.0|
|`setting`|[Setting](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-setting-output.md)[]|Setting that’s used in indexing and maintained for an org.|Small, 63.0|63.0|
|`status​Code`|String|Code that indicates the status of the request.|Small, 63.0|63.0|

