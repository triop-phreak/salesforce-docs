---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: acf89a0a290287ed5308588b0270e82d0d051dfb13620f1393d431658a984d59
title: VPL360UpdateAccountData
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl360updateaccountdata.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360updateaccountdata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a42f292057695dad45067b9d1a830756a2e8ef4bd96733ff8147af3700fa8cd0
products:
  - Media
---

# VPL360UpdateAccountData

This Omnistudio Data Mapper loads or updates the account and contact details, and returns the IDs of the updated records.

## Sample Input


```nolang
{
  "accountId": "0014W00002BvqD1QAJ",
  "billing": {
    "city": "abc",
    "country": "abc",
    "postalCode": 123123,
    "state": "abc",
    "street": "abc"
  },
  "contactId": "0034W00002KWZBwQAP",
  "phone": 1231231231,
  "shipping": {
    "city": "abc",
    "country": "abc",
    "customerName": "abc",
    "postalCode": 123123,
    "state": "abc",
    "street": "abc"
  }
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|accountId|Required|
|billing|Required|
|city|Required|
|contactId|Required|
|country|Required|
|customerName|Required|
|phone|Required|
|postalCode|Required|
|shipping|Required|
|state|Required|
|street|Required|

## Sample Output


```nolang
1- Contact: 0034W00002KWZBwQAP
2- Account: 0014W00002BvqD1QAJ
```

## Called By

-   Workflow: Self care Account Update


    -   LWC: vplS360SelfCareAccountDetails.js


        -   Integration Procedure: VPL360_UpdateAccountDetails


