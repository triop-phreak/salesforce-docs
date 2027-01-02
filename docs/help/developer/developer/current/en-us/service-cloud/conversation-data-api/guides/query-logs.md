---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 943839afc38ac473eb880f5afb5b9d13dc5cde07226d10cd300cc57e1251f470
title: Query Conversation Data API Logs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/conversation-data-api/guides/query-logs.md
canonical_url: https://developer.salesforce.com/docs/service/conversation-data-api/guide/query-logs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f407186b7a10e8adeac7b82aa65a48fbe0186bab7e822aa701f2e0818bcd0a59
products:
  - Digital Engagement
---
# Query Conversation Data API Logs

You can track the status of your delete requests using the [ConversationApiLog](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversationapilog.htm) object.

```
SELECT Id, Action, Context, Name, Operation, OwnerId, Parameter, RequestedById, RequestedDate, RequestedEntityIdentifier, RequestedEntityType, Status, StatusHistory
FROM ConversationApiLog
WHERE Id='YOUR_ConversationApiLog_ID'
```
