---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6cf9d881425349e2302bb161d7f578f4c33f0129aed50f3da55d13b1b350d41
title: PartnerFundRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-partnerfundrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnerfundrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42fa52033996ba03226776a1d9ed0acaa8edbead1faa20da61583410fd4413b2
products:
  - Salesforce Platform
---
# PartnerFundRequest

Represents a request for funds from the partner marketing budget by a channel partner.

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### Activity

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Activity that is covered by the funds, for example, a trade show or seminar.

### AllocationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the partner fund allocation.
- **Relationship name:** Allocation
- **Relationship type:** relationship
- **Refers to:** [PartnerFundAllocation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnerfundallocation.html)

### Amount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Approved amount of request.

### BudgetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the partner marketing budget.
- **Relationship name:** Budget
- **Relationship type:** relationship
- **Refers to:** [PartnerMarketingBudget](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnermarketingbudget.html)

### CampaignId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** Campaign
- **Relationship type:** relationship
- **Refers to:** [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html)

### ChannelPartnerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the channel partner.
- **Relationship name:** ChannelPartner
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

  **note:** The ChannelPartnerId field isn’t supported for formula fields, custom buttons, or custom links for the PartnerFundRequest object. This limitation also applies to the PartnerFundAllocation and PartnerMarketingBudget objects.

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Description of the fund request.

### DesiredOutcome

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Desired outcome if requested funds are used.

### RequestedAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Amount of the fund request.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Status of the fund request. Values are:
- **Possible values:**
  - **Draft** — Draft
  - **Approved** — Approved
  - **Rejected** — Rejected

### Title

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Title of the fund request.

### TotalApprovedFcs

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total amount of approved fund claims.

### TotalReimbursedFcs

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total amount of reimbursed fund claims.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PartnerFundRequestFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [PartnerFundRequestHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [PartnerFundRequestOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [PartnerFundRequestShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

