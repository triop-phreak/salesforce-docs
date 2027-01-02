---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 222d2bf7b978d52038a83373d44c3daf130948470744c2bd4d44b29aa621d1da
title: Tag Category List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/responses/connect-responses-tag-category-list.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-tag-category-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 190f66553152776f1efbff787ab658254848e90410fa78b7cd1147ff2776e8d1
products:
  - Industry Solutions
---

# Tag Category List

Output representation of a list of tag categories assigned to an Interest Tag.

## JSON Example



```nolang
{
  "categories" : [ {
    "categoryId" : "0qRxx00000004TREAY",
    "icon" : "custom:custom45",
    "name" : "LiCate13",
    "parentCategoryId" : "0qRxx00000004GXEAY",
    "tagCategoryAssignmentId" : "0qTxx00000006JxEAI"
  } ]
}
```

## Properties

| Property Name | Type                                                                        | Description                                 | Filter Group and Version | Available Version |
| ------------- | --------------------------------------------------------------------------- | ------------------------------------------- | ------------------------ | ----------------- |
| `categories`  | [Tag Category with Parent](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-tag-category-with-parent.md)[] | List of tag categories for an Interest Tag. | Small, 54.0              | 54.0              |
