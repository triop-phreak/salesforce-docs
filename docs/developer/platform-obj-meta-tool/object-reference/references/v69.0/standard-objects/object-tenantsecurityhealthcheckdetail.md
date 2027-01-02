---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a34ca9861989e18d471901b300a9e4548f4b923da357a959d133ed5898bb29d
title: TenantSecurityHealthCheckDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-tenantsecurityhealthcheckdetail.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecurityhealthcheckdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8a94abd965c556279d0790c69590cff6786c8a7e45f29e871f63a27fc922fa8
products:
  - Salesforce Platform
---
# TenantSecurityHealthCheckDetail

Stores the details of Health Check scores for a connected tenant. The Health Check detail page in Security Center displays scores and settings for all your tenants in one place. Use this object to get settings and risks per tenant on a selected date.

## Version

Introduced in API version 51.0.

This object is available to Security Center subscribers in API version 53.0 and later.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is read-only.

## Fields

### HealthCheckSettingIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The unique ID of the Health Check setting within your organization.

### HealthCheckTrendKey

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the Health Check trend related to the Health Check detail records.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the tenant that was scored.

### OrgValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The org’s value for the security setting.

### RiskType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The level of risk of the org’s security setting value.
- **Possible values:**
  - **HIGH_RISK** — HIGH_RISK
  - **MEDIUM_RISK** — MEDIUM_RISK
  - **MEETS_STANDARD** — MEETS_STANDARD

### Setting

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The name of the security setting. For example, Minimum Password Length.

### SettingGroup

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The name of the security setting group in Setup that this setting is in. For example, Password Policies.

### SettingRiskCategory

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The level of risk of the org’s security settings.
- **Possible values:**
  - **HIGH_RISK** — HIGH_RISK
  - **INFORMATIONAL** — INFORMATIONAL
  - **LOW_RISK** — LOW_RISK
  - **MEDIUM_RISK** — MEDIUM_RISK

### StandardValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The recommended standard value for the security setting.

### Tenant

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the tenant that was scored.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [TenantSecurityHealthCheckDetailChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [TenantSecurityHealthCheckDetailFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [TenantSecurityHealthCheckDetailHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [TenantSecurityHealthCheckDetailOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [TenantSecurityHealthCheckDetailShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

