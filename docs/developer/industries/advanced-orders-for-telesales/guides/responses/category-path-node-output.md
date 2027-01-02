---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a16f9c16dccb017128d70bbc278372b27e99b1e7f87e24c95efecdde5286969
title: Category Path Node Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/responses/category-path-node-output.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/category-path-node-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67c76217d691345a3ef50efed60ac0d9e985319aaf7deb0a84b4d7a2ee4d8bb0
products:
  - Industry Solutions
---
# Category Path Node Output

A single node in the category hierarchy path, representing one level from root to leaf.

## JSON example

```json
{
  "id": "0ZGRM0000000Xyz1AA",
  "name": "Beverages",
  "parentCategoryId": "0ZGRM0000000Root1AA",
  "level": 2
}
```

## Properties

| Property Name      | Type    | Description                                          | Filter Group and Version | Available Version |
| ------------------ | ------- | ---------------------------------------------------- | ------------------------ | ----------------- |
| `id`               | String  | The category ID.                                     | Small, 68.0              | 68.0              |
| `level`            | Integer | The hierarchy level, 1-indexed, where 1 is the root. | Small, 68.0              | 68.0              |
| `name`             | String  | The category name.                                   | Small, 68.0              | 68.0              |
| `parentCategoryId` | String  | The parent category ID. Null for the root category.  | Small, 68.0              | 68.0              |
