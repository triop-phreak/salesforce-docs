---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b8fa945e8bfc8e52e71c76b42cd613f1e95a26a7c1b98d623e6ef0ec2382c5e
title: Bulk Product Details (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/resources/connect-resources-bulk-product-details.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-bulk-product-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84bd0677bb5172299f2592d2975e53df4a2cccfe1982e91038691283aee59202
products:
  - Revenue Cloud
---

# Bulk Product Details (POST)

Retrieve details for multiple products. This API is a composite API for Product Discovery.

## Resource


```nolang
/connect/cpq/products/bulk
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/cpq/products/bulk
```

## Available Version

61.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
  "productData": [
    {
      "productId": "01txx0000006ivJAAQ",
      "productSellingModelId": "0jPxx000000009hEAA"
    },
    {
      "productId": "01txx0000006ivLAAQ",
      "productSellingModelId": "0jPxx000000009iEAABB"
    }
  ],
  "correlationId": "de9a674c-1807-438c-ac78-2c96f4655325",
  "priceBookId" : "01sxx0000005qxxAAA",
  "userContext": {
      "accountId": "001xx0000000001AAA",
      "contactId": "003xx00000000D7AAI"
  }
}
```

This example shows a sample request with proration policy details requested through the `additionalFields` property.


```nolang
{
  "additionalFields": {
    "ProductSellingModelOption": {
      "additionalFields": {
        "ProrationPolicy": {
          "fields": [
            "ArePartialPeriodsAllowed",
            "ProrationPolicyType"
          ]
        }
      }
    }
  },
  "productData": [
    {
      "productId": "01txx0000006ivJAAQ",
      "productSellingModelId": "0jPxx000000009hEAA"
    },
    {
      "productId": "01txx0000006ivLAAQ",
      "productSellingModelId": "0jPxx000000009iEAABB"
    }
  ],
  "correlationId": "de9a674c-1807-438c-ac78-2c96f4655325",
  "priceBookId": "01sxx0000005qxxAAA",
  "userContext": {
    "accountId": "001xx0000000001AAA",
    "contactId": "003xx00000000D7AAI"
  }
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additional​ContextData`|[Context Data Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-context-data-input.md)[]|Additional nodes to add to the custom or default context definition. This data is appended to the context input and sent for hydration and qualification. The maximum limit of supported nodes is 10.|Optional|61.0|
|`additional​Fields`|Map\<String, [Additional Fields Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-additional-fields-input.md)>|Additional standard or custom fields of the Product2 object to include in the response. The field values are returned in the response for each of the products. In API version 66.0 and later, you can request proration policy details in the response for each product selling model option through this property.|Optional|61.0|
|`context​Definition`|String|Name of the custom context definition that’s sent for the context creation. If unspecified, the default context definition is used.|Optional|61.0|
|`context​Mapping`|String|Context mapping details from the context definition. If specified, the API validates if the context mapping belongs to the specified context definition and considers the mapping for hydration. If unspecified, the default context mapping of the context definition is used.|Optional|61.0|
|`correlation​Id`|String|Unique token to track and associate related events or transactions across different components of the application. If unspecified, a Universally Unique Identifier (UUID) is generated.|Optional|61.0|
|`currency​Code`|String|Currency code to consider for pricing and filtering.|Optional|61.0|
|`enable​Pricing`|Boolean|Indicates whether to enable pricing for the products ( `true` ) or not ( `false` ). The default value is `true`. The **Pricing Procedure** toggle from the Product Discovery Settings page from Setup overrides this property. For example, if the **Pricing Procedure** toggle is disabled, then setting the `enablePricing` property to `true` has no effect and the `prices` property in the API response is returned empty.|Optional|61.0|
|`enable​Qualification`|Boolean|Indicates whether to enable qualification rules for the products ( `true` ) or not ( `false` ). The default value is `true`. The **Qualification Procedure** toggle from the Product Discovery Settings page from Setup overrides this property. For example, if the **Qualification Procedure** toggle is disabled, then setting the `enableQualification` property to `true` has no effect and the `qualificationContext` property in the API response isn’t returned.|Optional|61.0|
|`price​BookId`|String|ID of the price book to fetch the prices from.|Optional|61.0|
|`pricing​Procedure`|String|Name of the custom pricing procedure to send for processing. If unspecified, the default pricing procedure is executed.|Optional|61.0|
|`product​Data`|[Product Data Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-product-data-input.md)[]|List of maps that contain product IDs and product selling model IDs.|Required|61.0|
|`qualification​Procedure`|String|Name of the custom qualification procedure to send for processing. If unspecified, the default qualification procedure is executed.|Optional|61.0|
|`user​Context`|[User Context Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-user-context-input.md)[]|User context details. For example, account ID or contact ID.|Optional|61.0|

## Response Body for POST

[Bulk Product Details](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-cpq-base-bulk-details-output.md)

