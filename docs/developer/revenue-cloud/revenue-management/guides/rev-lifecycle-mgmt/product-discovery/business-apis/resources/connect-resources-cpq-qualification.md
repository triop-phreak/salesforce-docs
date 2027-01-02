---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1de715d3d5b576dbbeaf76d5e79d8126a9351beec2af6d4d16ee0aeada350ced
title: Qualification (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/resources/connect-resources-cpq-qualification.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-cpq-qualification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55985292d93edbc6874a144be368c0bb8d1b9bfb329e8c3211f5c4f253fdcfe6
products:
  - Revenue Cloud
---

# Qualification (POST)

Run the qualification procedure on a list of product IDs. This API is a composite API for Product Discovery.

## Resource


```nolang
/connect/cpq/qualification
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/cpq/qualification
```

## Available Version

60.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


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

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additional​ContextData`|[Context Data Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-context-data-input.md)[]|Additional nodes that are added to the custom or default context definition. The maximum number of supported nodes is 10.|Optional|60.0|
|`catalog​Id`|String|ID of the catalog.|Optional|60.0|
|`category​Id`|String|ID of the category.|Optional|60.0|
|`context​Definition`|String|API name of the custom context definition that’s sent for context creation. If this property isn’t specified, the default context definition is used.|Optional|60.0|
|`context​Mapping`|String|Default context mapping of the context definition. If a context mapping is specified, then the API checks whether the mapping belongs to the specified context definition to process the details for hydration.|Optional|60.0|
|`correlation​Id`|String|Unique identifier of the request.|Optional|60.0|
|`product​Ids`|String[]|List of product IDs for qualification check.|Required|60.0|
|`qualification​Procedure`|String|API name of the custom qualification procedure that’s sent for processing. If this property isn’t specified, the default qualification procedure is executed.|Optional|60.0|
|`user​Context`|[User Context Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-user-context-input.md)|User context details. For example, account ID or contact ID.|Optional|60.0|

## Response Body for POST

[CPQ Base List](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-cpq-base-list-output.md)

