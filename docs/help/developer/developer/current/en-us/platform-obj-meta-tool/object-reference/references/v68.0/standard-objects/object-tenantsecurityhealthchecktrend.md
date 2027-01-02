---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 483b3bae3ca25540acb75d7e9c5aac82f6088af6cf64799af227f5727eb3e5c1
title: TenantSecurityHealthCheckTrend
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-tenantsecurityhealthchecktrend.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecurityhealthchecktrend.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99ef84fbddc507e5ed6707fd5a00537da1496ea5546c34e94aa4ba8a724bf171
products:
  - Salesforce Platform
---
# TenantSecurityHealthCheckTrend

Stores the history of Security Health Check scores for a connected tenant within Security Center. Health Check in Security Center displays Health Check scores and the average risk settings for all your tenants in one place. This object belongs to the parent tenant and stores Health Check data pushed from child tenants. This object is available for Security Center subscribers in API version 53.0 and later.

## Version

Introduced in API version 46.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is read-only.

## Fields

### Baseline

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The definition of an org’s security settings standards.

### HighRisk

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Indicates that fields with this picklist value contain data highly sensitive to your company.

### Informational

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Indicates that fields with this picklist value contain data that isn't sensitive for your company.

### LowRisk

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Indicates that fields with this picklist value contain data with low sensitivity for your company.

### MediumRisk

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Indicates that fields with this picklist value contain data with moderate sensitivity for your company.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the tenant that was scored.

### ProcessedTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The time when the Health Check score was calculated.

### Score

- **Type:** double
- **Properties:** Create, Filter, Sort, Update
- **Description:** The summary score that shows how your org measures against a security baseline.

### ScoreDelta

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The percentage amount that the Health Check score changed.

### Tenant

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the tenant that was scored.

### TenantOriginalIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Introduced:** API version 50.0
- **Description:** The original identifier for the tenant's Health Check Trend record. This field is unique within your org.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [TenantSecurityHealthCheckTrendChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [TenantSecurityHealthCheckTrendFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [TenantSecurityHealthCheckTrendHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [TenantSecurityHealthCheckTrendOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [TenantSecurityHealthCheckTrendShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

