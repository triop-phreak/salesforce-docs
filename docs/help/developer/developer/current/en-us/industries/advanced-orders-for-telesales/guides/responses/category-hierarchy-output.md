---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d9a5091a75f7af599a186df76f0924b6088b4aa57463999f747f278cec55518
title: Category Hierarchy Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/responses/category-hierarchy-output.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/category-hierarchy-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af6f34c40f06804841f7de5affcdfb261accf4c3ccac9e752d9f897e45c1bd9a
products:
  - Industry Solutions
---
# Category Hierarchy Output

A complete category hierarchy with the path from root to leaf and the depth.

## JSON example

```json
{
  "categoryId": "0ZGRM0000000Xyz1AA",
  "depth": 2,
  "path": [
    {
      "id": "0ZGRM0000000Root1AA",
      "name": "All Products",
      "parentCategoryId": null,
      "level": 1
    },
    {
      "id": "0ZGRM0000000Xyz1AA",
      "name": "Beverages",
      "parentCategoryId": "0ZGRM0000000Root1AA",
      "level": 2
    }
  ]
}
```

## Properties

| Property Name | Type                                                                     | Description                                                        | Filter Group and Version | Available Version |
| ------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------ | ----------------- |
| `categoryId`  | String                                                                   | The ID of the leaf category.                                       | Small, 68.0              | 68.0              |
| `depth`       | Integer                                                                  | The hierarchy depth, where 1 is the root, 2 is a child, and so on. | Small, 68.0              | 68.0              |
| `path`        | [Category Path Node Output](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/responses/category-path-node-output.md)[] | The complete path from the root category to this category.         | Small, 68.0              | 68.0              |
