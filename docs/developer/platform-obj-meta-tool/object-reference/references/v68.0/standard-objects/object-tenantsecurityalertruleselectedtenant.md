---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0fc4b5d3a52ca1ceedfb26a83d00f5f557a0c1c90a3842aaff9ca563f1b26a62
title: TenantSecurityAlertRuleSelectedTenant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-tenantsecurityalertruleselectedtenant.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecurityalertruleselectedtenant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bfacfcc2f3e48cb2680a0053843b04f9f8b238e59c0d0ae1ea964154ab355c0f
products:
  - Salesforce Platform
---
# TenantSecurityAlertRuleSelectedTenant

Stores information about a Security Center alert rule for tenants.

## Version

Introduced in API version 55.0.

This object is available for Security Center subscribers in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is read-only.

## Fields

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the metric for the data collected.

### NotificationRuleIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the corresponding TenantSecurityNotificationRule.

### Tenant

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the tenant (org) that this record is for.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [TenantSecurityAlertRuleSelectedTenantChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [TenantSecurityAlertRuleSelectedTenantFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [TenantSecurityAlertRuleSelectedTenantHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [TenantSecurityAlertRuleSelectedTenantOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [TenantSecurityAlertRuleSelectedTenantShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

