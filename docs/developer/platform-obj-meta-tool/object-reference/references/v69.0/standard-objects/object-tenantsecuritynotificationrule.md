---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b8bd0b7dc10c532b05b5cda862a4071ded626ba7e3d517b07b54cf7d5e0cbfb
title: TenantSecurityNotificationRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-tenantsecuritynotificationrule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecuritynotificationrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af4ff480c11da19b0c5de603564fadc934a2d8c4f76a5b18e739db900789eb49
products:
  - Salesforce Platform
---
# TenantSecurityNotificationRule

Stores an alert configured in the Security Center Alerts feature to notify recipients of changes made to security settings. For more information, see [Create Alerts for Security Changes](https://help.salesforce.com/s/articleView?id=xcloud.security_center_create_alerts.htm&type=5). This object is available to Security Center subscribers in API version 53.0 and later.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is read/write.

## Fields

### MetricsType

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The type of data being collected.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the metric for which data is being collected.

### NotificationRuleIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the alert that was triggered. This field is unique within your organization.

### NotificationType

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The type of notification used for the alert. The options are:

- `Email`
- `In-App`

### Operator

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The operator for the change that triggered the alert. For example, greater than.

### RecipientEmails

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The email addresses for the recipients of the alert details.

### RuleName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the custom alert that triggered the notification. This field is unique within your organization.

### Status

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The status of the alert setting. The options are:

- `Active`
- `Draft`
- `Inactive`

### Threshold

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The threshold value that triggered the alert.

### TriggerType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The type of trigger used for the alert. The values are:

- `Always`
- `On Change`

### Version

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The version number of the custom alert.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [TenantSecurityNotificationRuleChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [TenantSecurityNotificationRuleFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [TenantSecurityNotificationRuleHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [TenantSecurityNotificationRuleOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [TenantSecurityNotificationRuleShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

