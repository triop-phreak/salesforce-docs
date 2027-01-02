---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90bfa701d7bd5b20d5c5072a59ca4ec77dd714ee4d288aa08fca1a0082aa1865
title: Interest Tag List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/responses/connect-responses-interest-tag-list.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-interest-tag-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23b300fc55d2e4f5e716bfa40758ba6802aee517281a1e20fa120449934d04e6
products:
  - Industry Solutions
---

# Interest Tag List

Output representation of the list of Interest Tags.

## JSON Example



```nolang
{
  "tags" : [ {
    "categories" : [ {
      "categoryId" : "0qRxx0000000001EAA",
      "name" : "life",
      “icon” : “custom:custom11”,
    }, {
      "categoryId" : "0qRxx000000001dEAA",
      "name" : "travel",
      “icon” : “custom:custom11”,
    } ],
    "name" : "fishing",
    "tagId" : "0qOxx0000004C93EAE",
    “recordAssignmentId” : “0qRxx0000004C9mm”,
  }, {
    "categories" : [ {
      "categoryId" : "0qRxx0000000001EAA",
      "name" : "life",
      “icon” : “custom:custom11”,
    } ],
    "name" : "flower",
    "tagId" : "0qOxx0000004C94EAE",
    “recordAssignmentId” : “0qRxx0000004C9mm”,
  }, {
    "categories" : [ {
      "categoryId" : "0qRxx0000000001EAA",
      "name" : "life",
      “icon” : “custom:custom11”,
    } ],
    "name" : "rose",
    "tagId" : "0qOxx0000004C95EAE",
    “recordAssignmentId” : “0qRxx0000004C9mm”,
  }, {
    "categories" : [ {
      "categoryId" : "0qRxx0000000001EAA",
      "name" : "life",
      “icon” : “custom:custom11”,
    } ],
    "name" : "school",
    "tagId" : "0qOxx0000004C92EAE",
    “recordAssignmentId” : “0qRxx0000004C9mm”
  } ]
}
```

## Properties

| Property Name | Type                                                | Description                | Filter Group and Version | Available Version |
| ------------- | --------------------------------------------------- | -------------------------- | ------------------------ | ----------------- |
| `tags`        | [Interest Tag](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-interest-tag.md)[] | The list of Interest Tags. | Small, 54.0              | 54.0              |
