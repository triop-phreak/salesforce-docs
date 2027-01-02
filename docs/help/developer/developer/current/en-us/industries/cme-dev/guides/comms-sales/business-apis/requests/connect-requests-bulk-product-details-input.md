---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 516ce9b8e4760976d6243e84176a812e0474d20cc39821d42742ea58e6345311
title: Bulk Product Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/requests/connect-requests-bulk-product-details-input.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-bulk-product-details-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10e12d74a3038c862a7670db25b5b03fe052d5904c854d9c28996e7aa3f23871
products:
  - Industry Solutions
---

# Bulk Product Details Input

Input representation of the request to retrieve details of multiple products.

## JSON Example


```nolang
"bulkProductSpecificationsRequest": {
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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additional​ContextData`|[Context Data Input](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-context-data-input.md)[]|Additional nodes to add to the custom or default context definition. This data is appended to the context input and sent for hydration and qualification. The maximum limit of supported nodes is 10.|Optional|61.0|
|`additional​Fields`|Map\<String, [Additional Fields Input](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-additional-fields-input.md)>|Additional standard or custom fields of the Product2 object to include in the response. The field values are returned in the response for each of the products.<br/>In API version 66.0 and later, you can request proration policy details in the response for each product selling model option through this property.|Optional|61.0|
|`context​Definition`|String|Name of the custom context definition that’s sent for the context creation. If unspecified, the default context definition is used.|Optional|61.0|
|`context​Mapping`|String|Context mapping details from the context definition. If specified, the API validates if the context mapping belongs to the specified context definition and considers the mapping for hydration.<br/>If unspecified, the default context mapping of the context definition is used.|Optional|61.0|
|`correlation​Id`|String|Unique token to track and associate related events or transactions across different components of the application. If unspecified, a Universally Unique Identifier (UUID) is generated.|Optional|61.0|
|`currency​Code`|String|Currency code to consider for pricing and filtering.|Optional|61.0|
|`enable​Pricing`|Boolean|Indicates whether to enable pricing for the products (`true`) or not (`false`). The default value is `true`.<br/>The **Pricing Procedure** toggle from the Product Discovery Settings page from Setup overrides this property. For example, if the **Pricing Procedure** toggle is disabled, then setting the `enablePricing` property to `true` has no effect and the `prices` property in the API response is returned empty.|Optional|61.0|
|`enable​Qualification`|Boolean|Indicates whether to enable qualification rules for the products (`true`) or not (`false`). The default value is `true`.<br/>The **Qualification Procedure** toggle from the Product Discovery Settings page from Setup overrides this property. For example, if the **Qualification Procedure** toggle is disabled, then setting the `enableQualification` property to `true` has no effect and the `qualificationContext` property in the API response isn’t returned.|Optional|61.0|
|`price​BookId`|String|ID of the price book to fetch the prices from.|Optional|61.0|
|`pricing​Procedure`|String|Name of the custom pricing procedure to send for processing. If unspecified, the default pricing procedure is executed.|Optional|61.0|
|`product​Data`|[Product Data Input](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-product-data-input.md)[]|List of maps that contain product IDs and product selling model IDs.|Required|61.0|
|`qualification​Procedure`|String|Name of the custom qualification procedure to send for processing. If unspecified, the default qualification procedure is executed.|Optional|61.0|
|`user​Context`|[User Context Input](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-user-context-input.md)[]|User context details. For example, account ID or contact ID.|Optional|61.0|

