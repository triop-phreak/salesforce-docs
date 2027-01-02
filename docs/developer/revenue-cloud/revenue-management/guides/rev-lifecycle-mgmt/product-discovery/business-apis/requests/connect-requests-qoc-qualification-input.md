---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd20b1b54f8a0ec5d3ec97e75c849e8880c41e1a7ad4c09fee18fa20cdc7b66a
title: QOC Qualification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/requests/connect-requests-qoc-qualification-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-qoc-qualification-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5349b68994f1167e9b7d952c1ec31efd344167292e855b56d44e093a27feea9
products:
  - Revenue Cloud
---

# QOC Qualification

Input representation of the qualification request.

## JSON Example


```nolang
{
  "productIds": [
    "01txx0000006i7PAAQ",
    "01txx0000006i7QAAQ",
    "01txx0000006i7IAAQ"
  ],
  "userContext": {
    "accountId": "001xx000003GZHgAAO"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additional​ContextData`|[Context Data Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-context-data-input.md)[]|Additional nodes that are added to the custom or default context definition. The maximum number of supported nodes is 10.|Optional|60.0|
|`catalog​Id`|String|ID of the catalog.|Optional|60.0|
|`category​Id`|String|ID of the category.|Optional|60.0|
|`context​Definition`|String|API name of the custom context definition that’s sent for context creation. If this property isn’t specified, the default context definition is used.|Optional|60.0|
|`context​Mapping`|String|Default context mapping of the context definition. If a context mapping is specified, then the API checks whether the mapping belongs to the specified context definition to process the details for hydration.|Optional|60.0|
|`correlation​Id`|String|Unique identifier of the request.|Optional|60.0|
|`product​Ids`|String[]|List of product IDs for qualification check.|Required|60.0|
|`qualification​Procedure`|String|API name of the custom qualification procedure that’s sent for processing. If this property isn’t specified, the default qualification procedure is executed.|Optional|60.0|
|`user​Context`|[User Context Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-user-context-input.md)|User context details. For example, account ID or contact ID.|Optional|60.0|

