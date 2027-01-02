---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22bd89df1e15cfc181d58f0452be20736de4300c5588b34b4f47d08bd6f19132
title: Deep Clone Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-deep-clone-response.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-deep-clone-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c03e015b15cc18da5271d7f505a108c682cee2317cfc8aecb17e70835b0e752a
products:
  - Revenue Cloud
---

# Deep Clone Response

Output representation of the details of the cloned record.

## JSON Example


```nolang
{
  "createdRecordList": [
    {
      "createdRecordId": "01tSG0000030Yb3YAE",
      "entityApiName": "Product2",
      "entityLabel": "Product"
    },
    {
      "createdRecordId": "0iOSG0000002rMn2AI",
      "entityApiName": "ProductSellingModelOption",
      "entityLabel": "Product Selling Model Option"
    },
    {
      "createdRecordId": "0v7SG0000001ktdYAA",
      "entityApiName": "ProductAttributeDefinition",
      "entityLabel": "Product Attribute Definition"
    }
  ],
  "createdRootRecordId": "01tSG0000030Yb3YAE",
  "errorList": [],
  "isSuccessful": true
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`created​RecordList`|[Deep Clone Record Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-deep-clone-record-response.md)[]|List of cloned related records of the main record.|Small, 63.0|63.0|
|`createdRoot​RecordId`|String|ID of the created root record.|Small, 63.0|63.0|
|`error​List`|[Deep Clone Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-deep-clone-error.md)[]|Details of errors, if any.|Small, 63.0|63.0|
|`error​Message`|String|Error message if the API request fails.|Small, 63.0|63.0|
|`is​Successful`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|Small, 63.0|63.0|

