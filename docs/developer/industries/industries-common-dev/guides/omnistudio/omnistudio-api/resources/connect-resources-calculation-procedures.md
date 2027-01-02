---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4417992f1753dc8fe2cdacba0ecc413c912a5aada47df4e6bb77e7b0b14c220
title: Calculation Procedures
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/resources/connect-resources-calculation-procedures.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-calculation-procedures.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efc5ca24d76c4ef4d00a75d54f20d726a120eb9acf07b0a37778d6a7f90c0cdf
products:
  - Industry Solutions
---

# Calculation Procedures

Get a list of expression sets (also known as calculation procedure) based on a search text. The API returns a maximum of ten expression set records that contain the specified keyword.

## Resource



```nolang
/connect/omnistudio/evaluation-services
```

## Example URI



```nolang
/services/data/v53.0/connect/omnistudio/evaluation-services?searchKey=Expression
```

## Available Version

53.0

## Requires Chatter

No

## HTTP Methods

GET

## Request Parameters for GET

| Parameter Name | Type   | Description                                                         | Required or Optional | Available Version |
| -------------- | ------ | ------------------------------------------------------------------- | -------------------- | ----------------- |
| `searchKey`    | String | The user-entered search text to retrieve a list of expression sets. | Required             | 53.0              |

## Response Body for GET

[Calculation Procedure List Output](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-calculation-procedure-list-output.md)
