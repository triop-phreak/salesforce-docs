---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3209f9690045c44f9af46327533923625e00da0f1bc5beed7a3f87083adac142
title: Interest Tag Categories (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/resources/interest-tagging/connect-resources-get-tag-categories.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-get-tag-categories.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bac9f7c62f68d59a6a68a23849e1efbcc9533a1b550a34ed964705622fe2fa73
products:
  - Industry Solutions
---

# Interest Tag Categories (GET)

Retrieve a list of tag categories assigned to an Interest Tag.

## Resource



```nolang
/connect/interest-tags/categories
```

## Example for GET



```nolang
https://{yourInstance}.salesforce.com/services/data/vXX.X/connect
/interest-tags/categories?tagId=0qOxx0000004C94EAE
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

54.0

## Requires Chatter

No

## HTTP Methods

GET

## Request Parameters for GET

| Parameter Name | Type    | Description                                                                                                                                                                                                                                                                      | Required or Optional | Available Version |
| -------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `limit`        | Integer | The maximum number of tag categories to return in the response.                                                                                                                                                                                                                  | Optional             | 54.0              |
| `offset`       | Integer | The offset for the next set of results. The offset parameter specifies the end of the last batch retrieved. For example, to retrieve 15 tag categories at a time:<ul><li>Request the first 15 with an offset of 0.</li><li>Request the second 15 with an offset of 15.</li></ul> | Optional             | 54.0              |
| `orderBy`      | String  | Order the results to display by the tag category name.                                                                                                                                                                                                                           | Optional             | 54.0              |
| `sort`         | String  | Sort the results in ascending or descending order.                                                                                                                                                                                                                               | Optional             | 54.0              |
| `tagId`        | String  | The ID of an Interest Tag for which you want to get the assigned tag categories.                                                                                                                                                                                                 | Required             | 54.0              |

## Response Body for GET

[Tag Category List](https://developer.salesforce.com/docs/industries/responses/connect-responses-tag-category-list.md)
