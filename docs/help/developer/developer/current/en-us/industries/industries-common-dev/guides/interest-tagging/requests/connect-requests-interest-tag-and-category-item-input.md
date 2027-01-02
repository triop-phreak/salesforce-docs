---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4333479627f7006375d4840bd23a5068f94439c82880fb9052a6c7aaa262d2f
title: Interest Tag and Category Item Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/requests/connect-requests-interest-tag-and-category-item-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-interest-tag-and-category-item-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04742aeba8614c70155f539443425b4c71540ebffaa39a09090ff07ce77f808c
products:
  - Industry Solutions
---

# Interest Tag and Category Item Input

Input representation for creating categories and interest tags simultaneously.

## JSON Example



```nolang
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
```

## Properties

| Name                  | Type                                                                     | Description                                      | Required or Optional                                                     | Available Version |
| --------------------- | ------------------------------------------------------------------------ | ------------------------------------------------ | ------------------------------------------------------------------------ | ----------------- |
| `categoryName`        | String                                                                   | Name of the category for an interest tag.        | Required if `categoryId` isn't specified.                                | 65.0              |
| `categoryDescription` | String                                                                   | Description for the category of an interest tag. | Optional                                                                 | 65.0              |
| `categoryIcon`        | String                                                                   | Icon for the category of an interest tag.        | Optional                                                                 | 65.0              |
| `categoryId`          | String                                                                   | Category ID of an interest tag.                  | Required if `categoryName` isn't specified.                              | 65.0              |
| `tags`                | [Interest Tag Item Input[]](connect-requests-interest-tag-item-input.md) | List of interest tag items.                      | Required to create tag.<br>Optional if you want to create only category. | 65.0              |
