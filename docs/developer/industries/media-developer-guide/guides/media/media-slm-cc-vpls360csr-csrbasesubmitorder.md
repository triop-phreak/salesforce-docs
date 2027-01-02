---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f39007c259d08441d7624765ae302fc373720cd97f2b03f8c49ab61f6e4d28e6
title: vpls360csr_CsrBaseSubmitOrder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpls360csr-csrbasesubmitorder.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-csrbasesubmitorder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f25acecedde38bca0cc775fcf8e8b1f08224a99d770dd6bd5a5f177d2c7e0ee
products:
  - Media
---

# vpls360csr_CsrBaseSubmitOrder

This Integration Procedure changes an order created in the agent console while changing the base package for a subscriber.

## Sample Input


```nolang
{
    "cartId": "8014W000000lIYFQA2"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|cartId|Required|

## Sample Output


```nolang
{
  "confirm": {
    "records": [
      {
        "contextOrderId": "8014W000000lIYFQA2",
        "displaySequence": -1,
        "messages": []
      }
    ],
    "messages": [
      {
        "message": "Submission of order 8014W000000lIYFQA2 was successful.",
        "severity": "INFO",
        "code": "200"
      }
    ],
    "totalSize": 1
  }
}

```

## Called By

-   Flows:


    -   Agent console: Change Base Package

-   Components:


    -   Omniscript: vpls360csrChangeBasePackage


## Calls

-   Remote Action:


    -   Call: vlocity_cmt.CPQAppHandler

    -   Method: checkout


