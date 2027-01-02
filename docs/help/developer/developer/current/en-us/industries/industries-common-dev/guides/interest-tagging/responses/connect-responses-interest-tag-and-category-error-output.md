---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e730cfd7ea7840986191c9d450987d9f479ff97d9c1377f0e05b19167a66d907
title: Interest Tag and Category Error Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/responses/connect-responses-interest-tag-and-category-error-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-interest-tag-and-category-error-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e6dbc01cd6eb35240c1d74edafba93aa0c281751812a32af3f205cf060ac0ae
products:
  - Industry Solutions
---

# Interest Tag and Category Error Details

Output representation of the error details when the operation fails.

## JSON Example



```nolang
{
  "errors": [
    {
      "message": "Failed to create tag-category assignment: You reached the limit of 3 category assignments for this Interest Tag.",
      "type": "TagAndCategoryAssociation"
    }
  ],
  "isSuccess": false
}
```

## Properties

| Property Name | Type   | Description                                                                                                                                                                                                                    | Filter Group and Version | Available Version |
| ------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `message`     | String | Error message if the operation fails.                                                                                                                                                                                          | Small, 65.0              | 65.0              |
| `type`        | String | Error type that indicates the reason of the failed operation. Valid values are:<ul><li>InvalidRequest</li><li>TagCreation</li><li>CategoryCreation</li><li>TagAndCategoryAssociation</li><li>TagAndRecordAssociation</li></ul> | Small, 65.0              | 65.0              |
