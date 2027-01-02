---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6cfe6fca895d994a9be38380b5b19abe3e902da6323f8be009932a36fe2a1f58
title: PartnerFundAllocation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-partnerfundallocation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnerfundallocation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d0692027dc349bf795b7eac6bac1e967d9fa38f4862ecbb43257a6e0580920a
products:
  - Salesforce Platform
---
# PartnerFundAllocation

Represents allocated funds from a partner marketing budget for channel partners.

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### Amount

- **Type:** currency
- **Properties:** Create, Filter, Sort, Update
- **Description:** Total amount of the allocation.

### BudgetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the partner marketing budget.
- **Relationship name:** Budget
- **Relationship type:** relationship
- **Refers to:** [PartnerMarketingBudget](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnermarketingbudget.html)

### ChannelPartnerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the channel partner.
- **Relationship name:** ChannelPartner
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

  **note:** The ChannelPartnerId field isn’t supported for formula fields, custom buttons, or custom links for the PartnerFundAllocation object. This limitation also applies to the PartnerMarketingBudget and PartnerFundRequest objects.

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Description of the allocation.

### Title

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The title of the allocation.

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

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PartnerFundAllocationFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [PartnerFundAllocationHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [PartnerFundAllocationOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [PartnerFundAllocationShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

