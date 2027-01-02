---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff2403f6b2cacafccb56112b89e5afe2c8adad732b67e83c1d3454926e6ba5a8
title: Interest Tag
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/responses/connect-responses-interest-tag.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-interest-tag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e895bab604c3c3ba85c32d76de16987a0de2dbe6c15a684d3b5f5c139aca2c5d
products:
  - Industry Solutions
---

# Interest Tag

Output representation of the details of an Interest Tag.

## JSON Example



```nolang
{
    "categories" : [ {
      "categoryId" : "0qRxx0000000001EAA",
      "name" : "life",
      “icon” : “custom:custom11”,
    } ],
    "name" : "school",
    "tagId" : "0qOxx0000004C92EAE",
    “recordAssignmentId” : “0qRxx0000004C9mm”
  }
```

## Properties

| Property Name        | Type                                                | Description                                               | Filter Group and Version | Available Version |
| -------------------- | --------------------------------------------------- | --------------------------------------------------------- | ------------------------ | ----------------- |
| `categories`         | [Tag Category](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-tag-category.md)[] | The categories assigned to an Interest Tag.               | Small, 54.0              | 54.0              |
| `name`               | String                                              | The name of an Interest Tag.                              | Small, 54.0              | 54.0              |
| `recordAssignmentId` | String                                              | The record assignment ID of an Interest Tag and a record. | Small, 54.0              | 54.0              |
| `tagId`              | String                                              | The ID of an Interest Tag.                                | Small, 54.0              | 54.0              |
