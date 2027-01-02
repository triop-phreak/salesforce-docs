---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d140093402435019157b4295240aa362367f81875e66b61996543dae7cb8e745
title: Referral Marketing Fields on Budget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/platform-objects/referral-objects-budget.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/referral-objects-budget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1708e0b4ee54d3f920a5c5563d1e2c3e7b1dea0dfc00880cb32899dd713f72e0
products:
  - Marketing
---

# Referral Marketing Fields on Budget

Standard fields extend the Budget object for use in Referral Marketing to represent promotion and campaign budgets. The Referral Marketing Fields on Budget are available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

**See Also**  


-   [Budget](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/sforce_api_objects_budget.htm)

## Fields

### `CampaignId`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The campaign associated with the budget.

This field is a relationship field.

**Relationship Name:** Campaign

**Refers To:** Campaign

### `PromotionId`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The campaign associated with the budget.

This field is a relationship field.

**Relationship Name:** Promotion

**Refers To:** Promotion

