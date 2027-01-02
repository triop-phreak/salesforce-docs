---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e92da71ee326ff678b7978a0daad4ec8fa5b13ba2b7df1b1b7ee05c61f94919f
title: TenantUsageEntitlement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-tenantusageentitlement.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantusageentitlement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c74f5773b804ea2ade947550bb8f4ac8f209f19579c9c33b950c06d86234bcd3
products:
  - Salesforce Platform
---
# TenantUsageEntitlement

Represents a data structure that contains information about the features or functionalities that a Salesforce org has access to.

## Version

Introduced in API version 28.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`

## Fields

### AmountUsed

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 31.0
- **Description:** The quantity of an entitlement that has been used.

### CurrentAmountAllowed

- **Type:** double
- **Properties:** Filter, Sort
- **Description:** The amount of an entitlement that a tenant is allowed to use.

### EndDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The end date of the setting, based on license end dates that entitle the org to that setting.

### Frequency

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** How often the tenant's entitlement data is automatically reviewed to see how much of the entitlement has been used.
- **Possible values:**
  - **Daily** — Daily
  - **Fortnightly** — Fortnightly
  - **Monthly** — Monthly
  - **Once** — Once
  - **Quarterly** — Quarterly
  - **Weekly** — Weekly
  - **Yearly** — Yearly

### HasRollover

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates that a certain amount of a customer's unused entitlements from a set time period can be added to the next set time period. This field is reserved for future use.

The default value is `false`.
- **Default value:** false

### IsPersistentResource

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates that the data that will be saved and available for future use even after closing a session.

The default value is `false`.
- **Default value:** false

### MasterLabel

- **Type:** string
- **Properties:** Group, Nillable
- **Introduced:** API version 30.0
- **Description:** The overarching name of an element in your organization. A MasterLabel is visible to customers.

### OverageGrace

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Description:** The percentage of the Allowed Amount that a customer can use without incurring an additional charge. The default value is 100% (no overage grace). This field is reserved for future use.

### ResourceGroupKey

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Tracks resource usage across different segments for the same setting. For example, a Messages entitlement that tracks email messages and SMS messages separately could have one ResourceGroupKey of SMS and another ResourceGroupKey of Email. In most cases though, TenantUsageEntitlements are configured for the org and not by segment.

### Setting

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** A rule or attribute that can be used to configure the appearance or actions in an organization.

### StartDate

- **Type:** date
- **Properties:** Filter, Group, Sort
- **Description:** This date is the earliest start date of any license contributing to the provisioning aggregation output.

### UsageDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 31.0
- **Description:** The date an event occurred that deducted from the tenant's entitlement.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [TenantUsageEntitlementChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [TenantUsageEntitlementFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [TenantUsageEntitlementHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [TenantUsageEntitlementOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [TenantUsageEntitlementShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

