---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cef3137fc3fc52d71c52fd5e7b0777784fbd0d0a743a6b22d94cbd376e6b7987
title: PartnerMarketingBudget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-partnermarketingbudget.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnermarketingbudget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8e6b156cea5a68015d3549c040ff1485f88e4cf985751cb5c16a8a5e86a3691
products:
  - Salesforce Platform
---
# PartnerMarketingBudget

Represents a budget that provides funds to channel partners for selling and marketing products and services.

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### Amount

- **Type:** currency
- **Properties:** Create, Filter, Sort, Update
- **Description:** Total amount of the budget.

### ChannelPartnerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 45.0
- **Description:** The ID of the channel partner.
- **Relationship name:** ChannelPartner
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

  **note:** The ChannelPartnerId field isn’t supported for formula fields, custom buttons, or custom links for the PartnerMarketingBudget object. This limitation also applies to the PartnerFundAllocation and PartnerFundRequest objects.

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Description of the budget.

### EndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Date when the budget is no longer available.

### IsIgnoreValidation

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 44.0
- **Description:** When enabled, ignores restrictions related to the child objects connected to the budget. Note that individual totals for allocation amounts, request amounts, and claims amounts cannot exceed the total of their parent budget. Field is default off (false) on create. Once enabled (true), this field cannot be disabled.
- **Default value:** false

### ParentMdfBudgetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 45.0
- **Relationship name:** ParentMdfBudget
- **Relationship type:** relationship
- **Refers to:** [PartnerMarketingBudget](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnermarketingbudget.html)

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Date when the budget becomes available.

### Title

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Title of the budget.

### TotalAllocatedAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total funds allocated to channel partners or as a fund pool.

### TotalApprovedFcs

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total amount of approved fund claims.

### TotalApprovedFrs

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total amount of approved fund requests.

### TotalReimbursedFcs

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total amount of reimbursed fund claims.

### Type

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Type of budget. Values are:
- **Possible values:**
  - **Co-Operated Budget** — Co-Operated Budget — Funds accrue based on a percentage of partner sales. The funds are available based on previous activity.
  - **Marketing Funds** — Marketing Funds — Funds are issued to partners in advance of sales. The funds are awarded based on predicted or expected behavior.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PartnerMarketingBudgetFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [PartnerMarketingBudgetHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [PartnerMarketingBudgetOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [PartnerMarketingBudgetShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

