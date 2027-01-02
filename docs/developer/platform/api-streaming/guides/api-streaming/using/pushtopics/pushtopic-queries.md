---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c47d502aca20dd20c21c578656d922dcca87638e652ea841af73d220a79c001
title: PushTopic Queries
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/using/pushtopics/pushtopic-queries.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/pushtopic-queries.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1093fca6075632511136135f40e4ba99819b629a7ea5eb346249df39ad9c056c
products:
  - Salesforce Platform
---

# PushTopic Queries

The PushTopic query is the basis of the PushTopic channel and defines which record create, update, delete, or undelete events generate a notification. This query must be a valid SOQL query. To ensure that notifications are sent in a timely manner, the following requirements apply to PushTopic queries.

-   The query `SELECT` clause must include `Id`. For example: `SELECT Id, Name FROM....`
-   Only one entity per query.
-   The object must be valid for the specified API version.

The fields that you specify in the PushTopic SELECT clause make up the body of the notification that is streamed on the PushTopic channel. For example, if your PushTopic query is `SELECT Id, Name, Status__c FROM Invoice_Statement__c`, then the `ID`, `Name` and `Status__c` fields are included in any notifications sent on that channel. Following is an example of a notification message that might appear in that channel:

```nolang
{
  "channel": "/topic/InvoiceStatementUpdates",
  "data":
  {
    "event":
    {

      "createdDate":"2016-03-29T16:40:08.208Z",
      "replayId":13,
      "type":"created"

    },
    "sobject":
    {
      "Name": "INV-0001", 
      "Id": "a00D0000008o6y8IAA",
      "Status__c": "Open"
    }
  }
}
```

If you change a PushTopic query, those changes take effect immediately on the server. A client receives events only if they match the new SOQL query. If you change a PushTopic `Name`, live subscriptions are not affected. New subscriptions must use the new channel name.

**note:** In API version 37.0 and later, the time format of the `createdDate` field value has changed to make it consistent with the time format used in the Salesforce app. The time portion now ends with a `Z` suffix instead of `+0000`. Both suffixes denote a UTC time zone.

