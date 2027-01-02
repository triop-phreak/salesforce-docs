---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f960b01830dd43bca39d025d78431a9e859bc9e66ce69fe5c037722d14121b2b
title: Notifications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/using/events-and-notifications/notifications.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/notifications.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0c2ed7e98e5c81e23ab445c0595ffef441659ef5114421f78ec54fd8262fddb
products:
  - Salesforce Platform
---

# Notifications

After a record is created or updated (an event), the record is evaluated against the PushTopic query and a notification might be generated. A notification is the message sent to the channel as the result of an event. The notification is a JSON formatted message. The PushTopic field `NotifyForFields` specifies how the record is evaluated against the PushTopic query. The `NotifyForFields` values are:

|`NotifyForFields` Value|Description|
|-----------------------|-----------|
|`All`|Notifications are generated for all record field changes, provided the evaluated records match the criteria specified in the WHERE clause.|
|`Referenced (default)`|Changes to fields referenced in the SELECT and WHERE clauses are evaluated. Notifications are generated for the evaluated records only if they match the criteria specified in the WHERE clause.|
|`Select`|Changes to fields referenced in the SELECT clause are evaluated. Notifications are generated for the evaluated records only if they match the criteria specified in the WHERE clause.|
|`Where`|Changes to fields referenced in the WHERE clause are evaluated. Notifications are generated for the evaluated records only if they match the criteria specified in the WHERE clause.|

The fields that you specify in the PushTopic query SELECT clause are contained in the notification message.

