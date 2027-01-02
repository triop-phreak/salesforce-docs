---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0fa56da31ed4f01a422565cf7cb48ba88bbb5ae8879f1e02e286bfc9c3e1e515
title: Index Setting Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-index-setting-patch-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-index-setting-patch-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25b985e5e063be4f4cd516ec177ffb0a89a741688adca720cdc5c911cef6122a
products:
  - Revenue Cloud
---

# Index Setting Update

Output representation of the details of the updated index setting.

## JSON Example


```nolang
{
   "setting" : {
        "supportedLanguages" : ["en_US","ja","es","nl_NL"],
        "id": "1JySG0000000GUb0AM",
        "defaultLanguage" : "en_US"
   },
   "errors" : [],
   "statusCode" : "200"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Output](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-epc-error-output.md)[]|List of errors, if any.|Small, 63.0|63.0|
|`setting`|[Setting](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-setting-output.md)[]|Setting that’s used in indexing and maintained for an org.|Small, 63.0|63.0|
|`statusCode`|String|Code that indicates the status of the API request.|Small, 63.0|63.0|

