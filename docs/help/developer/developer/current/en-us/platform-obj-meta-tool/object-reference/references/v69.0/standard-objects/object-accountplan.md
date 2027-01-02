---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54263e875c0b4c14ea578d60a67fa1cc24f6b7f706b78952a485d2bea5fd392e
title: AccountPlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-accountplan.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b35dcd25e2a2a437114f4e7242d8a7d85da483dddabad612bdaa735b1ec9247a
products:
  - Salesforce Platform
---

# AccountPlan

Represents customer information with measurable objectives and executable steps to proactively manage and grow customer relationships.

## Version

Introduced in API version 62.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules
- This object is available if sales account plans are turned on.

## Fields

### AccountChallenges

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The key obstacles to the growth of the account.

### AccountCmptvWeaknesses

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The shortcomings that hinder the account’s ability to outperform competitors in the market.

### AccountCompetitiveStrengths

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The abilities of the account to outperform their competitors in the market.

### AccountCompetitors

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The businesses or companies that offer similar products or services and compete for the same target market as the account.

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The Account record.

This field is a relationship field.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### AccountIndustryTrends

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The shifts in the pattern of the industry that are specific to the account.

### AccountPrfmIndicators

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The key performance indicators used by the account to measure the success and effectiveness of a product or service.

### AccountStrategicPriorities

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The key priorities of the account.

### AccountVision

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The long-term value statement of the account.

### ChannelMarketingGoal

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 66.0

### ChannelMarketingOverview

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 66.0

### EnablementGoal

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 66.0

### EnablementOverview

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 66.0

### EndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The end date of the account plan.

### GoToMarketStrategy

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 66.0

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the account plan.

### Notes

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The notes or observations for the account plan.

### RelationshipOpportunities

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The list of sales or potential deal opportunities in the relationship with the account.

### RelationshipStrengths

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The strengths in the relationship with the account.

### RelationshipThreats

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The possible concerns in the relationship with the account.

### RelationshipWeaknesses

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The shortcomings in the relationship with the account.

### Risk

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 66.0

### RiskMitigation

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 66.0

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The start date of the account plan.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Specifies the status of the account plan.

The default value is `Not Started`.
- **Possible values:**
  - **Active** — Active
  - **Inactive** — Inactive
  - **Not Started** — Not Started (default)
- **Default value:** Not Started

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AccountPlanChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [AccountPlanHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [AccountPlanOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [AccountPlanShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

