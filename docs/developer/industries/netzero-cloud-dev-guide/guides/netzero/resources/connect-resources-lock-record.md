---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35453bafc8ee26ebd28c49b3ec2eaaeb05381b70c75a6abb1b321f52938482f7
title: Lock Record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/resources/connect-resources-lock-record.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-resources-lock-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a986617eb2ef4831971f762649bb22c0d95c89e8eb7d33f49a98e7a353d1aba6
products:
  - Net Zero
---

# Lock Record

Lock a record in Salesforce object to prevent data modification after carbon footprint is calculated.

## Resource


```nolang
/connect/sustainability/record-locking/lock/${recordId}
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/vXX.X​/connect/sustainability/record-locking/lock/0nyxx00000000hZAAQ
```

## Available Version

54.0

## Requires Chatter

No

## HTTP Methods

PUT

## Response Body for PUT

[Record Lock Unlock Output](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/responses/connect-responses-record-lock-unlock-output.md)

### Response Example


```nolang

{
   code : 0,
   message : "successfully lock the record"
}
```

