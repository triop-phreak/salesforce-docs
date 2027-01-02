---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd0e0ebf5c7741d9cf7f2b99fdd18b11b6f9bb46c42b59595ff2e05dd82c9d47
title: Security and the PushTopic Query
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/using/pushtopics/security-pushtopic-query.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/security-pushtopic-query.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d7de38a79e1553022d175b5538a4c9c3d41b24d948aabbeedc4e3bda952364a
products:
  - Salesforce Platform
---

# Security and the PushTopic Query

Subscribers receive notifications about records that were created, updated, deleted, or undeleted if they have:

-   Field-level security access to the fields specified in the `WHERE` clause
-   Read access on the object in the query
-   Read access on the PushTopic
-   Visibility of the new or modified record based on sharing rules

If the subscriber doesn’t have access to fields referenced in the query SELECT clause, then those fields aren’t included in the notification. If the subscriber doesn’t have access to all fields referenced in the query WHERE clause, then they don’t receive the notification. In addition to the field permissions that the subscriber must have, the user who creates or manipulates the record, which causes the notification to be generated, must have sufficient permissions to the fields in the SELECT clause. Otherwise, the notification that the subscriber receives doesn't include the fields the user doesn't have access to even if the subscriber has access to them.

For example, assume a user tries to subscribe to a PushTopic with this `Query` value.

```soql
SELECT Id, Name, SSN__c
FROM Employee__c 
WHERE Bonus_Received__c = true AND Bonus_Amount__c > 20000

```

If the subscriber doesn't have access to `Bonus_Received__c` or `Bonus_Amount__c`, the subscription fails. If the subscriber doesn’t have access to `SSN__c`, then it isn’t returned in the notification. If the subscriber has access to the SSN__c field but the user who created or manipulated the record doesn't, the subscriber doesn't receive this field in the notification.

If the subscriber already successfully subscribed to the PushTopic, but the field-level security changes and the user no longer has access to one of the fields referenced in the WHERE clause, then no streamed notifications are sent.

