---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94207dce43e2f368fe93810f2519e0cd4117a486d65e6b78437bd567138e1c6f
title: NotifyForFields Set to Select
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/using/events-and-notifications/notifyforfields-select.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/notifyforfields-select.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f480ac485527a0581b434b16207818081f309a443803e9333aba44307583b20
products:
  - Salesforce Platform
---

# NotifyForFields Set to Select

When you set the value of `PushTopic.NotifyForFields` to `Select`, a change to any field value in the record, as long as that field is referenced in the query SELECT clause, causes the Streaming API matching logic to evaluate the record to determine whether to generate a notification.

If the `PushTopic.NotifyForFields` value is `Select`, the PushTopic query must have a SELECT clause with at least one field other than ID.

|Event|A notification is generated when|
|-----|--------------------------------|
|Record is created|The record field values match the values specified in the WHERE clause.|
|Record is updated|The following conditions are met.  <ul><li>A change occurs in one or more record fields specified in the PushTopic query SELECT clause.</li><li>The record values of the fields specified in the WHERE clause all match the values in the PushTopic query WHERE clause.</li></ul>|

**Examples**

|PushTopic Query|Result|
|---------------|------|
|`SELECT Id, f1, f2, f3 FROM Invoice_Statement__c`|Generates a notification if f1, f2, or f3 have changed.|
|`SELECT Id, f1, f2 FROM Invoice_Statement__c WHERE f3 = 'abc' AND f4 LIKE 'xyz'`|Generates a notification if f1 or f2 have changed and f3 and f4 match the values in the WHERE clause.|
|`SELECT Id, f1, f2 FROM Invoice_Statement__c WHERE Id IN ('a07B0000000KWZ7IAO', 'e10R0000000KEU9IAO', 'v32B0000000KWZ7YEP')`|Generates a notification if f1 or f2 have changed and ID is contained in the WHERE clause IN list.|
|`SELECT Id, f1, f2 FROM Invoice_Statement__c WHERE f3 = 'abc' AND f4 LIKE 'xyz' AND Id IN ('a07B0000000KWZ7IAO', 'e10R0000000KEU9IAO', 'v32B0000000KWZ7YEP')`|Generates a notification if f1 or f2 have changed, f3 and f4 match the values in the WHERE clause, and the ID is contained in the WHERE clause IN list.|

