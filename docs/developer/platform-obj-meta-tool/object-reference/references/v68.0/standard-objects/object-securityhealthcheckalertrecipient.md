---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf1d78925fdf63c637dceed3f14dd8849b5dd8483db3ea643f3633c343b95f02
title: SecurityHealthCheckAlertRecipient
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-securityhealthcheckalertrecipient.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-securityhealthcheckalertrecipient.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7813eb14a01f68a7d96d735f4aa41d9897ee30eca6837d4dbeef23398bd0996a
products:
  - Salesforce Platform
---
# SecurityHealthCheckAlertRecipient

Represents a recipient configuration for Security Health Check alerts. Use this object to manage who receives Security Health Check notifications and how they are delivered.

## Version

Introduced in API version 66.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### IsAdminNotifyEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether admin notification is enabled for Security Health Check alerts. The default value is false.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Security Health Check alert recipient configuration.

### NotificationType

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The type of notification sent. For example, a Chatter feed or push notification.

### RecipientEmails

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The email addresses of the recipients who receive Security Health Check alerts.

