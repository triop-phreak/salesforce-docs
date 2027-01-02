---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 114b0af8fd016648e7bd224120ea0e9a2452fe0f2bcecc1548ce0dceb76594c4
title: Transaction Ledger Summary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/resources/connect-resources-transaction-ledger.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-transaction-ledger.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48aec585e4a8868696d51b126bd608fa54eab749fcac17e08e8f82367a4b6f38
products:
  - Loyalty Management
---

# Transaction Ledger Summary

Retrieve an aggregate view on the transaction journal and the loyalty ledger records.

## Resource


```nolang
/loyalty/programs/${programName}/members/${membershipNumber}/transaction-ledger-summary
```

## Resource Examples


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/loyalty/programs/NTO/members/M1/transaction-ledger-summary
```


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/loyalty/programs/NTO/members/M1/transaction-ledger-summary?journalSubTypeName={provide_value}
```


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/loyalty/programs/NTO/members/M1/transaction-ledger-summary?pageNumber=2&journalTypeName={name}&journalSubTypeName={provide_value}
```

## Available Version

58.0

## Requires Chatter

No

## HTTP Methods

GET

## Query Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`journalSubTypeName`|String|Returns the transaction journals filtered by the specified journal subtype.|Optional|58.0|
|`additionalTransactionJournalAttributes`|String|Returns the list of transaction journal fields.|Optional|58.0|
|`journalTypeName`|String|Returns the transaction journals filtered by the specified journal type.|Optional|58.0|
|`pageNumber`|Integer|Returns the transaction journals for the specified page number.|Optional|58.0|
|`periodEndDate`|String|Returns the transaction journals filtered by the specified end date.|Optional|58.0|
|`periodStartDate`|String|Returns the transaction journals filtered by the specified start date.|Optional|58.0|

**Note:** The API returns the first page by default. Each page contains 200 transaction journals, which are sorted according to the date the transaction journal record was created.

## Response Body for GET

[Transaction Journal Summary Output](https://developer.salesforce.com/docs/marketing/loyalty-api/responses/connect-responses-transaction-ledgers-output.md)

