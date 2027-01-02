---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a7c88bb98a381668988d30c9c87fe2e2c6dbdfdf22cb34939d1d5d38424206f
title: NotifyForFields Set to Referenced
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/using/events-and-notifications/notifyforfields-referenced.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/notifyforfields-referenced.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0bed2e5b0115e7f4a5291e05a8fe24b0688b71a3675525d8eb3837228a982e51
products:
  - Salesforce Platform
---

# NotifyForFields Set to Referenced

When you set the value of `PushTopic.NotifyForFields` to `Referenced`, a change to any field value in the record as long as that field is referenced in the query SELECT clause or WHERE clause causes the Streaming API matching logic to evaluate the record to determine whether to generate a notification.

If the `PushTopic.NotifyForFields` value is `Referenced`, the PushTopic query must have a SELECT clause with at least one field other than ID or a WHERE clause with at least one field other than Id.

|Event|A notification is generated when|
|-----|--------------------------------|
|Record is created|The record field values match the values specified in the WHERE clause.|
|Record is updated|The following conditions are met.  <ul><li>A change occurs in one or more record fields that are specified in the PushTopic query SELECT or WHERE clause.</li><li>For fields specified in the WHERE clause, all record field values match the values in the WHERE clause.</li></ul>|

**Examples**

|PushTopic Query|Result|
|---------------|------|
|`SELECT Id, f1, f2, f3 FROM Invoice_Statement__c`|Generates a notification if f1, f2, or f3 have changed.|
|`SELECT Id, f1, f2 FROM Invoice_Statement__c WHERE f3 = 'abc' AND f4 LIKE 'xyz'`|Generates a notification if f1, f2, f3, or f4 have changed and f3 and f4 match the values in the WHERE clause.|
|`SELECT Id FROM Invoice_Statement__c WHERE f3 = 'abc' AND f4 LIKE 'xyz'`|Generates a notification if f3 and f4 have changed and f3 and f4 match the values in the WHERE clause.|
|`SELECT Id, f1, f2 FROM Invoice_Statement__c WHERE Id IN ('a07B0000000KWZ7IAO', 'e10R0000000KEU9IAO', 'v32B0000000KWZ7YEP')`|Generates a notification if f1 or f2 have changed and the record ID is contained in the WHERE clause IN list.|
|`SELECT Id, f1, f2 FROM Invoice_Statement__c WHERE f3 = 'abc' AND f4 LIKE 'xyz' AND Id IN ('a07B0000000KWZ7IAO', 'e10R0000000KEU9IAO', 'v32B0000000KWZ7YEP')`|Generates a notification if f1, f2, f3, or f4 have changed, f3 and f4 match the values in the WHERE clause, and the ID is contained in the WHERE clause IN list.|

