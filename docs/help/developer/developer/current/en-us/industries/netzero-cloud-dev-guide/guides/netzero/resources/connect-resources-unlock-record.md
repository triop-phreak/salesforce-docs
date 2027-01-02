---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a614252888464fa0606f2992923a51667689c1cebf0977a26390eeabd16a35e
title: Unlock Record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/resources/connect-resources-unlock-record.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-resources-unlock-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b77088a109bb190a829cd84d36ba1e1ec9c752de6945fa065f6c74076aa6fa1b
products:
  - Net Zero
---

# Unlock Record

Unlock a record in Salesforce object to update data.

## Resource


```nolang
/connect/sustainability/record-locking/unlock/${recordId}
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/vXX.X​/connect/sustainability/record-locking/unlock/0nyxx00000000hZAAQ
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
   message : "successfully unlock the record"
}
```

