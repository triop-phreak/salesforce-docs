---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b98c16f4b122ca291f7c60827a72de4d35fb7527c6c277735eee2631b325dabe
title: TenantSecurityTransactionPolicyTrend
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-tenantsecuritytransactionpolicytrend.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecuritytransactionpolicytrend.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec53d61526ad2efe74c2478cd8bc7e4d59f4a28385bf1a0cb914c9c656532fef
products:
  - Salesforce Platform
---
# TenantSecurityTransactionPolicyTrend

Stores changes to the count of Transaction Security Policies for a connected tenant within Security Center.

## Version

Introduced in API version 55.0.

This object is available for Security Center subscribers in API version 55.0 and later.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is read-only.

## Fields

### Action

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** Stores information on a change to the policy. Available options include:

- `ADDED`
- `REMOVED`
- `UPDATED`

### ActionBy

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the person who made this change.

### ActionConfig

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Contains a JSON description for how a user is alerted to an action on the policy. For example:

- `In-app`
- `Email`

### ActionDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** When this change was made.

### DetailIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Unique identifier for this detail record.

### EventName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the event of the corresponding Transaction Security Policy.

### MetricIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the corresponding TenantSecurityMonitorMetric.

### MetricsType

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The type of metric for the data collected.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the metric for the data collected.

### Tenant

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the tenant (org) that this record is for.

### TenantName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the tenant (org) that this record is for.

### TransactionPolicyState

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The state of the transaction security policy. The possible states are `ENABLED` or `DISABLED`.

### TransactionPolicyType

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The type of policy configured. The available types are standard policy or a custom Apex policy.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [TenantSecurityPolicyChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [TenantSecurityPolicyFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [TenantSecurityPolicyHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [TenantSecurityPolicyOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [TenantSecurityPolicyShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

