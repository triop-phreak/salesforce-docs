---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1eaa65f1367dbbbae21b6ae6a373c1e5e7d20e0f02be7390249a1be1de50a820
title: TenantSecurityLicense
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-tenantsecuritylicense.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecuritylicense.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec1eeb3ae98214cbe16c999cd11c32077ef47a276c7d3fc2b3b629369638c490
products:
  - Salesforce Platform
---
# TenantSecurityLicense

Stores license usage information within Security Center.

## Version

Introduced in API version 59.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is available only for Security Center subscribers. This object is read-only.

## Fields

### Action

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The type of change made to the license. Possible values are:

- `ADDED`
- `REMOVED`
- `UPDATED`

### ActionDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The timestamp for when this change was made.

### DetailIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The identifier for the tenant security license detail record. This field is unique within your org.

### ExpirationDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date on which this license expires.

### MetricIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the corresponding TenantSecurityMonitorMetric.

### MetricsType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of license collected by this metric.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the license.

### Status

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The status of the license.

### Tenant

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the tenant with this license.

### TenantName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the tenant with this license.

### TotalLicenses

- **Type:** int
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The total number of licenses.

### UsedLicenses

- **Type:** int
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The number of used licenses.

### UsedLicensesLastUpdated

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date that the used licenses were last updated for this tenant.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [TenantSecurityLicenseChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [TenantSecurityLicenseFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [TenantSecurityLicenseHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [TenantSecurityLicenseOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [TenantSecurityLicenseShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

