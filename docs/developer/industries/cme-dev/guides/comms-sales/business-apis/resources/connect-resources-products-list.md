---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f9e0fc776115d9abf8db4551b29e35419e965787ebf8b0279f8a841c12bed97
title: Retrieve Products List (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/resources/connect-resources-products-list.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-resources-products-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e9aaab785aa98d1810b865b3160f3419ee11e95c8569c12d03da4fdc74b7eb5
products:
  - Industry Solutions
---

# Retrieve Products List (POST)

Use the Products List API to retrieve a list of products for a specified catalog, category, or subcategory. As a composite Product Discovery API, it aggregates and returns relevant product data to support efficient browsing and selection.

## Resource



```nolang
/connect/consumer/products
```

## Resource Example



```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v66.0/connect/consumer/products
```

Where, `YOUR_INSTANCE` is a variable.

## Available Version

66.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example



```nolang
 {
  "priceBookId": "...",
  "limit": 50,
  "catalogId": "...",
  "currencyCode": "USD",
  "correlationId": "..."
}
```

If a parent category ID is specified in the request body, then the API returns all products associated to all child categories.

### Properties

| Name                        | Type                                                                                             | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Required or Optional | Available Version |
| --------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `additional​ContextData`    | [Context Data Input](https://developer.salesforce.com/docs/industries/cme-dev/requests/connect-requests-context-data-input.md)[]                       | Additional nodes that are added to the custom or default context definition. The maximum number of supported nodes is 10.                                                                                                                                                                                                                                                                                                                                                | Optional             | 60.0              |
| `additional​Fields`         | Map\<String, [Additional Fields Input](https://developer.salesforce.com/docs/industries/cme-dev/requests/connect-requests-additional-fields-input.md)> | Additional standard or custom fields of the Product2 object to include in the response.<br/>If the requested fields are invalid or access to fields isn’t available, then the API throws an error.                                                                                                                                                                                                                                                                       | Optional             | 61.0              |
| `catalog​Id`                | String                                                                                           | ID of the catalog. If the catalog ID is specified, then the API returns the list of offers from the catalog with the pricing details related to the catalog.                                                                                                                                                                                                                                                                                                             | Optional             | 60.0              |
| `category​Id`               | String                                                                                           | ID of the category. If the category ID isn’t specified, then the API returns the list of offers from the catalog.                                                                                                                                                                                                                                                                                                                                                        | Optional             | 60.0              |
| `context​Definition`        | String                                                                                           | API name of the custom context definition that’s sent for context creation. If this property isn’t specified, then the default context definition is used.                                                                                                                                                                                                                                                                                                               | Optional             | 60.0              |
| `context​Mapping`           | String                                                                                           | Default context mapping of the context definition. If a context mapping is specified, then the API checks whether the mapping belongs to the specified context definition to process the details for hydration.                                                                                                                                                                                                                                                          | Optional             | 60.0              |
| `correlation​Id`            | String                                                                                           | Unique identifier of the request.                                                                                                                                                                                                                                                                                                                                                                                                                                        | Optional             | 60.0              |
| `currency​Code`             | String                                                                                           | Currency code that’s considered for pricing and filtering request. If multiple currencies are enabled for the org, then the `currencyCode` property is required.                                                                                                                                                                                                                                                                                                         | Optional             | 60.0              |
| `cursor`                    | String                                                                                           | Unique ID to represent the position of each product in the dataset.                                                                                                                                                                                                                                                                                                                                                                                                      | Optional             | 60.0              |
| `enable​Pricing`            | Boolean                                                                                          | Indicates whether to enable pricing for the products (`true`) or not (`false`). The default value is `true`.<br/>The **Pricing Procedure** toggle from the Product Discovery Settings page from Setup overrides this property. For example, if the **Pricing Procedure** toggle is disabled, then setting the `enablePricing` property to `true` has no effect and the `prices` property in the API response is returned empty.                                          | Optional             | 60.0              |
| `enable​Qualification`      | Boolean                                                                                          | Indicates whether to enable qualification rules for the products (`true`) or not (`false`). The default value is `true`.<br/>The **Qualification Procedure** toggle from the Product Discovery Settings page from Setup overrides this property. For example, if the **Qualification Procedure** toggle is disabled, then setting the `enableQualification` property to `true` has no effect and the `qualificationContext` property in the API response isn’t returned. | Optional             | 60.0              |
| `filter`                    | [Filter Input](https://developer.salesforce.com/docs/industries/cme-dev/requests/connect-requests-filter-input.md)                                     | Filters records based on supported criteria.<br/> The supported property is `name`.<br/> The supported operators are:<br/><ul><li>`eq`</li><li>`in`</li><li>`contains`—This value isn't applicable if the **Use Indexed Data For Product Listing and Search** toggle from the Product Discovery Settings page from Setup is enabled.</li></ul><br/>If multiple criteria are specified, then the resultant criteria are combined by using the `and` operator.             | Optional             | 60.0              |
| `include​Catalog​Details`   | Boolean                                                                                          | Indicates whether to include catalog details in the response (`true`) or not (`false`).                                                                                                                                                                                                                                                                                                                                                                                  | Optional             | 61.0              |
| `limit`                     | Integer                                                                                          | Number of items to include in the response. The default value is 10.                                                                                                                                                                                                                                                                                                                                                                                                     | Optional             | 60.0              |
| `offset`                    | Integer                                                                                          | Reserved for internal use.                                                                                                                                                                                                                                                                                                                                                                                                                                               | Optional             | 60.0              |
| `order​By`                  | String[]                                                                                         | Sort order of the results, which is either ascending (`asc`) or descending order (`desc`). The default sort order is ascending order. The default value is `asc`.<br/>If the **Use Indexed Data For Product Listing and Search** toggle from the Product Discovery Settings page from Setup is enabled, then you can sort products by using name only.                                                                                                                   | Optional             | 60.0              |
| `price​BookId`              | String                                                                                           | ID of the price book to get the prices from. If this property isn’t specified, then prices from the standard price book are fetched.                                                                                                                                                                                                                                                                                                                                     | Required             | 60.0              |
| `pricing​Procedure`         | String                                                                                           | API name of the custom pricing procedure that’s used for the pricing process. If this property isn’t specified, then the default pricing procedure is executed.                                                                                                                                                                                                                                                                                                          | Optional             | 60.0              |
| `product​Classification​Id` | String                                                                                           | ID of the product classification.                                                                                                                                                                                                                                                                                                                                                                                                                                        | Optional             | 60.0              |
| `qualification​Procedure`   | String                                                                                           | API name of the custom qualification procedure that’s used for the product qualification process. If this property isn’t specified, then the default qualification procedure is executed.                                                                                                                                                                                                                                                                                | Optional             | 60.0              |
| `related​Object​Filters`    | [Related Object Filter Input](https://developer.salesforce.com/docs/industries/cme-dev/requests/connect-requests-related-object-filter-input.md)[]     | Filter records based on supported criteria for related objects.<br/>The supported object is `ProductSpecificationRecType`.<br/>The supported property is `IsCommerical`.<br/>The supported operator is `eq`.<br/>The supported values are `true` and `false`.                                                                                                                                                                                                            | Optional             | 60.0              |
| `user​Context`              | [User Context Input](https://developer.salesforce.com/docs/industries/cme-dev/requests/connect-requests-user-context-input.md)                         | User context details. For example, account ID or contact ID.                                                                                                                                                                                                                                                                                                                                                                                                             | Optional             | 60.0              |

## Response Body for POST

[CPQ Base List](https://developer.salesforce.com/docs/industries/cme-dev/responses/connect-responses-cpq-base-list-output.md)
