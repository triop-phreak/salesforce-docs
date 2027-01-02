---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: efce51e74243628e9765d605970644b4c607e632881d25df4a3b60033f74837b
title: TenantSecurityNotification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-tenantsecuritynotification.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecuritynotification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06f7f5f0fc616f95b32e40f7ad043191bd81b458901f86e8dedb62935a15ff01
products:
  - Salesforce Platform
---
# TenantSecurityNotification

Stores information about notifications that were triggered in Security Center as a function of the Alerts feature. For more information, see [Create Alerts for Security Changes](https://help.salesforce.com/s/articleView?id=xcloud.security_center_create_alerts.htm&type=5).

## Version

Introduced in API version 53.0.

This object is available to Security Center subscribers in API version 54.0 and later.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is read-only.

## Fields

### MetricCount

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The metric count that triggered the notification.

### MetricIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the type of metric that was counted.

### MetricsType

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The metric for which the notification was sent.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the triggered notification rule.

### NotificationDate

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date and time that the notification was sent.

### NotificationType

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The type of notification sent. For example, a Chatter feed or push notification.

### Operator

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Introduced:** API version 54.0
- **Description:** The quantity of metrics used to measure.

### RecipientEmails

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 54.0
- **Description:** The email addresses of the recipients who receive security notifications.

### RuleName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The name of the notification rule.

### Tenant

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the tenant for which the notification was triggered.

### TenantName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The org name of the tenant for which the notification was triggered.

### Threshold

- **Type:** int
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Introduced:** API version 54.0
- **Description:** The threshold value that triggered the notification.

### TriggerType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0
- **Description:** The type of trigger that set off the notification. For example, a security change was made.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [TenantSecurityNotificationChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [TenantSecurityNotificationFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [TenantSecurityNotificationHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [TenantSecurityNotificationOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [TenantSecurityNotificationShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

