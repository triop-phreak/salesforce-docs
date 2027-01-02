---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a4c8a4b4bd20e54288960b363ab5f5d2fb8024fb27ee9de2ee5a6e866780d57
title: Interest Tag and Category Create Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/requests/connect-requests-interest-tag-and-category-create-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-interest-tag-and-category-create-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5561cc2436f43a82fe18094f7f2a306b4cf075ea6e9dc626a57a9395fd7c26c6
products:
  - Industry Solutions
---

# Interest Tag and Category Create Input

Input representation for creating interest tags and categories simultaneously.

## JSON Example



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

## Properties

| Name           | Type                                                                                               | Description                               | Required or Optional | Available Version |
| -------------- | -------------------------------------------------------------------------------------------------- | ----------------------------------------- | -------------------- | ----------------- |
| `interestTags` | [Interest Tag and Category Item Input[]](connect-requests-interest-tag-and-category-item-input.md) | List of tag categories and interest tags. | Required             | 65.0              |
