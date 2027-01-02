---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bde2a35a79101e31b15362d78021288a3c20003a4b3be26e36c33d076384d7b9
title: Assortment Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/responses/assortment-item.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/assortment-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12ec0957a269cd1865733a80cb70e27f0c0f003d8864f861c6b40d17b588c182
products:
  - Industry Solutions
---
# Assortment Item

A single assortment, with its ID, type, and associated products.

## JSON example

```json
{
  "id": "0ASRM00000004Cx2AAE",
  "type": "AuthorizationList",
  "products": [{ "id": "01tRM000000P9UuYAK" }]
}
```

## Properties

| Property Name | Type                                                              | Description                                                                           | Filter Group and Version | Available Version |
| ------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `id`          | String                                                            | The ID of the assortment.                                                             | Small, 68.0              | 68.0              |
| `products`    | [Assortment Product](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/responses/assortment-product-output.md)[] | The list of products that belong to this assortment, filtered by order date validity. | Small, 68.0              | 68.0              |
| `type`        | String                                                            | The type of assortment, for example, AuthorizationList or LocationAuthorizationList.  | Small, 68.0              | 68.0              |
