---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c553623412a4dcbf4a4dc3d26b9e76099e31f7606ab97ccad0d58fba5140f4d3
title: Tag Category
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/responses/connect-responses-tag-category.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-tag-category.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9f4a9550ff195b5a7efd0292eb1e2302c1ef5cffa9ae2a10f156e7d222752dd
products:
  - Industry Solutions
---

# Tag Category

Output representation of the category details of an interest tag.

## JSON Example



```nolang
{
   "categoryId" : "0qRxx0000000001EAA",
   "name" : "life",
   “icon” : “custom:custom11”,
}
```

## Properties

| Property Name | Type   | Description               | Filter Group and Version | Available Version |
| ------------- | ------ | ------------------------- | ------------------------ | ----------------- |
| `categoryId`  | String | The category ID.          | Small, 54.0              | 54.0              |
| `icon`        | String | The icon of the category. | Small, 54.0              | 54.0              |
| `name`        | String | The name of the category. | Small, 54.0              | 54.0              |
