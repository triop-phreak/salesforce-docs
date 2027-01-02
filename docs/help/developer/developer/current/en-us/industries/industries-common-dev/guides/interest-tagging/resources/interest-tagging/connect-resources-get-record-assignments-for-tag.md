---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47e1e17ba7845b42bc8126837d728719cd5e70a29839f02469a0f59b3b0e3c81
title: Interest Tag Assignments (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/resources/interest-tagging/connect-resources-get-record-assignments-for-tag.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-get-record-assignments-for-tag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8af99236fe71d8cc543d53ff33a9a6962d3371336397ca7538f200ae7238dff8
products:
  - Industry Solutions
---

# Interest Tag Assignments (GET)

Retrieve a list of record assignments by an Interest Tag.

## Resource



```nolang
/connect/interest-tags/assignments/tag/${tagId}
```

## Example for GET



```nolang
https://{yourInstance}.salesforce.com/services/data/vXX.X/connect
/interest-tags/assignments/tag/0qOxx0000004C94EAE
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

54.0

## Requires Chatter

No

## HTTP Methods

GET

## Request Parameters for GET

| Parameter Name | Type    | Description                                                                                                                                                                                                                                                                   | Required or Optional | Available Version |
| -------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `limit`        | Integer | The maximum number of assignments to return in the response.                                                                                                                                                                                                                  | Optional             | 54.0              |
| `offset`       | Integer | The offset for the next set of results. The offset parameter specifies the end of the last batch retrieved. For example, to retrieve 15 assignments at a time:<ul><li>Request the first 15 with an offset of 0.</li><li>Request the second 15 with an offset of 15.</li></ul> | Optional             | 54.0              |
| `orderBy`      | String  | Order the results to display by the assignment name.                                                                                                                                                                                                                          | Optional             | 54.0              |
| `sort`         | String  | Sort the results in ascending or descending order.                                                                                                                                                                                                                            | Optional             | 54.0              |

## Response Body for GET

[Tag Record Assignment Collection](https://developer.salesforce.com/docs/industries/responses/connect-responses-tag-record-assignment-collection.md)
