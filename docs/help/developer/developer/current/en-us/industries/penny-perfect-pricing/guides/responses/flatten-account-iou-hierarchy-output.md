---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d71826603c5b8a425f6d1da80f48843ca1e31654a93ba3ce2dd1707d58943f3
title: Flatten Account Internal Organization Unit Hierarchy Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/penny-perfect-pricing/guides/responses/flatten-account-iou-hierarchy-output.md
canonical_url: https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/flatten-account-iou-hierarchy-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2fd2d08429f5a0b28dbe8058db5288ef89966e03b3325782946a1cfa2995dd1
products:
  - Industry Solutions
---
# Flatten Account Internal Organization Unit Hierarchy Output

Output representation of the flatten account IOU hierarchy operation.

## JSON example

```json
{
  "isSuccess": true,
  "submittedCount": 1,
  "failedCount": 0,
  "failedRecords": []
}
```

## Properties

| Property Name    | Type                                                                                                         | Description                                                                        | Available Version |
| ---------------- | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- | ----------------- |
| `isSuccess`      | Boolean                                                                                                      | Specifies whether every submitted account was processed successfully.              | 68.0              |
| `submittedCount` | Integer                                                                                                      | Specifies the number of accounts submitted in the request.                         | 68.0              |
| `failedCount`    | Integer                                                                                                      | Specifies the number of submitted accounts that failed to process.                 | 68.0              |
| `failedRecords`  | [Flatten Account Internal Organization Unit Hierarchy Failed Record](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/flatten-account-iou-failed-record.md)[] | Provides details of accounts that failed to process. Empty when isSuccess is true. | 68.0              |
