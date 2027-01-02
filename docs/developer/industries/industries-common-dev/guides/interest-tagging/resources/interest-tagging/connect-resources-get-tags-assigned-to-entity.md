---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e93fc226f798ba411dc6c73d09fecf6d93b01278de0bd636a2204b6a9f05b0a
title: Interest Tags for Records (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/resources/interest-tagging/connect-resources-get-tags-assigned-to-entity.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-get-tags-assigned-to-entity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 739c9d6551a1fbafafcb26607e7dc44c5c3f161a0e0d957dad8915fee4a277d7
products:
  - Industry Solutions
---

# Interest Tags for Records (GET)

Retrieve a list of Interest Tags assigned to a Salesforce object record.

## Resource



```nolang
/connect/interest-tags/assignments/entity/${recordId}
```

The {recordId} parameter is the ID of the record.

## Example



```nolang
https://{yourInstance}.salesforce.com/services/data/vXX.X/connect
/interest-tags/assignments/entity/0qRxx0000004C9mm
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

54.0

## Requires Chatter

No

## HTTP Methods

GET

## Request Parameters for GET

| Parameter Name | Type    | Description                                                                                                                                                                                                                                                                     | Required or Optional | Available Version |
| -------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `limit`        | Integer | The maximum number of Interest Tags to return in the response.                                                                                                                                                                                                                  | Optional             | 54.0              |
| `offset`       | Integer | The offset for the next set of results. The offset parameter specifies the end of the last batch retrieved. For example, to retrieve 15 Interest Tags at a time:<ul><li>Request the first 15 with an offset of 0.</li><li>Request the second 15 with an offset of 15.</li></ul> | Optional             | 54.0              |
| `orderBy`      | String  | Order the results to display by Interest Tags name.                                                                                                                                                                                                                             | Optional             | 54.0              |
| `sort`         | String  | Sort the results in ascending or descending order.                                                                                                                                                                                                                              | Optional             | 54.0              |

## Response Body for GET

[Interest Tag List](https://developer.salesforce.com/docs/industries/responses/connect-responses-interest-tag-list.md)
