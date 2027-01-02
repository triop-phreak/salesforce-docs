---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3f568dd845e15224f6df85ed37573f4d08c4c76868f8914d850fdb19fb420a2
title: Category Create Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/responses/connect-responses-category-created-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-category-created-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e73016a4ed2f2acccfb692f66d3215735de4a7a1e03723672d16428e9e581da7
products:
  - Industry Solutions
---

# Category Create Details

Output representation for category creation results.

## JSON Example



```nolang
{
  "categories": [
    {
      "id": "0qRxx00000001tlEAA",
      "name": "Insurance"
    }
  ]
}
```

## Properties

| Property Name | Type   | Description                          | Filter Group and Version | Available Version |
| ------------- | ------ | ------------------------------------ | ------------------------ | ----------------- |
| `id`          | String | ID of the category that's created.   | Small, 65.0              | 65.0              |
| `name`        | String | Name of the category that's created. | Small, 65.0              | 65.0              |
