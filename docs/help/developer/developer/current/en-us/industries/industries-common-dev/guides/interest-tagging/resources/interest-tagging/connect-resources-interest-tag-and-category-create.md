---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f2ab25f9cfedcaf845382ea497c6292b7fe20dc8d9c1cf4d78461c4852adfea
title: Interest Tags and Categories (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/resources/interest-tagging/connect-resources-interest-tag-and-category-create.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-interest-tag-and-category-create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 461e77d5749875e5ff60c439f532557e6905f30415f64116ecf95f07c1fcade2
products:
  - Industry Solutions
---

# Interest Tags and Categories (POST)

Create interest tags and categories simultaneously. Associate existing categories and tags with specific records.

## Resource



```nolang
/connect/interest-tags/tags-and-categories
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/68.0/connect/interest-tags/tags-and-categories
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

65.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example



```nolang
{
  "interestTags": [
    {
      "categoryName": "Financial Planning",
      "categoryDescription": "Financial planning description.",
      "categoryIcon": "custom:custom45",
      "categoryId": "0qRxx000000001dEAA",
      "tags": [
        {
          "tagName": "Budgeting",
          "tagDescription": "Budgeting description.",
          "recordId": "001xx000003DGQyAAO",
          "tagId": "0qOxx0000004CKKEA2"
        }
      ]
    }
  ]
}
```

### Properties

| Name           | Type                                                                                                              | Description                               | Required or Optional | Available Version |
| -------------- | ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------- | -------------------- | ----------------- |
| `interestTags` | [Interest Tag and Category Item Input[]](../../requests/connect-requests-interest-tag-and-category-item-input.md) | List of tag categories and interest tags. | Required             | 65.0              |

## Response Body for POST

[Interest Tag and Category Create](https://developer.salesforce.com/docs/industries/responses/connect-responses-interest-tag-and-category-create-output.md)
