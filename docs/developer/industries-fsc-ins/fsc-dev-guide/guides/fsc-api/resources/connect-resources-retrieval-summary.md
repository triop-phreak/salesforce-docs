---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72a642e7e46aebe4d3b57f8adf4ee28ec1e9e161c1c2b922dbe9c8a8fc95dfb9
title: Retrieval Summary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-retrieval-summary.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-retrieval-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11c0e4389f5550b7d2b24e8dfd97820a5e547cf444e2134edbccd38b7fbb3ad5
products:
  - Financial Services
---

# Retrieval Summary

Get the data of a retrieval summary definition by using the root record ID and the retrieval summary defTinition ID.

## Resource


```nolang
/connect/retrieval-summary/runtime/{RETRIEVAL_SUMMARY_DEFINITION_API_NAME}/ROOT_RECORD_ID
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/retrieval-summary/runtime/HOUSEHOLD_API_FOR_WEALTH_MANAGEMENT/001_WS000003GUK2_IAA
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

61.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`fetchRealTime`|Boolean|Indicates whether the household financial data has to be fetched in real time for financial accounts, financial holdings, assets and liabilities, and members of a household.|Optional|63.0|

## Response Body for GET

[Retrieval Summary Result](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-retrieval-summary-result.md)

