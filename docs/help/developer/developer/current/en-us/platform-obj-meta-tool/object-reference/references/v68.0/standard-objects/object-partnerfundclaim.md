---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8cc665a8f20a0634bef936138e6ff5a9f097778226a9addca2df869aea69101
title: PartnerFundClaim
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-partnerfundclaim.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnerfundclaim.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c9f359df49cd3a996604e092d17dc743a0975ee4c87ad9bcb738b34560f5d85
products:
  - Salesforce Platform
---
# PartnerFundClaim

Represents a claim of funds from the partner marketing budget by a channel partner.

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### AllocationId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the partner fund allocation.
- **Relationship name:** Allocation
- **Relationship type:** relationship
- **Refers to:** [PartnerFundAllocation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnerfundallocation.html)

### Amount

- **Type:** currency
- **Properties:** Create, Filter, Sort, Update
- **Description:** Amount of the claim.

### BudgetId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the partner marketing budget.
- **Relationship name:** Budget
- **Relationship type:** relationship
- **Refers to:** [PartnerMarketingBudget](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnermarketingbudget.html)

### ChannelPartnerId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the channel partner.
- **Relationship name:** ChannelPartner
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Description of the fund claim.

### RequestId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the partner fund request.
- **Relationship name:** Request
- **Relationship type:** relationship
- **Refers to:** [PartnerFundRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnerfundrequest.html)

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Status of the fund claim. Values are:
- **Possible values:**
  - **Draft** — Draft
  - **Approved** — Approved
  - **Rejected** — Rejected
  - **Paid** — Paid

### Title

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Title of the fund claim.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PartnerFundClaimFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [PartnerFundClaimHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [PartnerFundClaimOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [PartnerFundClaimShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

