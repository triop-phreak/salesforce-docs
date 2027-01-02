---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ea49c575470b01888cf7fcb70c865ac2b1f6f6449afed3d208cdd6f5151cbca
title: Interest Tag and Category Create
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/responses/connect-responses-interest-tag-and-category-create-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-interest-tag-and-category-create-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 293787c2fda555280e3369901751eb3d6777001cbd555ed1c431d161d690e96a
products:
  - Industry Solutions
---

# Interest Tag and Category Create

Output representation of the details for simultaneously creating interest tags and categories.

## JSON Example



```nolang
{
  "categories": [
    {
      "id": "0qRxx00000001tlEAA",
      "name": "Insurance"
    }
  ],
  "errors": [],
  "isSuccess": true,
  "tags": [
    {
      "id": "0qOxx0000004CvQEAU",
      "name": "Term"
    },
    {
      "id": "0qOxx0000004CvREAU",
      "name": "Life"
    }
  ]
}
```

## Properties

| Property Name | Type                                                                                                     | Description                                                              | Filter Group and Version | Available Version |
| ------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `categories`  | [Category Create Details](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-category-created-result.md)[]                                | List of categories that are created.                                     | Small, 65.0              | 65.0              |
| `errors`      | [Interest Tag and Category Error Details](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-interest-tag-and-category-error-output.md)[] | List of errors that occurred during the operation.                       | Small, 65.0              | 65.0              |
| `isSuccess`   | Boolean                                                                                                  | Indicates whether the operation is successful (`true`) or not (`false`). | Small, 65.0              | 65.0              |
| `tags`        | [Tag Create Details](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-tag-created-output.md)[]                                          | List of tags that are created.                                           | Small, 65.0              | 65.0              |
