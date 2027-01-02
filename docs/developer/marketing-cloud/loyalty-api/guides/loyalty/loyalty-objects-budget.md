---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed9cc91969bd9f805b5658b7a4cb706c8cd3a3d58b009996231c6759bff14b89
title: Loyalty Management Fields on Budget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/loyalty-objects-budget.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-objects-budget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d60f0d77f032bd38b588c2761a96637d35203cc66c3de525f1b171679eaf64c5
products:
  - Loyalty Management
---

# Loyalty Management Fields on Budget

Standard fields extend the Budget object for use in Loyalty Management to represent promotion and campaign budgets. The Loyalty Management fields on Budget are available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

**See Also**  


-   [Budget](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/sforce_api_objects_budget.htm)

## Fields

### CampaignId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The campaign associated with the budget.

This field is a relationship field.

**Relationship Name:** Campaign

**Refers To:** Campaign

### PromotionId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The campaign associated with the budget.

This field is a relationship field.

**Relationship Name:** Promotion

**Refers To:** Promotion

