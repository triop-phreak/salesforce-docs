---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 488f878d62c541c4b145076763218d674a6971b32c7f806359f4f015920fb0cd
title: Decision Matrices
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/resources/connect-resources-decision-matrices.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-decision-matrices.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10507d3b79c3178d8fd60757f16f2707ffb6d56d2a3bf66b19b21451f4b77e1c
products:
  - Industry Solutions
---

# Decision Matrices

Get a list of decision matrices ( also known as calculation matrix) based on a search text. The API returns a maximum of ten decision matrices records that contain the specified keyword.

## Resource



```nolang
/connect/omnistudio/decision-matrices
```

## Example URI



```nolang
/services/data/v53.0/connect/omnistudio/decision-matrices?searchKey=Test
```

## Available Version

53.0

## Requires Chatter

No

## HTTP Methods

GET

## Request Parameters for GET

| Parameter Name | Type   | Description                                                           | Required or Optional | Available Version |
| -------------- | ------ | --------------------------------------------------------------------- | -------------------- | ----------------- |
| `searchKey`    | String | The user-entered search text to retrieve a list of decision matrices. |                      | 53.0              |

## Response Body for GET

[Decision Matrix Result List](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-decision-matrix-result-list.md)
