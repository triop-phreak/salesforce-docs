---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 352fd0e6b6d2c2de8bcc8f5da76db8f24d4636df09c82c62850d99b5f9bcc9d0
title: NotifyForFields Set to Where
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/using/events-and-notifications/notifyforfields-where.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/notifyforfields-where.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a334698604291c5d84999e946cd7519d1726ef1c685d19127c09e016136c73ab
products:
  - Salesforce Platform
---

# NotifyForFields Set to Where

When you set the value of `PushTopic.NotifyForFields` to `Where`, a change to any field value in the record as long as that field is referenced in the query WHERE clause causes the Streaming API matching logic to evaluate the record to determine whether to generate a notification.

If the `PushTopic.NotifyForFields` value is `Where`, the PushTopic query must have a WHERE clause with at least one field other than `Id`.

|Event|A notification is generated when|
|-----|--------------------------------|
|Record is created|The record field values match the values specified in the WHERE clause.|
|Record is updated|The following conditions are met.  <ul><li>A change occurs in one or more record fields specified in the PushTopic query WHERE clause.</li><li>The record values of the fields specified in the WHERE clause all match the values in the PushTopic query WHERE clause.</li></ul>|

**Examples**

|PushTopic Query|Result|
|---------------|------|
|`SELECT Id, f1, f2 FROM Invoice_Statement__c WHERE f3 = 'abc' AND f4 LIKE 'xyz'`|Generates a notification if f3 or f4 have changed and the values match the values in the WHERE clause.|
|`SELECT Id FROM Invoice_Statement__c WHERE f3 = 'abc' AND f4 LIKE 'xyz'`|Generates a notification if f3 or f4 have changed and the values match the values in the WHERE clause.|
|`SELECT Id, f1, f2 FROM Invoice_Statement__c WHERE f3 = 'abc' AND f4 LIKE 'xyz' AND Id IN ('a07B0000000KWZ7IAO', 'e10R0000000KEU9IAO', 'v32B0000000KWZ7YEP')`|Generates a notification if f3 or f4 have changed, f3 and f4 match the values in the WHERE clause, and the record ID is contained in the WHERE clause IN list.|

