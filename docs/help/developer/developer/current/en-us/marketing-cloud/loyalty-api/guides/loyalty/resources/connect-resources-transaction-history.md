---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57a00fe230ecfb7bb72cdd67176d6423766f23443aeeefe8e0ed809f7312f575
title: Transaction History
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/resources/connect-resources-transaction-history.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-transaction-history.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efbc194b42f042942b11ed240cc2459665c41885a726d4e72153f3242b6bf2b0
products:
  - Loyalty Management
---

# Transaction History

Get transaction journals of a loyalty member belonging to a loyalty program. Obtain either accrual or redemption transaction journal records.

## Resource


```nolang
/connect/loyalty/programs/${programName}/transaction-history
```

## Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/connect/loyalty/programs/NTO/transaction-history?page=2
```

## Available Version

56.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`programName`|String|Name of the loyalty program.|Required|56.0|
|`page`|Integer|Number of the page you want returned. If you don’t specify a value, the first page is returned.|Optional|56.0|

**Note:** By default, each page contains 200 records.

## Request Body for POST

**JSON Example**


```nolang
{
   "membershipNumber":"doc_member1",
   "journalType":"Accrual",
   "journalSubType":"Social",
   "periodStartDate":"2022-01-27T00:00:00Z",
   "periodEndDate":"2022-11-27T00:00:00Z"
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`journalSubType`|String|The subtype of the transaction journal record.|Optional|56.0|
|`journalType`|String|The type of the transaction journal. Possible values include Accrual or Redemption.|Required|56.0|
|`membershipNumber`|String|The membership number of the loyalty program member.|Required|56.0|
|`periodEndDate`|String|Retrieve transaction journals until this date.|Optional|56.0|
|`periodStartDate`|String|Retrieve transaction journals starting on this date.|Required|56.0|

## Response Body for POST

[Loyalty View Transaction Journal History Output](https://developer.salesforce.com/docs/marketing/loyalty-api/responses/connect-responses-loyalty-view-t-j-history-output.md)

