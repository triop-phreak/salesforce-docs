---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89b4ef32b8b0b527df33bd09dec720839222b3b64a98e172139f2120f5c7c8ea
title: Tag Category with Parent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/responses/connect-responses-tag-category-with-parent.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-tag-category-with-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb57000da30a44a1a7262b4d88ce030e2e712916b387800eb8089c16085c1fc4
products:
  - Industry Solutions
---

# Tag Category with Parent

Output representation of a category with its parent category.

## JSON Example



```nolang
{
   "categoryId" : "0qRxx00000004TREAY",
   "icon" : "custom:custom45",
   "name" : "LiCate13",
   "parentCategoryId" : "0qRxx00000004GXEAY",
   "tagCategoryAssignmentId" : "0qTxx00000006JxEAI"
}
```

## Properties

| Property Name             | Type   | Description                                                           | Filter Group and Version | Available Version |
| ------------------------- | ------ | --------------------------------------------------------------------- | ------------------------ | ----------------- |
| `categoryId`              | String | The ID of the tag category.                                           | Small, 54.0              | 54.0              |
| `icon`                    | String | The icon name of the tag category.                                    | Small, 54.0              | 54.0              |
| `name`                    | String | The name of the tag category.                                         | Small, 54.0              | 54.0              |
| `parentCategoryId`        | String | The parent category ID of the tag category.                           | Small, 54.0              | 54.0              |
| `tagCategoryAssignmentId` | String | The tag category assignment ID of a tag category and an Interest Tag. | Small, 54.0              | 54.0              |
